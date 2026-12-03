import type * as BotApi from './BotApi.ts'
import type * as BotApiError from './BotApiError.ts'
import * as Context from 'effect/Context'
import * as Effect from 'effect/Effect'
import * as HttpClient from 'effect/http/HttpClient'
import * as Layer from 'effect/Layer'
import * as BotApiUrl from './BotApiUrl.ts'
import * as internal from './internal/botApiTransport.ts'

export interface BotApiTransport {
  readonly sendRequest: (
    method: string,
    params: unknown,
  ) => Effect.Effect<BotApiResponse, BotApiError.TransportError>
}

export const BotApiTransport: Context.Service<BotApiTransport, BotApiTransport> = Context.Service<BotApiTransport>('@grom.js/effect-tg/BotApiTransport')

/**
 * @see https://core.telegram.org/bots/api#making-requests
 */
export type BotApiResponse =
  | {
    ok: true
    result: unknown
    description?: string
  } | {
    ok: false
    error_code: number
    description: string
    parameters?: BotApi.Types.ResponseParameters
  }

export const make: (options: {
  httpClient: HttpClient.HttpClient
  botApiUrl: BotApiUrl.BotApiUrl
}) => BotApiTransport = internal.make

/**
 * The exports used from the built-in Telegram Serverless `sdk` module.
 *
 * @see https://core.telegram.org/bots/serverless#the-bot-api
 */
export interface ServerlessSdk {
  readonly api: object
  readonly InputFile: new (bytes: Uint8Array, filename: string, options?: { type?: string }) => object
  readonly BotApiError: abstract new (...args: never[]) => {
    readonly code: number
    readonly description: string
    readonly parameters?: BotApi.Types.ResponseParameters | null
  }
}

/**
 * Creates a transport backed by the built-in Telegram Serverless Bot API.
 */
export const makeServerless: (sdk: ServerlessSdk) => BotApiTransport = internal.makeServerless

export const layer: Layer.Layer<
  BotApiTransport,
  never,
  HttpClient.HttpClient | BotApiUrl.BotApiUrl
> = Layer.effect(
  BotApiTransport,
  Effect.gen(function* () {
    const httpClient = yield* HttpClient.HttpClient
    const botApiUrl = yield* BotApiUrl.BotApiUrl
    return internal.make({ httpClient, botApiUrl })
  }),
)
