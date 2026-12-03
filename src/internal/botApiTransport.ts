import type * as HttpClient from 'effect/http/HttpClient'
import type * as BotApiTransport from '../BotApiTransport.ts'
import type * as BotApiUrl from '../BotApiUrl.ts'
import * as Cause from 'effect/Cause'
import * as Effect from 'effect/Effect'
import * as HttpBody from 'effect/http/HttpBody'
import * as Stream from 'effect/Stream'
import * as BotApiError from '../BotApiError.ts'
import * as File from '../File.ts'

interface ExtractedFile {
  attachId: string
  file: File.InputFile
}

const readFileBytes = (file: File.InputFile): Effect.Effect<Uint8Array<ArrayBuffer>> =>
  Stream.runCollect(file.stream).pipe(
    Effect.map((chunks) => {
      const bytes = new Uint8Array(chunks.reduce((size, chunk) => size + chunk.byteLength, 0))
      let offset = 0
      for (const chunk of chunks) {
        bytes.set(chunk, offset)
        offset += chunk.byteLength
      }
      return bytes
    }),
  )

/**
 * Recursively checks whether a value contains
 * {@linkcode File.InputFile InputFile} instances.
 */
const hasInputFile = (value: unknown): boolean => {
  if (File.isInputFile(value)) {
    return true
  }
  if (Array.isArray(value)) {
    return value.some(hasInputFile)
  }
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).some(hasInputFile)
  }
  return false
}

const cloneAndExtract = (
  value: unknown,
  files: ExtractedFile[],
): unknown => {
  if (File.isInputFile(value)) {
    const attachId = String(files.length + 1)
    files.push({ attachId, file: value })
    return `attach://${attachId}`
  }
  if (Array.isArray(value)) {
    return value.map(item => cloneAndExtract(item, files))
  }
  if (typeof value === 'object' && value !== null) {
    const result: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      result[k] = cloneAndExtract(v, files)
    }
    return result
  }
  return value
}

/**
 * Clones parameters deeply, replacing {@linkcode File.InputFile InputFile}
 * instances with `attach://{id}` strings and collecting them into
 * the files array.
 */
const extractFiles = (params: unknown): {
  params: Record<string, unknown>
  files: ExtractedFile[]
} => {
  const files: ExtractedFile[] = []
  const cloned = cloneAndExtract(params, files)
  return { params: cloned as Record<string, unknown>, files }
}

/**
 * Creates an HTTP body for a Bot API request from the given parameters.
 *
 * If the request contains no files to upload, body is serialized as JSON.
 *
 * If the request contains files to upload, body is serialized
 * as `multipart/form-data`, according to the bot API docs and implementation.
 * (credits to {@link https://github.com/grammyjs/grammY/blob/574019752feffae9d4dbe69c0f8f97fba1d06916/src/core/payload.ts grammY}).
 *
 * @see {@link https://core.telegram.org/bots/api#sending-files Bot API • Sending Files}
 * @see {@link https://github.com/tdlib/telegram-bot-api/blob/3b6a0b769c4a7fbe064087a4ad9fe6b1dbda498f/telegram-bot-api/Client.cpp#L9339 telegram-bot-api • Client::get_input_file}
 */
const makeHttpBody = Effect.fnUntraced(function* (params: unknown) {
  // TODO: Short-circuit for methods that are known to not have files.
  if (!hasInputFile(params)) {
    return yield* HttpBody.json(params)
  }
  const { params: processedParams, files } = extractFiles(params)
  const formData = new FormData()
  for (const [key, value] of Object.entries(processedParams)) {
    if (value == null) {
      continue
    }
    const serialized = typeof value === 'string' ? value : JSON.stringify(value)
    formData.append(key, serialized)
  }
  // TODO: Support streamable multipart/form-data uploads.
  for (const { attachId, file } of files) {
    const bytes = yield* readFileBytes(file)
    const blob = new Blob([bytes], { type: file.mimeType ?? 'application/octet-stream' })
    formData.append(attachId, blob, file.filename)
  }
  return HttpBody.formData(formData)
})

export const make = ({
  httpClient,
  botApiUrl,
}: {
  httpClient: HttpClient.HttpClient
  botApiUrl: BotApiUrl.BotApiUrl
}): BotApiTransport.BotApiTransport => ({
  sendRequest: (method, params) => (
    Effect.gen(function* () {
      const body = yield* makeHttpBody(params)
      const response = yield* httpClient.post(botApiUrl.toMethod(method), { body })
      // We trust Bot API and don't want to introduce overhead with validation.
      return (yield* response.json) as BotApiTransport.BotApiResponse
    }).pipe(
      Effect.catch(cause => (
        Effect.fail(new BotApiError.TransportError({ cause }))
      )),
    )
  ),
})

const serverlessTransportError = (cause: unknown): BotApiError.TransportError =>
  new BotApiError.TransportError({
    cause: new Cause.UnknownError(cause, cause instanceof Error ? cause.message : 'Telegram Serverless SDK call failed.'),
  })

const toServerlessParams = (
  value: unknown,
  InputFile: BotApiTransport.ServerlessSdk['InputFile'],
): Effect.Effect<unknown, BotApiError.TransportError> => {
  if (File.isInputFile(value)) {
    const options = value.mimeType === undefined ? undefined : { type: value.mimeType }
    return Effect.flatMap(readFileBytes(value), bytes => Effect.try({
      try: () => new InputFile(bytes, value.filename, options),
      catch: serverlessTransportError,
    }))
  }
  if (Array.isArray(value)) {
    return Effect.forEach(value, item => toServerlessParams(item, InputFile))
  }
  if (typeof value === 'object' && value !== null) {
    return Effect.forEach(Object.entries(value), ([key, item]) => (
      Effect.map(toServerlessParams(item, InputFile), converted => [key, converted] as const)
    )).pipe(Effect.map(Object.fromEntries))
  }
  return Effect.succeed(value)
}

export const makeServerless = (sdk: BotApiTransport.ServerlessSdk): BotApiTransport.BotApiTransport => ({
  sendRequest: (method, params) => Effect.gen(function* () {
    const request = hasInputFile(params) ? yield* toServerlessParams(params, sdk.InputFile) : params
    return yield* Effect.tryPromise({
      try: async (): Promise<BotApiTransport.BotApiResponse> => {
        try {
          const call: unknown = Reflect.get(sdk.api, method)
          if (typeof call !== 'function') {
            throw new TypeError(`Telegram Serverless SDK does not provide the "${method}" method.`)
          }
          const result: unknown = await Reflect.apply(call, sdk.api, [request])
          return { ok: true, result }
        }
        catch (cause) {
          if (cause instanceof sdk.BotApiError) {
            return {
              ok: false,
              error_code: cause.code,
              description: cause.description,
              parameters: cause.parameters ?? undefined,
            }
          }
          throw cause
        }
      },
      catch: serverlessTransportError,
    })
  }),
})
