import * as Duration from 'effect/Duration'
import * as Effect from 'effect/Effect'
import * as Stream from 'effect/Stream'
import { describe, expect, it, vi } from 'vitest'
import { BotApi, Content, Dialog, File, Send } from '../src/index.ts'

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

const layer = (api: object) => BotApi.layerServerless({
  api,
  InputFile: SdkInputFile,
  BotApiError: SdkBotApiError,
})

describe('BotApi.layerServerless', () => {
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

  it('sends an uploaded file through the Send helper without a URL global', async () => {
    const file = File.make({
      stream: Stream.make(Uint8Array.of(1, 2), Uint8Array.of(3)),
      filename: 'test.bin',
      mimeType: 'application/octet-stream',
    })
    const message = { message_id: 42 }
    const sendDocument = vi.fn().mockResolvedValue(message)
    const program = Send.sendMessage({ dialog: Dialog.DialogId(123), content: Content.document(file, {}) }).pipe(
      Effect.provide(layer({ sendDocument })),
    )

    vi.stubGlobal('URL', undefined)
    try {
      await expect(Effect.runPromise(program)).resolves.toBe(message)
    }
    finally {
      vi.unstubAllGlobals()
    }

    expect(sendDocument).toHaveBeenCalledWith(expect.objectContaining({
      chat_id: 123,
      document: new SdkInputFile(Uint8Array.of(1, 2, 3), 'test.bin', { type: 'application/octet-stream' }),
    }))
  })
})
