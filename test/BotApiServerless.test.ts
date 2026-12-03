import * as Duration from 'effect/Duration'
import * as Effect from 'effect/Effect'
import * as Stream from 'effect/Stream'
import { describe, expect, it, vi } from 'vitest'
import { BotApi, BotApiTransport, Content, Dialog, File, Send } from '../src/index.ts'

class SdkInputFile {
  readonly bytes: Uint8Array
  readonly filename: string
  readonly options?: { type?: string }

  constructor(bytes: Uint8Array, filename: string, options?: { type?: string }) {
    this.bytes = bytes
    this.filename = filename
    this.options = options
  }
}

class SdkBotApiError extends Error {
  readonly code: number
  readonly description: string
  readonly parameters?: BotApi.Types.ResponseParameters

  constructor(code: number, description: string, parameters?: BotApi.Types.ResponseParameters) {
    super(description)
    this.code = code
    this.description = description
    this.parameters = parameters
  }
}

const sdkExports = {
  InputFile: SdkInputFile,
  BotApiError: SdkBotApiError,
}

const layer = (api: object) => BotApi.layerServerless({ api, ...sdkExports })

describe('BotApi.layerServerless', () => {
  it('calls SDK methods lazily with the SDK receiver and returns the unwrapped result', async () => {
    const result = { id: 123, username: 'test_bot' }
    const getMe = vi.fn().mockResolvedValue(result)
    const api = { getMe }
    const program = BotApi.callMethod('getMe').pipe(Effect.provide(layer(api)))

    expect(getMe).not.toHaveBeenCalled()
    await expect(Effect.runPromise(program)).resolves.toEqual(result)
    expect(getMe).toHaveBeenCalledOnce()
    expect(getMe.mock.contexts[0]).toBe(api)
  })

  it('preserves Bot API response parameters for error classification', async () => {
    const sendMessage = vi.fn().mockRejectedValue(new SdkBotApiError(429, 'Too Many Requests', { retry_after: 3 }))

    const failure = await BotApi.callMethod('sendMessage', { chat_id: 123, text: 'Hello' }).pipe(
      Effect.provide(layer({ sendMessage })),
      Effect.flip,
      Effect.runPromise,
    )

    expect(failure).toMatchObject({
      _tag: 'RateLimited',
      retryAfter: Duration.seconds(3),
      response: { ok: false, error_code: 429, description: 'Too Many Requests', parameters: { retry_after: 3 } },
    })
  })

  it('keeps unexpected SDK errors in the transport error channel', async () => {
    const cause = new Error('SDK unavailable')
    const failure = await BotApi.callMethod('getMe').pipe(
      Effect.provide(layer({ getMe: vi.fn().mockRejectedValue(cause) })),
      Effect.flip,
      Effect.runPromise,
    )

    expect(failure).toMatchObject({ _tag: 'TransportError', message: cause.message })
    expect(failure).toHaveProperty('cause.cause', cause)
  })

  it('converts uploads nested in method parameters without modifying the input', async () => {
    const file = File.make({
      stream: Stream.make(Uint8Array.of(1, 2), Uint8Array.of(3)),
      filename: 'photo.jpg',
      mimeType: 'image/jpeg',
    })
    const params = {
      chat_id: 123,
      media: [{ type: 'photo', media: file }, { type: 'photo', media: 'existing-file-id' }],
    }
    const sendMediaGroup = vi.fn().mockResolvedValue([])
    const transport = BotApiTransport.makeServerless({ api: { sendMediaGroup }, ...sdkExports })
    await Effect.runPromise(transport.sendRequest('sendMediaGroup', params))

    expect(sendMediaGroup).toHaveBeenCalledWith({
      chat_id: 123,
      media: [
        { type: 'photo', media: new SdkInputFile(Uint8Array.of(1, 2, 3), 'photo.jpg', { type: 'image/jpeg' }) },
        { type: 'photo', media: 'existing-file-id' },
      ],
    })
    expect(params.media[0]?.media).toBe(file)
  })

  it('sends an uploaded file through the Send helper without a URL global', async () => {
    const file = File.make({ stream: Stream.make(Uint8Array.of(42)), filename: 'test.bin' })
    const sendDocument = vi.fn().mockResolvedValue({ message_id: 42 })
    const program = Send.sendMessage({ dialog: Dialog.DialogId(123), content: Content.document(file, {}) }).pipe(
      Effect.provide(layer({ sendDocument })),
    )

    vi.stubGlobal('URL', undefined)
    try {
      await Effect.runPromise(program)
    }
    finally {
      vi.unstubAllGlobals()
    }

    expect(sendDocument).toHaveBeenCalledWith(expect.objectContaining({
      chat_id: 123,
      document: new SdkInputFile(Uint8Array.of(42), 'test.bin'),
    }))
  })
})
