import type { BotApiMethod } from '../BotApi.ts'
import type { InputFile } from '../File.ts'

export interface BotApi {
  /**
   * Use this method to receive incoming updates using long polling ([wiki](https://en.wikipedia.org/wiki/Push_technology#Long_polling)). Returns an Array of [Update](https://core.telegram.org/bots/api#update) objects.
   *
   * > **Notes**
   * >
   * > **1.** This method will not work if an outgoing webhook is set up.
   * >
   * > **2.** In order to avoid getting duplicate updates, recalculate _offset_ after each server response.
   */
  getUpdates: BotApiMethod<'getUpdates'>
  /**
   * Use this method to specify a URL and receive incoming updates via an outgoing webhook. Whenever there is an update for the bot, we will send an HTTPS POST request to the specified URL, containing a JSON-serialized [Update](https://core.telegram.org/bots/api#update). In case of an unsuccessful request (a request with response [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes) different from `2XY`), we will repeat the request and give up after a reasonable number of attempts. Returns _True_ on success.
   *
   * If you'd like to make sure that the webhook was set by you, you can specify secret data in the parameter _secret\_token_. If specified, the request will contain a header “X-Telegram-Bot-Api-Secret-Token” with the secret token as content.
   *
   * > **Notes**
   * >
   * > **1.** You will not be able to receive updates using [getUpdates](https://core.telegram.org/bots/api#getupdates) for as long as an outgoing webhook is set up.
   * >
   * > **2.** To use a self-signed certificate, you need to upload your [public key certificate](https://core.telegram.org/bots/self-signed) using the _certificate_ parameter. Please upload it as InputFile; sending a String will not work.
   * >
   * > **3.** Ports currently supported _for webhooks_: **443, 80, 88, 8443**.
   * >
   * > If you're having any trouble setting up webhooks, please check out this [amazing guide to webhooks](https://core.telegram.org/bots/webhooks).
   */
  setWebhook: BotApiMethod<'setWebhook'>
  /** Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api#getupdates). Returns _True_ on success. */
  deleteWebhook: BotApiMethod<'deleteWebhook'>
  /** Use this method to get the current webhook status. Requires no parameters. On success, returns a [WebhookInfo](https://core.telegram.org/bots/api#webhookinfo) object. If the bot is using [getUpdates](https://core.telegram.org/bots/api#getupdates), it will return an object with the _url_ field empty. */
  getWebhookInfo: BotApiMethod<'getWebhookInfo'>
  /** A simple method for testing your bot's authentication token. Requires no parameters. Returns information about the bot in the form of a [BotFullInfo](https://core.telegram.org/bots/api#botfullinfo) object. */
  getMe: BotApiMethod<'getMe'>
  /** Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally; otherwise, there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log back in to the cloud Bot API server for 10 minutes. Returns _True_ on success. Requires no parameters. */
  logOut: BotApiMethod<'logOut'>
  /** Use this method to close the bot instance before moving it from one local server to another. You need to delete the webhook before calling this method to ensure that the bot isn't launched again after server restart. The method will return error 429 in the first 10 minutes after the bot is launched. Returns _True_ on success. Requires no parameters. */
  close: BotApiMethod<'close'>
  /** Use this method to send text messages. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendMessage: BotApiMethod<'sendMessage'>
  /** Use this method to forward messages of any kind. Service messages and messages with protected content can't be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  forwardMessage: BotApiMethod<'forwardMessage'>
  /** Use this method to forward multiple messages of any kind. If some of the specified messages can't be found or forwarded, they are skipped. Service messages and messages with protected content can't be forwarded. Album grouping is kept for forwarded messages. On success, an Array of [MessageId](https://core.telegram.org/bots/api#messageid) of the sent messages is returned. */
  forwardMessages: BotApiMethod<'forwardMessages'>
  /** Use this method to copy messages of any kind. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz [poll](https://core.telegram.org/bots/api#poll) can be copied only if the value of the field _correct\_option\_ids_ is known to the bot. The method is analogous to the method [forwardMessage](https://core.telegram.org/bots/api#forwardmessage), but the copied message doesn't have a link to the original message. Returns the [MessageId](https://core.telegram.org/bots/api#messageid) of the sent message on success. */
  copyMessage: BotApiMethod<'copyMessage'>
  /** Use this method to copy messages of any kind. If some of the specified messages can't be found or copied, they are skipped. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz [poll](https://core.telegram.org/bots/api#poll) can be copied only if the value of the field _correct\_option\_ids_ is known to the bot. The method is analogous to the method [forwardMessages](https://core.telegram.org/bots/api#forwardmessages), but the copied messages don't have a link to the original message. Album grouping is kept for copied messages. On success, an Array of [MessageId](https://core.telegram.org/bots/api#messageid) of the sent messages is returned. */
  copyMessages: BotApiMethod<'copyMessages'>
  /** Use this method to send photos. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendPhoto: BotApiMethod<'sendPhoto'>
  /** Use this method to send live photos. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendLivePhoto: BotApiMethod<'sendLivePhoto'>
  /**
   * Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send audio files of up to 50 MB in size; this limit may be changed in the future.
   *
   * For sending voice messages, use the [sendVoice](https://core.telegram.org/bots/api#sendvoice) method instead.
   */
  sendAudio: BotApiMethod<'sendAudio'>
  /** Use this method to send general files. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send files of any type of up to 50 MB in size; this limit may be changed in the future. */
  sendDocument: BotApiMethod<'sendDocument'>
  /** Use this method to send video files; Telegram clients support MPEG4 videos (other formats may be sent as [Document](https://core.telegram.org/bots/api#document)). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send video files of up to 50 MB in size; this limit may be changed in the future. */
  sendVideo: BotApiMethod<'sendVideo'>
  /** Use this method to send animation files (GIF or H.264/MPEG-4 AVC video without sound). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send animation files of up to 50 MB in size; this limit may be changed in the future. */
  sendAnimation: BotApiMethod<'sendAnimation'>
  /** Use this method to send audio files, if you want Telegram clients to display the file as a playable voice message. For this to work, your audio must be in an .OGG file encoded with OPUS, or in .MP3 format, or in .M4A format (other formats may be sent as [Audio](https://core.telegram.org/bots/api#audio) or [Document](https://core.telegram.org/bots/api#document)). On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. Bots can currently send voice messages of up to 50 MB in size; this limit may be changed in the future. */
  sendVoice: BotApiMethod<'sendVoice'>
  /** Use this method to send a rounded square MPEG4 video up to 1 minute long. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendVideoNote: BotApiMethod<'sendVideoNote'>
  /** Use this method to send a message with an [HTML widget](https://core.telegram.org/bots/widgets). Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendWidget: BotApiMethod<'sendWidget'>
  /** Use this method to resend a shared widget created by the bot. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendSharedWidget: BotApiMethod<'sendSharedWidget'>
  /** Use this method to send paid media. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendPaidMedia: BotApiMethod<'sendPaidMedia'>
  /** Use this method to send a group of photos, live photos, videos, documents or audios as an album. Documents and audio files can only be grouped in an album with messages of the same type. On success, an Array of [Message](https://core.telegram.org/bots/api#message) objects that were sent is returned. */
  sendMediaGroup: BotApiMethod<'sendMediaGroup'>
  /** Use this method to send a point on the map. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendLocation: BotApiMethod<'sendLocation'>
  /** Use this method to send information about a venue. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendVenue: BotApiMethod<'sendVenue'>
  /** Use this method to send phone contacts. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendContact: BotApiMethod<'sendContact'>
  /** Use this method to send a native poll. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendPoll: BotApiMethod<'sendPoll'>
  /** Use this method to send a checklist on behalf of a connected business account. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendChecklist: BotApiMethod<'sendChecklist'>
  /** Use this method to send an animated emoji that will display a random value. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendDice: BotApiMethod<'sendDice'>
  /** Use this method to stream a partial message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call [sendMessage](https://core.telegram.org/bots/api#sendmessage) with the complete message to persist it in the user's chat. Returns _True_ on success. */
  sendMessageDraft: BotApiMethod<'sendMessageDraft'>
  /**
   * Use this method when you need to tell the user that something is happening on the bot's side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns _True_ on success.
   *
   * > Example: The [ImageBot](https://t.me/imagebot) needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use [sendChatAction](https://core.telegram.org/bots/api#sendchataction) with _action_ = _upload\_photo_. The user will see a “sending photo” status for the bot.
   *
   * We only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.
   */
  sendChatAction: BotApiMethod<'sendChatAction'>
  /** Use this method to change the chosen reactions on a message. Service messages of some types can't be reacted to. Automatically forwarded messages from a channel to its discussion group have the same available reactions as messages in the channel. Bots can't use paid reactions. Returns _True_ on success. */
  setMessageReaction: BotApiMethod<'setMessageReaction'>
  /** Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api#userprofilephotos) object. */
  getUserProfilePhotos: BotApiMethod<'getUserProfilePhotos'>
  /** Use this method to get a list of profile audios for a user. Returns a [UserProfileAudios](https://core.telegram.org/bots/api#userprofileaudios) object. */
  getUserProfileAudios: BotApiMethod<'getUserProfileAudios'>
  /** Changes the emoji status for a given user that previously allowed the bot to manage their emoji status via the Mini App method [requestEmojiStatusAccess](https://core.telegram.org/bots/webapps#initializing-mini-apps). Returns _True_ on success. */
  setUserEmojiStatus: BotApiMethod<'setUserEmojiStatus'>
  /**
   * Use this method to get basic information about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a [File](https://core.telegram.org/bots/api#file) object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api#getfile) again.
   *
   * **Note:** This function may not preserve the original file name and MIME type. You should save the file's MIME type and name (if available) when the File object is received.
   */
  getFile: BotApiMethod<'getFile'>
  /** Use this method to ban a user in a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the chat on their own using invite links, etc., unless [unbanned](https://core.telegram.org/bots/api#unbanchatmember) first. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  banChatMember: BotApiMethod<'banChatMember'>
  /** Use this method to unban a previously banned user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter _only\_if\_banned_. Returns _True_ on success. */
  unbanChatMember: BotApiMethod<'unbanChatMember'>
  /** Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate administrator rights. Pass _True_ for all permissions to lift restrictions from a user. Returns _True_ on success. */
  restrictChatMember: BotApiMethod<'restrictChatMember'>
  /** Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Pass _False_ for all boolean parameters to demote a user. Returns _True_ on success. */
  promoteChatMember: BotApiMethod<'promoteChatMember'>
  /** Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns _True_ on success. */
  setChatAdministratorCustomTitle: BotApiMethod<'setChatAdministratorCustomTitle'>
  /** Use this method to set a tag for a regular member in a group or a supergroup. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_tags_ administrator right. Returns _True_ on success. */
  setChatMemberTag: BotApiMethod<'setChatMemberTag'>
  /** Use this method to ban a channel chat in a supergroup or a channel. Until the chat is [unbanned](https://core.telegram.org/bots/api#unbanchatsenderchat), the owner of the banned chat won't be able to send messages on behalf of **any of their channels**. The bot must be an administrator in the supergroup or channel for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  banChatSenderChat: BotApiMethod<'banChatSenderChat'>
  /** Use this method to unban a previously banned channel chat in a supergroup or channel. The bot must be an administrator for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  unbanChatSenderChat: BotApiMethod<'unbanChatSenderChat'>
  /** Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the _can\_restrict\_members_ administrator right. Returns _True_ on success. */
  setChatPermissions: BotApiMethod<'setChatPermissions'>
  /**
   * Use this method to generate a new primary invite link for a chat; any previously generated primary link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the new invite link as _String_ on success.
   *
   * > Note: Each administrator in a chat generates their own invite links. Bots can't use invite links generated by other administrators. If you want your bot to work with invite links, it will need to generate its own link using [exportChatInviteLink](https://core.telegram.org/bots/api#exportchatinvitelink) or by calling the [getChat](https://core.telegram.org/bots/api#getchat) method. If your bot needs to generate a new primary invite link replacing its previous one, use [exportChatInviteLink](https://core.telegram.org/bots/api#exportchatinvitelink) again.
   */
  exportChatInviteLink: BotApiMethod<'exportChatInviteLink'>
  /** Use this method to create an additional invite link for a chat. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. The link can be revoked using the method [revokeChatInviteLink](https://core.telegram.org/bots/api#revokechatinvitelink). Returns the new invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object. */
  createChatInviteLink: BotApiMethod<'createChatInviteLink'>
  /** Use this method to edit a non-primary invite link created by the bot. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the edited invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object. */
  editChatInviteLink: BotApiMethod<'editChatInviteLink'>
  /** Use this method to create a [subscription invite link](https://telegram.org/blog/superchannels-star-reactions-subscriptions#star-subscriptions) for a channel chat. The bot must have the _can\_invite\_users_ administrator right. The link can be edited using the method [editChatSubscriptionInviteLink](https://core.telegram.org/bots/api#editchatsubscriptioninvitelink) or revoked using the method [revokeChatInviteLink](https://core.telegram.org/bots/api#revokechatinvitelink). Returns the new invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object. */
  createChatSubscriptionInviteLink: BotApiMethod<'createChatSubscriptionInviteLink'>
  /** Use this method to edit a subscription invite link created by the bot. The bot must have the _can\_invite\_users_ administrator right. Returns the edited invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object. */
  editChatSubscriptionInviteLink: BotApiMethod<'editChatSubscriptionInviteLink'>
  /** Use this method to revoke an invite link created by the bot. If the primary link is revoked, a new link is automatically generated. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the revoked invite link as a [ChatInviteLink](https://core.telegram.org/bots/api#chatinvitelink) object. */
  revokeChatInviteLink: BotApiMethod<'revokeChatInviteLink'>
  /** Use this method to approve a chat join request. The bot must be an administrator in the chat for this to work and must have the _can\_invite\_users_ administrator right. Returns _True_ on success. */
  approveChatJoinRequest: BotApiMethod<'approveChatJoinRequest'>
  /** Use this method to decline a chat join request. The bot must be an administrator in the chat for this to work and must have the _can\_invite\_users_ administrator right. Returns _True_ on success. */
  declineChatJoinRequest: BotApiMethod<'declineChatJoinRequest'>
  /** Use this method to process a received chat join request query. Returns _True_ on success. */
  answerChatJoinRequestQuery: BotApiMethod<'answerChatJoinRequestQuery'>
  /** Use this method to process a received chat join request query by showing a Mini App to the user before deciding the outcome. Call [answerChatJoinRequestQuery](https://core.telegram.org/bots/api#answerchatjoinrequestquery) to resolve the join request query based on the user interaction with the Mini App. Returns _True_ on success. */
  sendChatJoinRequestWebApp: BotApiMethod<'sendChatJoinRequestWebApp'>
  /** Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  setChatPhoto: BotApiMethod<'setChatPhoto'>
  /** Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  deleteChatPhoto: BotApiMethod<'deleteChatPhoto'>
  /** Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  setChatTitle: BotApiMethod<'setChatTitle'>
  /** Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns _True_ on success. */
  setChatDescription: BotApiMethod<'setChatDescription'>
  /** Use this method to add a message to the list of pinned messages in a chat. In private chats and channel direct messages chats, all non-service messages can be pinned. Conversely, the bot must be an administrator with the 'can\_pin\_messages' right or the 'can\_edit\_messages' right to pin messages in groups and channels respectively. Returns _True_ on success. */
  pinChatMessage: BotApiMethod<'pinChatMessage'>
  /** Use this method to remove a message from the list of pinned messages in a chat. In private chats and channel direct messages chats, all messages can be unpinned. Conversely, the bot must be an administrator with the 'can\_pin\_messages' right or the 'can\_edit\_messages' right to unpin messages in groups and channels respectively. Returns _True_ on success. */
  unpinChatMessage: BotApiMethod<'unpinChatMessage'>
  /** Use this method to clear the list of pinned messages in a chat. In private chats and channel direct messages chats, no additional rights are required to unpin all pinned messages. Conversely, the bot must be an administrator with the 'can\_pin\_messages' right or the 'can\_edit\_messages' right to unpin all pinned messages in groups and channels respectively. Returns _True_ on success. */
  unpinAllChatMessages: BotApiMethod<'unpinAllChatMessages'>
  /** Use this method for your bot to leave a group, supergroup or channel. Returns _True_ on success. */
  leaveChat: BotApiMethod<'leaveChat'>
  /** Use this method to get up-to-date information about the chat. Returns a [ChatFullInfo](https://core.telegram.org/bots/api#chatfullinfo) object on success. */
  getChat: BotApiMethod<'getChat'>
  /** Use this method to get a list of administrators in a chat. Returns an Array of [ChatMember](https://core.telegram.org/bots/api#chatmember) objects. */
  getChatAdministrators: BotApiMethod<'getChatAdministrators'>
  /** Use this method to get the number of members in a chat. Returns _Integer_ on success. */
  getChatMemberCount: BotApiMethod<'getChatMemberCount'>
  /** Use this method to get information about a member of a chat. The method is only guaranteed to work for other users if the bot is an administrator in the chat. Returns a [ChatMember](https://core.telegram.org/bots/api#chatmember) object on success. */
  getChatMember: BotApiMethod<'getChatMember'>
  /** Use this method to get the list of backdrops, which can be used as the background of a theme of the screen for sharing a link to a user or a chat. Requires no parameters. Returns a [ChatShareThemeBackdrops](https://core.telegram.org/bots/api#chatsharethemebackdrops) object. */
  getChatShareThemeBackdrops: BotApiMethod<'getChatShareThemeBackdrops'>
  /** Use this method to get the last messages from the personal chat (i.e., the chat currently added to their profile) of a given user. On success, an Array of [Message](https://core.telegram.org/bots/api#message) objects is returned. */
  getUserPersonalChatMessages: BotApiMethod<'getUserPersonalChatMessages'>
  /** Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can\_set\_sticker\_set_ optionally returned in [getChat](https://core.telegram.org/bots/api#getchat) requests to check if the bot can use this method. Returns _True_ on success. */
  setChatStickerSet: BotApiMethod<'setChatStickerSet'>
  /** Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can\_set\_sticker\_set_ optionally returned in [getChat](https://core.telegram.org/bots/api#getchat) requests to check if the bot can use this method. Returns _True_ on success. */
  deleteChatStickerSet: BotApiMethod<'deleteChatStickerSet'>
  /** Use this method to get custom emoji stickers, which can be used as a forum topic icon by any user. Requires no parameters. Returns an Array of [Sticker](https://core.telegram.org/bots/api#sticker) objects. */
  getForumTopicIconStickers: BotApiMethod<'getForumTopicIconStickers'>
  /** Use this method to create a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. In the case of a private chat, a link to the topic can be created in the format `https://t.me/<bot_username>/<message_thread_id>`; the link opens the topic only for the user. Returns information about the created topic as a [ForumTopic](https://core.telegram.org/bots/api#forumtopic) object. */
  createForumTopic: BotApiMethod<'createForumTopic'>
  /** Use this method to edit the name and icon of a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success. */
  editForumTopic: BotApiMethod<'editForumTopic'>
  /** Use this method to close an open topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success. */
  closeForumTopic: BotApiMethod<'closeForumTopic'>
  /** Use this method to reopen a closed topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right, unless it is the creator of the topic. Returns _True_ on success. */
  reopenForumTopic: BotApiMethod<'reopenForumTopic'>
  /** Use this method to delete a forum topic along with all its messages in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\_delete\_messages_ administrator right. Returns _True_ on success. */
  deleteForumTopic: BotApiMethod<'deleteForumTopic'>
  /** Use this method to clear the list of pinned messages in a forum topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can\_pin\_messages_ administrator right in the supergroup. Returns _True_ on success. */
  unpinAllForumTopicMessages: BotApiMethod<'unpinAllForumTopicMessages'>
  /** Use this method to edit the name of the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. Returns _True_ on success. */
  editGeneralForumTopic: BotApiMethod<'editGeneralForumTopic'>
  /** Use this method to close an open 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. Returns _True_ on success. */
  closeGeneralForumTopic: BotApiMethod<'closeGeneralForumTopic'>
  /** Use this method to reopen a closed 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. The topic will be automatically unhidden if it was hidden. Returns _True_ on success. */
  reopenGeneralForumTopic: BotApiMethod<'reopenGeneralForumTopic'>
  /** Use this method to hide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. The topic will be automatically closed if it was open. Returns _True_ on success. */
  hideGeneralForumTopic: BotApiMethod<'hideGeneralForumTopic'>
  /** Use this method to unhide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can\_manage\_topics_ administrator right. Returns _True_ on success. */
  unhideGeneralForumTopic: BotApiMethod<'unhideGeneralForumTopic'>
  /** Use this method to clear the list of pinned messages in a General forum topic. The bot must be an administrator in the chat for this to work and must have the _can\_pin\_messages_ administrator right in the supergroup. Returns _True_ on success. */
  unpinAllGeneralForumTopicMessages: BotApiMethod<'unpinAllGeneralForumTopicMessages'>
  /**
   * Use this method to send answers to callback queries sent from [inline keyboards](https://core.telegram.org/bots/features#inline-keyboards) or [rich messages](https://core.telegram.org/bots/api#richmessage). The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, _True_ is returned.
   *
   * > Alternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via [@BotFather](https://t.me/botfather) and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.
   */
  answerCallbackQuery: BotApiMethod<'answerCallbackQuery'>
  /** Use this method to send an answer to a query from a widget. The query must be answered within 15 seconds. The answer is received only by the widget that sent the query and doesn't change data of the widget; use [editMessageWidgetData](https://core.telegram.org/bots/api#editmessagewidgetdata) or [editSharedWidgetData](https://core.telegram.org/bots/api#editsharedwidgetdata) to change it. On success, _True_ is returned. */
  answerWidgetQuery: BotApiMethod<'answerWidgetQuery'>
  /** Use this method to reply to a received guest message. On success, a [SentGuestMessage](https://core.telegram.org/bots/api#sentguestmessage) object is returned. */
  answerGuestQuery: BotApiMethod<'answerGuestQuery'>
  /** Use this method to get the list of boosts added to a chat by a user. Requires administrator rights in the chat. Returns a [UserChatBoosts](https://core.telegram.org/bots/api#userchatboosts) object. */
  getUserChatBoosts: BotApiMethod<'getUserChatBoosts'>
  /** Use this method to get information about the connection of the bot with a business account. Returns a [BusinessConnection](https://core.telegram.org/bots/api#businessconnection) object on success. */
  getBusinessConnection: BotApiMethod<'getBusinessConnection'>
  /** Use this method to get the token of a managed bot. Returns the token as _String_ on success. */
  getManagedBotToken: BotApiMethod<'getManagedBotToken'>
  /** Use this method to revoke the current token of a managed bot and generate a new one. Returns the new token as _String_ on success. */
  replaceManagedBotToken: BotApiMethod<'replaceManagedBotToken'>
  /** Use this method to get the access settings of a managed bot. Returns a [BotAccessSettings](https://core.telegram.org/bots/api#botaccesssettings) object on success. */
  getManagedBotAccessSettings: BotApiMethod<'getManagedBotAccessSettings'>
  /** Use this method to change the access settings of a managed bot. Returns _True_ on success. */
  setManagedBotAccessSettings: BotApiMethod<'setManagedBotAccessSettings'>
  /** Use this method to change the settings of the bot. Settings that aren't specified remain unchanged. Returns _True_ on success. */
  setMySettings: BotApiMethod<'setMySettings'>
  /** Use this method to change the list of the bot's commands. See [this manual](https://core.telegram.org/bots/features#commands) for more details about bot commands. Returns _True_ on success. */
  setMyCommands: BotApiMethod<'setMyCommands'>
  /** Use this method to delete the list of the bot's commands for the given scope and user language. After deletion, [higher level commands](https://core.telegram.org/bots/api#determining-list-of-commands) will be shown to affected users. Returns _True_ on success. */
  deleteMyCommands: BotApiMethod<'deleteMyCommands'>
  /** Use this method to get the current list of the bot's commands for the given scope and user language. Returns an Array of [BotCommand](https://core.telegram.org/bots/api#botcommand) objects. If commands aren't set, an empty list is returned. */
  getMyCommands: BotApiMethod<'getMyCommands'>
  /** Use this method to change the bot's name. Returns _True_ on success. */
  setMyName: BotApiMethod<'setMyName'>
  /** Use this method to get the current bot name for the given user language. Returns [BotName](https://core.telegram.org/bots/api#botname) on success. */
  getMyName: BotApiMethod<'getMyName'>
  /** Use this method to change the bot's description, which is shown in the chat with the bot if the chat is empty. Returns _True_ on success. */
  setMyDescription: BotApiMethod<'setMyDescription'>
  /** Use this method to get the current bot description for the given user language. Returns [BotDescription](https://core.telegram.org/bots/api#botdescription) on success. */
  getMyDescription: BotApiMethod<'getMyDescription'>
  /** Use this method to change the bot's short description, which is shown on the bot's profile page and is sent together with the link when users share the bot. Returns _True_ on success. */
  setMyShortDescription: BotApiMethod<'setMyShortDescription'>
  /** Use this method to get the current bot short description for the given user language. Returns [BotShortDescription](https://core.telegram.org/bots/api#botshortdescription) on success. */
  getMyShortDescription: BotApiMethod<'getMyShortDescription'>
  /** Changes the profile photo of the bot. Returns _True_ on success. */
  setMyProfilePhoto: BotApiMethod<'setMyProfilePhoto'>
  /** Removes the profile photo of the bot. Requires no parameters. Returns _True_ on success. */
  removeMyProfilePhoto: BotApiMethod<'removeMyProfilePhoto'>
  /** Use this method to change the bot's menu button in a private chat, or the default menu button. Returns _True_ on success. */
  setChatMenuButton: BotApiMethod<'setChatMenuButton'>
  /** Use this method to get the current value of the bot's menu button in a private chat, or the default menu button. Returns [MenuButton](https://core.telegram.org/bots/api#menubutton) on success. */
  getChatMenuButton: BotApiMethod<'getChatMenuButton'>
  /** Use this method to change the default administrator rights requested by the bot when it's added as an administrator to groups or channels. These rights will be suggested to users, but they are free to modify the list before adding the bot. Returns _True_ on success. */
  setMyDefaultAdministratorRights: BotApiMethod<'setMyDefaultAdministratorRights'>
  /** Use this method to get the current default administrator rights of the bot. Returns [ChatAdministratorRights](https://core.telegram.org/bots/api#chatadministratorrights) on success. */
  getMyDefaultAdministratorRights: BotApiMethod<'getMyDefaultAdministratorRights'>
  /** Returns the list of gifts that can be sent by the bot to users and channel chats. Requires no parameters. Returns a [Gifts](https://core.telegram.org/bots/api#gifts) object. */
  getAvailableGifts: BotApiMethod<'getAvailableGifts'>
  /** Sends a gift to the given user or channel chat. The gift can't be converted to Telegram Stars by the receiver. Returns _True_ on success. */
  sendGift: BotApiMethod<'sendGift'>
  /** Gifts a Telegram Premium subscription to the given user. Returns _True_ on success. */
  giftPremiumSubscription: BotApiMethod<'giftPremiumSubscription'>
  /** Verifies a user [on behalf of the organization](https://telegram.org/verify#third-party-verification) which is represented by the bot. Returns _True_ on success. */
  verifyUser: BotApiMethod<'verifyUser'>
  /** Verifies a chat [on behalf of the organization](https://telegram.org/verify#third-party-verification) which is represented by the bot. Returns _True_ on success. */
  verifyChat: BotApiMethod<'verifyChat'>
  /** Removes verification from a user who is currently verified [on behalf of the organization](https://telegram.org/verify#third-party-verification) represented by the bot. Returns _True_ on success. */
  removeUserVerification: BotApiMethod<'removeUserVerification'>
  /** Removes verification from a chat that is currently verified [on behalf of the organization](https://telegram.org/verify#third-party-verification) represented by the bot. Returns _True_ on success. */
  removeChatVerification: BotApiMethod<'removeChatVerification'>
  /** Marks an incoming message as read on behalf of a business account. Requires the _can\_read\_messages_ business bot right. Returns _True_ on success. */
  readBusinessMessage: BotApiMethod<'readBusinessMessage'>
  /** Deletes messages on behalf of a business account. Requires the _can\_delete\_sent\_messages_ business bot right to delete messages sent by the bot itself, or the _can\_delete\_all\_messages_ business bot right to delete any message. Returns _True_ on success. */
  deleteBusinessMessages: BotApiMethod<'deleteBusinessMessages'>
  /** Changes the first and last name of a managed business account. Requires the _can\_edit\_name_ business bot right. Returns _True_ on success. */
  setBusinessAccountName: BotApiMethod<'setBusinessAccountName'>
  /** Changes the username of a managed business account. Requires the _can\_edit\_username_ business bot right. Returns _True_ on success. */
  setBusinessAccountUsername: BotApiMethod<'setBusinessAccountUsername'>
  /** Changes the bio of a managed business account. Requires the _can\_edit\_bio_ business bot right. Returns _True_ on success. */
  setBusinessAccountBio: BotApiMethod<'setBusinessAccountBio'>
  /** Changes the profile photo of a managed business account. Requires the _can\_edit\_profile\_photo_ business bot right. Returns _True_ on success. */
  setBusinessAccountProfilePhoto: BotApiMethod<'setBusinessAccountProfilePhoto'>
  /** Removes the current profile photo of a managed business account. Requires the _can\_edit\_profile\_photo_ business bot right. Returns _True_ on success. */
  removeBusinessAccountProfilePhoto: BotApiMethod<'removeBusinessAccountProfilePhoto'>
  /** Changes the privacy settings pertaining to incoming gifts in a managed business account. Requires the _can\_change\_gift\_settings_ business bot right. Returns _True_ on success. */
  setBusinessAccountGiftSettings: BotApiMethod<'setBusinessAccountGiftSettings'>
  /** Returns the amount of Telegram Stars owned by a managed business account. Requires the _can\_view\_gifts\_and\_stars_ business bot right. Returns [StarAmount](https://core.telegram.org/bots/api#staramount) on success. */
  getBusinessAccountStarBalance: BotApiMethod<'getBusinessAccountStarBalance'>
  /** Transfers Telegram Stars from the business account balance to the bot's balance. Requires the _can\_transfer\_stars_ business bot right. Returns _True_ on success. */
  transferBusinessAccountStars: BotApiMethod<'transferBusinessAccountStars'>
  /** Returns the gifts received and owned by a managed business account. Requires the _can\_view\_gifts\_and\_stars_ business bot right. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success. */
  getBusinessAccountGifts: BotApiMethod<'getBusinessAccountGifts'>
  /** Returns the gifts owned and hosted by a user. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success. */
  getUserGifts: BotApiMethod<'getUserGifts'>
  /** Returns the gifts owned by a chat. Returns [OwnedGifts](https://core.telegram.org/bots/api#ownedgifts) on success. */
  getChatGifts: BotApiMethod<'getChatGifts'>
  /** Use this method to get information about a unique gift by its name. Returns a [UniqueGift](https://core.telegram.org/bots/api#uniquegift) object on success. */
  getUniqueGift: BotApiMethod<'getUniqueGift'>
  /** Converts a given regular gift to Telegram Stars. Requires the _can\_convert\_gifts\_to\_stars_ business bot right. Returns _True_ on success. */
  convertGiftToStars: BotApiMethod<'convertGiftToStars'>
  /** Upgrades a given regular gift to a unique gift. Requires the _can\_transfer\_and\_upgrade\_gifts_ business bot right. Additionally requires the _can\_transfer\_stars_ business bot right if the upgrade is paid. Returns _True_ on success. */
  upgradeGift: BotApiMethod<'upgradeGift'>
  /** Transfers an owned unique gift to another user. Requires the _can\_transfer\_and\_upgrade\_gifts_ business bot right. Requires the _can\_transfer\_stars_ business bot right if the transfer is paid. Returns _True_ on success. */
  transferGift: BotApiMethod<'transferGift'>
  /** Deletes a regular gift owned by a managed business account without receiving Telegram Stars for it. Requires the _can\_convert\_gifts\_to\_stars_ business bot right. The gift can be deleted only if it isn't limited (the field _total\_count_ of the [Gift](https://core.telegram.org/bots/api#gift) is omitted) and wasn't refunded. Returns _True_ on success. */
  deleteBusinessAccountGift: BotApiMethod<'deleteBusinessAccountGift'>
  /** Posts a story on behalf of a managed business account. Requires the _can\_manage\_stories_ business bot right. Returns [Story](https://core.telegram.org/bots/api#story) on success. */
  postStory: BotApiMethod<'postStory'>
  /** Reposts a story on behalf of a business account from another business account. Both business accounts must be managed by the same bot, and the story on the source account must have been posted (or reposted) by the bot. Requires the _can\_manage\_stories_ business bot right for both business accounts. Returns [Story](https://core.telegram.org/bots/api#story) on success. */
  repostStory: BotApiMethod<'repostStory'>
  /** Edits a story previously posted by the bot on behalf of a managed business account. Requires the _can\_manage\_stories_ business bot right. Returns [Story](https://core.telegram.org/bots/api#story) on success. */
  editStory: BotApiMethod<'editStory'>
  /** Deletes a story previously posted by the bot on behalf of a managed business account. Requires the _can\_manage\_stories_ business bot right. Returns _True_ on success. */
  deleteStory: BotApiMethod<'deleteStory'>
  /** Use this method to set the result of an interaction with a [Web App](https://core.telegram.org/bots/webapps) and send a corresponding message on behalf of the user to the chat from which the query originated. On success, a [SentWebAppMessage](https://core.telegram.org/bots/api#sentwebappmessage) object is returned. */
  answerWebAppQuery: BotApiMethod<'answerWebAppQuery'>
  /** Stores a message that can be sent by a user of a Mini App. Returns a [PreparedInlineMessage](https://core.telegram.org/bots/api#preparedinlinemessage) object. */
  savePreparedInlineMessage: BotApiMethod<'savePreparedInlineMessage'>
  /** Stores a keyboard button that can be used by a user within a Mini App. Returns a [PreparedKeyboardButton](https://core.telegram.org/bots/api#preparedkeyboardbutton) object. */
  savePreparedKeyboardButton: BotApiMethod<'savePreparedKeyboardButton'>
  /** Use this method to edit text, rich and [game](https://core.telegram.org/bots/api#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent. */
  editMessageText: BotApiMethod<'editMessageText'>
  /** Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent. */
  editMessageCaption: BotApiMethod<'editMessageCaption'>
  /** Use this method to edit animation, audio, document, live photo, photo, or video messages, or to replace a text or a rich message with media. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo, a live photo, or a video otherwise. When an inline message is edited, a new file can't be uploaded; use a previously uploaded file via its file\_id or specify a URL. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent. */
  editMessageMedia: BotApiMethod<'editMessageMedia'>
  /** Use this method to edit live location messages. A location can be edited until its _live\_period_ expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. */
  editMessageLiveLocation: BotApiMethod<'editMessageLiveLocation'>
  /** Use this method to stop updating a live location message before _live\_period_ expires. On success, if the message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. */
  stopMessageLiveLocation: BotApiMethod<'stopMessageLiveLocation'>
  /** Use this method to edit a checklist on behalf of a connected business account. On success, the edited [Message](https://core.telegram.org/bots/api#message) is returned. */
  editMessageChecklist: BotApiMethod<'editMessageChecklist'>
  /** Use this method to edit data of a widget in a message sent by the bot or via the bot (for inline bots). Public data of a shared widget can be changed at most once per second. On success, _True_ is returned. */
  editMessageWidgetData: BotApiMethod<'editMessageWidgetData'>
  /** Use this method to edit public data of a shared widget created by the bot. A shared widget can be edited at most once per second. On success, _True_ is returned. */
  editSharedWidgetData: BotApiMethod<'editSharedWidgetData'>
  /** Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent. */
  editMessageReplyMarkup: BotApiMethod<'editMessageReplyMarkup'>
  /** Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api#poll) is returned. */
  stopPoll: BotApiMethod<'stopPoll'>
  /** Use this method to edit an ephemeral text or rich message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned. */
  editEphemeralMessageText: BotApiMethod<'editEphemeralMessageText'>
  /** Use this method to edit the media of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned. */
  editEphemeralMessageMedia: BotApiMethod<'editEphemeralMessageMedia'>
  /** Use this method to edit the caption of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned. */
  editEphemeralMessageCaption: BotApiMethod<'editEphemeralMessageCaption'>
  /** Use this method to edit only the reply markup of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, _True_ is returned. */
  editEphemeralMessageReplyMarkup: BotApiMethod<'editEphemeralMessageReplyMarkup'>
  /** Use this method to approve a suggested post in a direct messages chat. The bot must have the 'can\_post\_messages' administrator right in the corresponding channel chat. Returns _True_ on success. */
  approveSuggestedPost: BotApiMethod<'approveSuggestedPost'>
  /** Use this method to decline a suggested post in a direct messages chat. The bot must have the 'can\_manage\_direct\_messages' administrator right in the corresponding channel chat. Returns _True_ on success. */
  declineSuggestedPost: BotApiMethod<'declineSuggestedPost'>
  /**
   * Use this method to delete a message, including service messages, with the following limitations:
   *
   * \- A message can only be deleted if it was sent less than 48 hours ago.
   *
   * \- Service messages about a supergroup, channel, or forum topic creation can't be deleted.
   *
   * \- A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.
   *
   * \- Bots can delete outgoing messages in private chats, groups, and supergroups.
   *
   * \- Bots can delete incoming messages in private chats.
   *
   * \- Bots granted _can\_post\_messages_ permissions can delete outgoing messages in channels.
   *
   * \- If the bot is an administrator of a group, it can delete any message there.
   *
   * \- If the bot has the _can\_delete\_messages_ administrator right in a supergroup or a channel, it can delete any message there.
   *
   * \- If the bot has the _can\_manage\_direct\_messages_ administrator right in a channel, it can delete any message in the corresponding direct messages chat.
   *
   * Returns _True_ on success.
   */
  deleteMessage: BotApiMethod<'deleteMessage'>
  /** Use this method to delete multiple messages simultaneously. If some of the specified messages can't be found, they are skipped. Returns _True_ on success. */
  deleteMessages: BotApiMethod<'deleteMessages'>
  /** Use this method to delete an ephemeral message. Note that it is not guaranteed that the user will receive the message deletion event, especially if they are offline. Returns _True_ on success. */
  deleteEphemeralMessage: BotApiMethod<'deleteEphemeralMessage'>
  /** Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can\_delete\_messages' administrator right in the chat. Returns _True_ on success. */
  deleteMessageReaction: BotApiMethod<'deleteMessageReaction'>
  /** Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given user or chat. The bot must have the 'can\_delete\_messages' administrator right in the chat. Returns _True_ on success. */
  deleteAllMessageReactions: BotApiMethod<'deleteAllMessageReactions'>
  /** Use this method to send static .WEBP, [animated](https://telegram.org/blog/animated-stickers) .TGS, or [video](https://telegram.org/blog/video-stickers-better-reactions) .WEBM stickers. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendSticker: BotApiMethod<'sendSticker'>
  /** Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api#stickerset) object is returned. */
  getStickerSet: BotApiMethod<'getStickerSet'>
  /** Use this method to get information about custom emoji stickers by their identifiers. Returns an Array of [Sticker](https://core.telegram.org/bots/api#sticker) objects. */
  getCustomEmojiStickers: BotApiMethod<'getCustomEmojiStickers'>
  /** Use this method to upload a file with a sticker for later use in the [createNewStickerSet](https://core.telegram.org/bots/api#createnewstickerset), [addStickerToSet](https://core.telegram.org/bots/api#addstickertoset), or [replaceStickerInSet](https://core.telegram.org/bots/api#replacestickerinset) methods (the file can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api#file) on success. */
  uploadStickerFile: BotApiMethod<'uploadStickerFile'>
  /** Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. Returns _True_ on success. */
  createNewStickerSet: BotApiMethod<'createNewStickerSet'>
  /** Use this method to add a new sticker to a set created by the bot. Emoji sticker sets can have up to 200 stickers. Other sticker sets can have up to 120 stickers. Returns _True_ on success. */
  addStickerToSet: BotApiMethod<'addStickerToSet'>
  /** Use this method to move a sticker in a set created by the bot to a specific position. Returns _True_ on success. */
  setStickerPositionInSet: BotApiMethod<'setStickerPositionInSet'>
  /** Use this method to delete a sticker from a set created by the bot. Returns _True_ on success. */
  deleteStickerFromSet: BotApiMethod<'deleteStickerFromSet'>
  /** Use this method to replace an existing sticker in a sticker set with a new one. The method is equivalent to calling [deleteStickerFromSet](https://core.telegram.org/bots/api#deletestickerfromset), then [addStickerToSet](https://core.telegram.org/bots/api#addstickertoset), then [setStickerPositionInSet](https://core.telegram.org/bots/api#setstickerpositioninset). Returns _True_ on success. */
  replaceStickerInSet: BotApiMethod<'replaceStickerInSet'>
  /** Use this method to change the list of emoji assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns _True_ on success. */
  setStickerEmojiList: BotApiMethod<'setStickerEmojiList'>
  /** Use this method to change search keywords assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns _True_ on success. */
  setStickerKeywords: BotApiMethod<'setStickerKeywords'>
  /** Use this method to change the [mask position](https://core.telegram.org/bots/api#maskposition) of a mask sticker. The sticker must belong to a sticker set that was created by the bot. Returns _True_ on success. */
  setStickerMaskPosition: BotApiMethod<'setStickerMaskPosition'>
  /** Use this method to set the title of a created sticker set. Returns _True_ on success. */
  setStickerSetTitle: BotApiMethod<'setStickerSetTitle'>
  /** Use this method to set the thumbnail of a regular or mask sticker set. The format of the thumbnail file must match the format of the stickers in the set. Returns _True_ on success. */
  setStickerSetThumbnail: BotApiMethod<'setStickerSetThumbnail'>
  /** Use this method to set the thumbnail of a custom emoji sticker set. Returns _True_ on success. */
  setCustomEmojiStickerSetThumbnail: BotApiMethod<'setCustomEmojiStickerSetThumbnail'>
  /** Use this method to delete a sticker set that was created by the bot. Returns _True_ on success. */
  deleteStickerSet: BotApiMethod<'deleteStickerSet'>
  /** Use this method to send rich messages. If the message contains a block with a media element, then the bot must have the right to send the media to the chat. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendRichMessage: BotApiMethod<'sendRichMessage'>
  /** Use this method to stream a partial rich message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call [sendRichMessage](https://core.telegram.org/bots/api#sendrichmessage) with the complete message to persist it in the user's chat. Returns _True_ on success. */
  sendRichMessageDraft: BotApiMethod<'sendRichMessageDraft'>
  /**
   * Use this method to send answers to an inline query. On success, _True_ is returned.
   *
   * No more than **50** results per query are allowed.
   */
  answerInlineQuery: BotApiMethod<'answerInlineQuery'>
  /** Use this method to send invoices. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendInvoice: BotApiMethod<'sendInvoice'>
  /** Use this method to create a link for an invoice. Returns the created invoice link as _String_ on success. */
  createInvoiceLink: BotApiMethod<'createInvoiceLink'>
  /** If you sent an invoice requesting a shipping address and the parameter _is\_flexible_ was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api#update) with a _shipping\_query_ field to the bot. Use this method to reply to shipping queries. On success, _True_ is returned. */
  answerShippingQuery: BotApiMethod<'answerShippingQuery'>
  /** Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api#update) with the field _pre\_checkout\_query_. Use this method to respond to such pre-checkout queries. On success, _True_ is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent. */
  answerPreCheckoutQuery: BotApiMethod<'answerPreCheckoutQuery'>
  /** A method to get the current Telegram Stars balance of the bot. Requires no parameters. On success, returns a [StarAmount](https://core.telegram.org/bots/api#staramount) object. */
  getMyStarBalance: BotApiMethod<'getMyStarBalance'>
  /** Returns the bot's Telegram Star transactions in chronological order. On success, returns a [StarTransactions](https://core.telegram.org/bots/api#startransactions) object. */
  getStarTransactions: BotApiMethod<'getStarTransactions'>
  /** Refunds a successful payment in [Telegram Stars](https://t.me/BotNews/90). Returns _True_ on success. */
  refundStarPayment: BotApiMethod<'refundStarPayment'>
  /** Allows the bot to cancel or re-enable extension of a subscription paid in Telegram Stars. Returns _True_ on success. */
  editUserStarSubscription: BotApiMethod<'editUserStarSubscription'>
  /**
   * Informs a user that some of the Telegram Passport elements they provided contain errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns _True_ on success.
   *
   * Use this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.
   */
  setPassportDataErrors: BotApiMethod<'setPassportDataErrors'>
  /** Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api#message) is returned. */
  sendGame: BotApiMethod<'sendGame'>
  /** Use this method to set the score of the specified user in a game message. On success, if the message is not an inline message, the [Message](https://core.telegram.org/bots/api#message) is returned; otherwise, _True_ is returned. Returns an error if the new score is not greater than the user's current score in the chat and _force_ is _False_. */
  setGameScore: BotApiMethod<'setGameScore'>
  /**
   * Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. Returns an Array of [GameHighScore](https://core.telegram.org/bots/api#gamehighscore) objects.
   *
   * > This method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and their neighbors are not among them. Please note that this behavior is subject to change.
   */
  getGameHighScores: BotApiMethod<'getGameHighScores'>
}

export declare namespace Types {
  /**
   * This [object](https://core.telegram.org/bots/api#available-types) represents an incoming update.
   *
   * At most **one** of the optional fields can be present in any given update.
   */
  export interface Update {
    /** The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This identifier becomes especially handy if you're using [webhooks](https://core.telegram.org/bots/api#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then the identifier of the next update will be chosen randomly instead of sequentially. */
    update_id: number
    /** New incoming message of any kind - text, photo, sticker, etc. */
    message?: Types.Message | undefined
    /** New version of a message that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot. */
    edited_message?: Types.Message | undefined
    /** New incoming channel post of any kind - text, photo, sticker, etc. */
    channel_post?: Types.Message | undefined
    /** New version of a channel post that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot. */
    edited_channel_post?: Types.Message | undefined
    /** The bot was connected to or disconnected from a business account, or a user edited an existing connection with the bot */
    business_connection?: Types.BusinessConnection | undefined
    /** New message from a connected business account */
    business_message?: Types.Message | undefined
    /** New version of a message from a connected business account */
    edited_business_message?: Types.Message | undefined
    /** Messages were deleted from a connected business account */
    deleted_business_messages?: Types.BusinessMessagesDeleted | undefined
    /** New guest message. The bot can use the field _Message.guest\_query\_id_ and the method [answerGuestQuery](https://core.telegram.org/bots/api#answerguestquery) to send a message in response. */
    guest_message?: Types.Message | undefined
    /** A reaction to a message was changed by a user. The bot must be an administrator in the chat and must explicitly specify `"message_reaction"` in the list of _allowed\_updates_ to receive these updates. The update isn't received for reactions set by bots. */
    message_reaction?: Types.MessageReactionUpdated | undefined
    /** Reactions to a message with anonymous reactions were changed. The bot must be an administrator in the chat and must explicitly specify `"message_reaction_count"` in the list of _allowed\_updates_ to receive these updates. The updates are grouped and can be sent with a delay of up to a few minutes. */
    message_reaction_count?: Types.MessageReactionCountUpdated | undefined
    /** New incoming [inline](https://core.telegram.org/bots/api#inline-mode) query */
    inline_query?: Types.InlineQuery | undefined
    /** The result of an [inline](https://core.telegram.org/bots/api#inline-mode) query that was chosen by a user and sent to their chat partner. Please see our documentation on the [feedback collecting](https://core.telegram.org/bots/inline#collecting-feedback) for details on how to enable these updates for your bot. The updates can also be enabled using the parameter _inline\_feedback\_share\_denominator_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings). */
    chosen_inline_result?: Types.ChosenInlineResult | undefined
    /** New incoming callback query */
    callback_query?: Types.CallbackQuery | undefined
    /** New incoming query from a widget in a message sent by the bot or via the bot */
    widget_query?: Types.WidgetQuery | undefined
    /** New incoming query from a forwarded message with a shared widget */
    shared_widget_query?: Types.SharedWidgetQuery | undefined
    /** New incoming shipping query. Only for invoices with flexible price. */
    shipping_query?: Types.ShippingQuery | undefined
    /** New incoming pre-checkout query. Contains full information about checkout. */
    pre_checkout_query?: Types.PreCheckoutQuery | undefined
    /** A user purchased paid media with a non-empty payload sent by the bot in a non-channel chat */
    purchased_paid_media?: Types.PaidMediaPurchased | undefined
    /** New poll state. Bots receive only updates about manually stopped polls and polls which are sent by the bot. */
    poll?: Types.Poll | undefined
    /** A user changed their answer in a non-anonymous poll. Bots receive new votes only in polls that were sent by the bot itself. */
    poll_answer?: Types.PollAnswer | undefined
    /** The bot's chat member status was updated in a chat. For private chats, this update is received only when the bot is blocked or unblocked by the user. */
    my_chat_member?: Types.ChatMemberUpdated | undefined
    /** A chat member's status was updated in a chat. The bot must be an administrator in the chat and must explicitly specify `"chat_member"` in the list of _allowed\_updates_ to receive these updates. */
    chat_member?: Types.ChatMemberUpdated | undefined
    /** A request to join the chat has been sent. The bot must have the _can\_invite\_users_ administrator right in the chat to receive these updates. */
    chat_join_request?: Types.ChatJoinRequest | undefined
    /** A chat boost was added or changed. The bot must be an administrator in the chat to receive these updates. */
    chat_boost?: Types.ChatBoostUpdated | undefined
    /** A boost was removed from a chat. The bot must be an administrator in the chat to receive these updates. */
    removed_chat_boost?: Types.ChatBoostRemoved | undefined
    /** A new bot was created to be managed by the bot, or the token or owner of a managed bot was changed */
    managed_bot?: Types.ManagedBotUpdated | undefined
    /** User payment subscription has changed */
    subscription?: Types.BotSubscriptionUpdated | undefined
    /** A user asked the bot to stop the generation of a message */
    stopped_message_generation?: Types.MessageGenerationStopped | undefined
  }

  /** Describes the current status of a webhook. */
  export interface WebhookInfo {
    /** Webhook URL, may be empty if webhook is not set up */
    url: string
    /** _True_, if a custom certificate was provided for webhook certificate checks */
    has_custom_certificate: boolean
    /** Number of updates awaiting delivery */
    pending_update_count: number
    /** Currently used webhook IP address */
    ip_address?: string | undefined
    /** Unix time for the most recent error that happened when trying to deliver an update via webhook */
    last_error_date?: number | undefined
    /** Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook */
    last_error_message?: string | undefined
    /** Unix time of the most recent error that happened when trying to synchronize available updates with Telegram datacenters */
    last_synchronization_error_date?: number | undefined
    /** The maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery */
    max_connections?: number | undefined
    /** A list of update types the bot is subscribed to. Defaults to all update types except _chat\_member_, _message\_reaction_, and _message\_reaction\_count_. */
    allowed_updates?: Array<string> | undefined
  }

  /** This object contains full information about the bot itself. */
  export interface BotFullInfo {
    /** Unique identifier for this bot. */
    id: number
    /** Always _True_ */
    is_bot: true
    /** Bot's first name */
    first_name: string
    /** Bot's username */
    username?: string | undefined
    /** If non-empty, the list of all [active usernames](https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames) of the bot */
    active_usernames?: Array<string> | undefined
    /** _True_, if the bot can be added to groups */
    can_join_groups: boolean
    /** _True_, if [privacy mode](https://core.telegram.org/bots/features#privacy-mode) is disabled for the bot */
    can_read_all_group_messages: boolean
    /** _True_, if the bot supports guest queries from chats it is not a member of */
    supports_guest_queries: boolean
    /** _True_, if the bot supports inline queries */
    supports_inline_queries: boolean
    /** Placeholder for inline queries, which is shown in the input field after the bot's username; omitted if the default placeholder is used */
    inline_query_placeholder?: string | undefined
    /** _True_, if the bot requests the location of the user with every inline query */
    needs_inline_query_location: boolean
    /** _True_, if the bot can be connected to a user account to manage it */
    can_connect_to_business: boolean
    /** _True_, if the bot has a main Web App */
    has_main_web_app: boolean
    /** _True_, if the bot has forum topic mode enabled in private chats */
    has_topics_enabled: boolean
    /** _True_, if the bot allows users to create and delete topics in private chats */
    allows_users_to_create_topics: boolean
    /** _True_, if topics in private chats with the bot are shown in a sidebar */
    has_topic_sidebar: boolean
    /** _True_, if other bots can be created to be controlled by the bot */
    can_manage_bots: boolean
    /** _True_, if the bot supports join request queries and can be assigned to process them */
    supports_join_request_queries: boolean
  }

  /** This object represents a Telegram user or bot. */
  export interface User {
    /** Unique identifier for this user or bot. */
    id: number
    /** _True_, if this user is a bot */
    is_bot: boolean
    /** User's or bot's first name */
    first_name: string
    /** User's or bot's last name */
    last_name?: string | undefined
    /** User's or bot's username */
    username?: string | undefined
    /** [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language */
    language_code?: string | undefined
    /** _True_, if this user is a Telegram Premium user */
    is_premium?: true | undefined
    /** _True_, if this user added the bot to the attachment menu */
    added_to_attachment_menu?: true | undefined
  }

  /** This object represents a chat. */
  export interface Chat {
    /** Unique identifier for this chat. */
    id: number
    /** Type of the chat, can be either “private”, “group”, “supergroup” or “channel” */
    type: 'private' | 'group' | 'supergroup' | 'channel'
    /** Title, for supergroups, channels and group chats */
    title?: string | undefined
    /** Username, for private chats, supergroups and channels if available */
    username?: string | undefined
    /** First name of the other party in a private chat */
    first_name?: string | undefined
    /** Last name of the other party in a private chat */
    last_name?: string | undefined
    /** _True_, if the supergroup chat is a forum (has [topics](https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups) enabled) */
    is_forum?: true | undefined
    /** _True_, if the chat is the direct messages chat of a channel */
    is_direct_messages?: true | undefined
  }

  /** This object contains full information about a chat. */
  export interface ChatFullInfo {
    /** Unique identifier for this chat. */
    id: number
    /** Type of the chat, can be either “private”, “group”, “supergroup” or “channel” */
    type: 'private' | 'group' | 'supergroup' | 'channel'
    /** Title, for supergroups, channels and group chats */
    title?: string | undefined
    /** Username, for private chats, supergroups and channels if available */
    username?: string | undefined
    /** First name of the other party in a private chat */
    first_name?: string | undefined
    /** Last name of the other party in a private chat */
    last_name?: string | undefined
    /** _True_, if the supergroup chat is a forum (has [topics](https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups) enabled) */
    is_forum?: true | undefined
    /** _True_, if the chat is the direct messages chat of a channel */
    is_direct_messages?: true | undefined
    /** Identifier of the accent color for the chat name and backgrounds of the chat photo, reply header, and link preview. See [accent colors](https://core.telegram.org/bots/api#accent-colors) for more details. */
    accent_color_id: number
    /** The maximum number of reactions that can be set on a message in the chat */
    max_reaction_count: number
    /** Chat photo */
    photo?: Types.ChatPhoto | undefined
    /** If non-empty, the list of all [active chat usernames](https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames); for private chats, supergroups and channels */
    active_usernames?: Array<string> | undefined
    /** For private chats, the date of birth of the user */
    birthdate?: Types.Birthdate | undefined
    /** For private chats with business accounts, the intro of the business */
    business_intro?: Types.BusinessIntro | undefined
    /** For private chats with business accounts, the location of the business */
    business_location?: Types.BusinessLocation | undefined
    /** For private chats with business accounts, the opening hours of the business */
    business_opening_hours?: Types.BusinessOpeningHours | undefined
    /** For private chats, the personal channel of the user */
    personal_chat?: Types.Chat | undefined
    /** Information about the corresponding channel chat; for direct messages chats only */
    parent_chat?: Types.Chat | undefined
    /** List of available reactions allowed in the chat. If omitted, then all [emoji reactions](https://core.telegram.org/bots/api#reactiontypeemoji) are allowed. */
    available_reactions?: Array<Types.ReactionType> | undefined
    /** Custom emoji identifier of the emoji chosen by the chat for the reply header and link preview background */
    background_custom_emoji_id?: string | undefined
    /** Identifier of the accent color for the chat's profile background. See [profile accent colors](https://core.telegram.org/bots/api#profile-accent-colors) for more details. */
    profile_accent_color_id?: number | undefined
    /** Custom emoji identifier of the emoji chosen by the chat for its profile background */
    profile_background_custom_emoji_id?: string | undefined
    /** Custom emoji identifier of the emoji status of the chat or the other party in a private chat */
    emoji_status_custom_emoji_id?: string | undefined
    /** Expiration date of the emoji status of the chat or the other party in a private chat, in Unix time, if any */
    emoji_status_expiration_date?: number | undefined
    /** Bio of the other party in a private chat */
    bio?: string | undefined
    /** _True_, if the privacy settings of the other party in the private chat allow using `tg://user?id=<user_id>` links only in chats with the user */
    has_private_forwards?: true | undefined
    /** _True_, if the privacy settings of the other party restrict sending voice and video note messages in the private chat */
    has_restricted_voice_and_video_messages?: true | undefined
    /** _True_, if users need to join the supergroup before they can send messages */
    join_to_send_messages?: true | undefined
    /** _True_, if all users directly joining the supergroup without using an invite link need to be approved by supergroup administrators */
    join_by_request?: true | undefined
    /** Description, for groups, supergroups and channel chats */
    description?: string | undefined
    /** Primary invite link, for groups, supergroups and channel chats */
    invite_link?: string | undefined
    /** The most recent pinned message (by sending date) */
    pinned_message?: Types.Message | undefined
    /** Default chat member permissions, for groups and supergroups */
    permissions?: Types.ChatPermissions | undefined
    /** Information about types of gifts that are accepted by the chat or by the corresponding user for private chats */
    accepted_gift_types: Types.AcceptedGiftTypes
    /** _True_, if paid media messages can be sent or forwarded to the channel chat. The field is available only for channel chats. */
    can_send_paid_media?: true | undefined
    /** For supergroups, the minimum allowed delay between consecutive messages sent by each unprivileged user; in seconds */
    slow_mode_delay?: number | undefined
    /** For supergroups, the minimum number of boosts that a non-administrator user needs to add in order to ignore slow mode and chat permissions */
    unrestrict_boost_count?: number | undefined
    /** The time after which all messages sent to the chat will be automatically deleted; in seconds */
    message_auto_delete_time?: number | undefined
    /** _True_, if aggressive anti-spam checks are enabled in the supergroup. The field is only available to chat administrators. */
    has_aggressive_anti_spam_enabled?: true | undefined
    /** _True_, if non-administrators can only get the list of bots and administrators in the chat */
    has_hidden_members?: true | undefined
    /** _True_, if messages from the chat can't be forwarded to other chats */
    has_protected_content?: true | undefined
    /** _True_, if new chat members will have access to old messages; available only to chat administrators */
    has_visible_history?: true | undefined
    /** For supergroups, name of the group sticker set */
    sticker_set_name?: string | undefined
    /** _True_, if the bot can change the group sticker set */
    can_set_sticker_set?: true | undefined
    /** For supergroups, the name of the group's custom emoji sticker set. Custom emoji from this set can be used by all users and bots in the group. */
    custom_emoji_sticker_set_name?: string | undefined
    /** Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. */
    linked_chat_id?: number | undefined
    /** For supergroups, the location to which the supergroup is connected */
    location?: Types.ChatLocation | undefined
    /** For private chats, the rating of the user if any */
    rating?: Types.UserRating | undefined
    /** For private chats, the first audio added to the profile of the user */
    first_profile_audio?: Types.Audio | undefined
    /** The color scheme based on a unique gift that must be used for the chat's name, message replies and link previews */
    unique_gift_colors?: Types.UniqueGiftColors | undefined
    /** The number of Telegram Stars a general user has to pay to send a message to the chat */
    paid_message_star_count?: number | undefined
    /** The bot that processes join request queries in the chat. The field is only available to chat administrators. */
    guard_bot?: Types.User | undefined
    /** The [Community](https://core.telegram.org/bots/api#community) to which the chat belongs */
    community?: Types.Community | undefined
    /** For private chats, the TON wallet card of the user, which is shown on their profile page */
    ton_wallet_card?: Types.TonWalletCard | undefined
    /** For private chats, supergroups and channels, the theme of the screen for sharing a link to the user or the chat; omitted if the default theme is used */
    share_theme?: Types.ChatShareTheme | undefined
  }

  /** This object represents a message. */
  export interface Message {
    /** Unique message identifier inside this chat; 0 for ephemeral messages. In specific instances (e.g., a message containing a video sent to a big chat), the server might automatically schedule a message instead of sending it immediately. In such cases, this field will be 0 and the relevant message will be unusable until it is actually sent. */
    message_id: number
    /** Unique identifier of a message thread or forum topic to which the message belongs; for supergroups and private chats only */
    message_thread_id?: number | undefined
    /** Information about the direct messages chat topic that contains the message */
    direct_messages_topic?: Types.DirectMessagesTopic | undefined
    /** Sender of the message; may be empty for messages sent to channels. For backward compatibility, if the message was sent on behalf of a chat, the field contains a fake sender user in non-channel chats. */
    from?: Types.User | undefined
    /** Sender of the message when sent on behalf of a chat. For example, the supergroup itself for messages sent by its anonymous administrators or a linked channel for messages automatically forwarded to the channel's discussion group. For backward compatibility, if the message was sent on behalf of a chat, the field _from_ contains a fake sender user in non-channel chats. */
    sender_chat?: Types.Chat | undefined
    /** If the sender of the message boosted the chat, the number of boosts added by the user */
    sender_boost_count?: number | undefined
    /** The bot that actually sent the message on behalf of the business account. Available only for outgoing messages sent on behalf of the connected business account. */
    sender_business_bot?: Types.User | undefined
    /** Tag or custom title of the sender of the message; for supergroups only */
    sender_tag?: string | undefined
    /** For ephemeral messages, the user who received the message */
    receiver_user?: Types.User | undefined
    /** For ephemeral messages, identifier of the ephemeral message inside this chat. The identifier may be reused for another ephemeral message after the message is deleted or expires. */
    ephemeral_message_id?: number | undefined
    /** Date the message was sent in Unix time. It is always a positive number, representing a valid date. */
    date: number
    /** The unique identifier for the guest query. Use this identifier with the method [answerGuestQuery](https://core.telegram.org/bots/api#answerguestquery) to send a response message. If non-empty, the message belongs to the chat where the guest bot was summoned, which may not coincide with other existing bot chats sharing the same identifier. */
    guest_query_id?: string | undefined
    /** Unique identifier of the business connection from which the message was received. If non-empty, the message belongs to a chat of the corresponding business account that is independent from any potential bot chat which might share the same identifier. */
    business_connection_id?: string | undefined
    /** Chat the message belongs to */
    chat: Types.Chat
    /** Information about the original message for forwarded messages */
    forward_origin?: Types.MessageOrigin | undefined
    /** _True_, if the message is sent to a topic in a forum supergroup or a private chat with the bot */
    is_topic_message?: true | undefined
    /** _True_, if the message is a channel post that was automatically forwarded to the connected discussion group */
    is_automatic_forward?: true | undefined
    /** For replies in the same chat and message thread, the original message. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain further _reply\_to\_message_ fields even if it itself is a reply. If the message is a reply to an ephemeral message, then this field may be omitted. */
    reply_to_message?: Types.Message | undefined
    /** Information about the message that is being replied to, which may come from another chat or forum topic */
    external_reply?: Types.ExternalReplyInfo | undefined
    /** For replies that quote part of the original message, the quoted part of the message */
    quote?: Types.TextQuote | undefined
    /** For replies to a story, the original story */
    reply_to_story?: Types.Story | undefined
    /** Identifier of the specific checklist task that is being replied to */
    reply_to_checklist_task_id?: number | undefined
    /** Persistent identifier of the specific poll option that is being replied to */
    reply_to_poll_option_id?: string | undefined
    /** Bot through which the message was sent */
    via_bot?: Types.User | undefined
    /** For a message sent by a guest bot, this is the user whose original message triggered the bot's response */
    guest_bot_caller_user?: Types.User | undefined
    /** For a message sent by a guest bot, this is the chat whose original message triggered the bot's response */
    guest_bot_caller_chat?: Types.Chat | undefined
    /** Date the message was last edited in Unix time */
    edit_date?: number | undefined
    /** _True_, if the message can't be forwarded */
    has_protected_content?: true | undefined
    /** _True_, if the message was sent by an implicit action, for example, as an away or a greeting business message, or as a scheduled message */
    is_from_offline?: true | undefined
    /** _True_, if the message is a paid post. Note that such posts must not be deleted for 24 hours to receive the payment and can't be edited. */
    is_paid_post?: true | undefined
    /** The unique identifier inside this chat of a media message group this message belongs to */
    media_group_id?: string | undefined
    /** Signature of the post author for messages in channels, or the custom title of an anonymous group administrator */
    author_signature?: string | undefined
    /** The number of Telegram Stars that were paid by the sender of the message to send it */
    paid_star_count?: number | undefined
    /** For text messages, the actual UTF-8 text of the message */
    text?: string | undefined
    /** For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text */
    entities?: Array<Types.MessageEntity> | undefined
    /** Options used for link preview generation for the message, if it is a text message and link preview options were changed */
    link_preview_options?: Types.LinkPreviewOptions | undefined
    /** Information about suggested post parameters if the message is a suggested post in a channel direct messages chat. If the message is an approved or declined suggested post, then it can't be edited. */
    suggested_post_info?: Types.SuggestedPostInfo | undefined
    /** Unique identifier of the message effect added to the message */
    effect_id?: string | undefined
    /** Message is a rich formatted message */
    rich_message?: Types.RichMessage | undefined
    /** Message is an animation, information about the animation. For backward compatibility, when this field is set, the _document_ field will also be set. */
    animation?: Types.Animation | undefined
    /** Message is an audio file, information about the file */
    audio?: Types.Audio | undefined
    /** Message is a general file, information about the file */
    document?: Types.Document | undefined
    /** Message is a live photo, information about the live photo. For backward compatibility, when this field is set, the _photo_ field will also be set. */
    live_photo?: Types.LivePhoto | undefined
    /** Message contains paid media; information about the paid media */
    paid_media?: Types.PaidMediaInfo | undefined
    /** Message is a photo, available sizes of the photo */
    photo?: Array<Types.PhotoSize> | undefined
    /** Message is a sticker, information about the sticker */
    sticker?: Types.Sticker | undefined
    /** Message is a forwarded story */
    story?: Types.Story | undefined
    /** Message is a video, information about the video */
    video?: Types.Video | undefined
    /** Message is a [video note](https://telegram.org/blog/video-messages-and-telescope), information about the video message */
    video_note?: Types.VideoNote | undefined
    /** Message is a voice message, information about the file */
    voice?: Types.Voice | undefined
    /** Message is an HTML widget, information about the widget */
    widget?: Types.Widget | undefined
    /** Caption for the animation, audio, document, live photo, paid media, photo, video, voice, or widget */
    caption?: string | undefined
    /** For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** _True_, if the caption must be shown above the message media or the widget */
    show_caption_above_media?: true | undefined
    /** _True_, if the message media is covered by a spoiler animation */
    has_media_spoiler?: true | undefined
    /** Message is a checklist */
    checklist?: Types.Checklist | undefined
    /** Message is a shared contact, information about the contact */
    contact?: Types.Contact | undefined
    /** Message is a dice with random value */
    dice?: Types.Dice | undefined
    /** Message is a game, information about the game. [More about games »](https://core.telegram.org/bots/api#games) */
    game?: Types.Game | undefined
    /** Message is a native poll, information about the poll */
    poll?: Types.Poll | undefined
    /** Message is a venue, information about the venue. For backward compatibility, when this field is set, the _location_ field will also be set. */
    venue?: Types.Venue | undefined
    /** Message is a shared location, information about the location */
    location?: Types.Location | undefined
    /** New members that were added to the group or supergroup and information about them (the bot itself may be one of these members) */
    new_chat_members?: Array<Types.User> | undefined
    /** A member was removed from the group, information about them (this member may be the bot itself) */
    left_chat_member?: Types.User | undefined
    /** Service message: chat owner has left */
    chat_owner_left?: Types.ChatOwnerLeft | undefined
    /** Service message: chat owner has changed */
    chat_owner_changed?: Types.ChatOwnerChanged | undefined
    /** A chat title was changed to this value */
    new_chat_title?: string | undefined
    /** A chat photo was changed to this value */
    new_chat_photo?: Array<Types.PhotoSize> | undefined
    /** Service message: the chat photo was deleted */
    delete_chat_photo?: true | undefined
    /** Service message: the group has been created */
    group_chat_created?: true | undefined
    /** Service message: the supergroup has been created. This field can't be received in a message coming through updates, because a bot can't be a member of a supergroup when it is created. It can only be found in reply\_to\_message if someone replies to the very first message in a directly created supergroup. */
    supergroup_chat_created?: true | undefined
    /** Service message: the channel has been created. This field can't be received in a message coming through updates, because a bot can't be a member of a channel when it is created. It can only be found in reply\_to\_message if someone replies to the very first message in a channel. */
    channel_chat_created?: true | undefined
    /** Service message: auto-delete timer settings changed in the chat */
    message_auto_delete_timer_changed?: Types.MessageAutoDeleteTimerChanged | undefined
    /** The group has been migrated to a supergroup with the specified identifier. */
    migrate_to_chat_id?: number | undefined
    /** The supergroup has been migrated from a group with the specified identifier. */
    migrate_from_chat_id?: number | undefined
    /** Specified message was pinned. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain further _reply\_to\_message_ fields even if it itself is a reply. */
    pinned_message?: Types.MaybeInaccessibleMessage | undefined
    /** Message is an invoice for a [payment](https://core.telegram.org/bots/api#payments), information about the invoice. [More about payments »](https://core.telegram.org/bots/api#payments) */
    invoice?: Types.Invoice | undefined
    /** Message is a service message about a successful payment, information about the payment. [More about payments »](https://core.telegram.org/bots/api#payments) */
    successful_payment?: Types.SuccessfulPayment | undefined
    /** Message is a service message about a refunded payment, information about the payment. [More about payments »](https://core.telegram.org/bots/api#payments) */
    refunded_payment?: Types.RefundedPayment | undefined
    /** Service message: users were shared with the bot */
    users_shared?: Types.UsersShared | undefined
    /** Service message: a chat was shared with the bot */
    chat_shared?: Types.ChatShared | undefined
    /** Service message: a regular gift was sent or received */
    gift?: Types.GiftInfo | undefined
    /** Service message: a unique gift was sent or received */
    unique_gift?: Types.UniqueGiftInfo | undefined
    /** Service message: upgrade of a gift was purchased after the gift was sent */
    gift_upgrade_sent?: Types.GiftInfo | undefined
    /** The domain name of the website on which the user has logged in. [More about Telegram Login »](https://core.telegram.org/widgets/login) */
    connected_website?: string | undefined
    /** Service message: the user allowed the bot to write messages after adding it to the attachment or side menu, launching a Web App from a link, or accepting an explicit request from a Web App sent by the method [requestWriteAccess](https://core.telegram.org/bots/webapps#initializing-mini-apps), or the user was invited to the private chat with the bot by the owner of the bot */
    write_access_allowed?: Types.WriteAccessAllowed | undefined
    /** Telegram Passport data */
    passport_data?: Types.PassportData | undefined
    /** Service message: a user in the chat triggered another user's proximity alert while sharing Live Location */
    proximity_alert_triggered?: Types.ProximityAlertTriggered | undefined
    /** Service message: user boosted the chat */
    boost_added?: Types.ChatBoostAdded | undefined
    /** Service message: chat background set */
    chat_background_set?: Types.ChatBackground | undefined
    /** Service message: some tasks in a checklist were marked as done or not done */
    checklist_tasks_done?: Types.ChecklistTasksDone | undefined
    /** Service message: tasks were added to a checklist */
    checklist_tasks_added?: Types.ChecklistTasksAdded | undefined
    /** Service message: chat or bot added to a [Community](https://core.telegram.org/bots/api#community) */
    community_chat_added?: Types.CommunityChatAdded | undefined
    /** Service message: chat was joined by a user from a [Community](https://core.telegram.org/bots/api#community) */
    community_chat_joined?: Types.CommunityChatJoined | undefined
    /** Service message: chat or bot removed from a [Community](https://core.telegram.org/bots/api#community) */
    community_chat_removed?: Types.CommunityChatRemoved | undefined
    /** Service message: the price for paid messages in the corresponding direct messages chat of a channel has changed */
    direct_message_price_changed?: Types.DirectMessagePriceChanged | undefined
    /** Service message: forum topic created */
    forum_topic_created?: Types.ForumTopicCreated | undefined
    /** Service message: forum topic edited */
    forum_topic_edited?: Types.ForumTopicEdited | undefined
    /** Service message: forum topic closed */
    forum_topic_closed?: Types.ForumTopicClosed | undefined
    /** Service message: forum topic reopened */
    forum_topic_reopened?: Types.ForumTopicReopened | undefined
    /** Service message: the 'General' forum topic hidden */
    general_forum_topic_hidden?: Types.GeneralForumTopicHidden | undefined
    /** Service message: the 'General' forum topic unhidden */
    general_forum_topic_unhidden?: Types.GeneralForumTopicUnhidden | undefined
    /** Service message: a scheduled giveaway was created */
    giveaway_created?: Types.GiveawayCreated | undefined
    /** The message is a scheduled giveaway message */
    giveaway?: Types.Giveaway | undefined
    /** A giveaway with public winners was completed */
    giveaway_winners?: Types.GiveawayWinners | undefined
    /** Service message: a giveaway without public winners was completed */
    giveaway_completed?: Types.GiveawayCompleted | undefined
    /** Service message: user created a bot that will be managed by the current bot */
    managed_bot_created?: Types.ManagedBotCreated | undefined
    /** Service message: the price for paid messages has changed in the chat */
    paid_message_price_changed?: Types.PaidMessagePriceChanged | undefined
    /** Service message: the sender of the message used a link of the other user, which allows sending messages to the user without paying Telegram Stars */
    paid_messages_waived?: Types.PaidMessagesWaived | undefined
    /** Service message: answer option was added to a poll */
    poll_option_added?: Types.PollOptionAdded | undefined
    /** Service message: answer option was deleted from a poll */
    poll_option_deleted?: Types.PollOptionDeleted | undefined
    /** Service message: a suggested post was approved */
    suggested_post_approved?: Types.SuggestedPostApproved | undefined
    /** Service message: approval of a suggested post has failed */
    suggested_post_approval_failed?: Types.SuggestedPostApprovalFailed | undefined
    /** Service message: a suggested post was declined */
    suggested_post_declined?: Types.SuggestedPostDeclined | undefined
    /** Service message: payment for a suggested post was received */
    suggested_post_paid?: Types.SuggestedPostPaid | undefined
    /** Service message: payment for a suggested post was refunded */
    suggested_post_refunded?: Types.SuggestedPostRefunded | undefined
    /** Service message: a transfer with a TON wallet */
    ton_wallet_transfer?: Types.TonWalletTransfer | undefined
    /** Service message: video chat scheduled */
    video_chat_scheduled?: Types.VideoChatScheduled | undefined
    /** Service message: video chat started */
    video_chat_started?: Types.VideoChatStarted | undefined
    /** Service message: video chat ended */
    video_chat_ended?: Types.VideoChatEnded | undefined
    /** Service message: new participants invited to a video chat */
    video_chat_participants_invited?: Types.VideoChatParticipantsInvited | undefined
    /** Service message: data sent by a Web App */
    web_app_data?: Types.WebAppData | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message. `login_url` buttons are represented as ordinary `url` buttons. */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }

  /** This object represents a unique message identifier. */
  export interface MessageId {
    /** Unique message identifier. In specific instances (e.g., a message containing a video sent to a big chat), the server might automatically schedule a message instead of sending it immediately. In such cases, this field will be 0 and the relevant message will be unusable until it is actually sent. */
    message_id: number
  }

  /** This object describes a message that was deleted or is otherwise inaccessible to the bot. */
  export interface InaccessibleMessage {
    /** Chat the message belonged to */
    chat: Types.Chat
    /** Unique message identifier inside the chat */
    message_id: number
    /** Always 0. The field can be used to differentiate regular and inaccessible messages. */
    date: 0
  }

  /**
   * This object describes a message that can be inaccessible to the bot. It can be one of
   *
   * -   [Message](https://core.telegram.org/bots/api#message)
   * -   [InaccessibleMessage](https://core.telegram.org/bots/api#inaccessiblemessage)
   */
  export type MaybeInaccessibleMessage = Types.Message | Types.InaccessibleMessage

  /** This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc. */
  export interface MessageEntity {
    /** Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\_number” (`+1-212-555-0123`), “bank\_card\_number” (bank card number), “ton\_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable\_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text\_link” (for clickable text URLs), “text\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions)), “custom\_emoji” (for inline custom emoji stickers), or “date\_time” (for formatted date and time). */
    type: 'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bank_card_number' | 'ton_address' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'spoiler' | 'blockquote' | 'expandable_blockquote' | 'code' | 'pre' | 'text_link' | 'text_mention' | 'custom_emoji' | 'date_time'
    /** Offset in [UTF-16 code units](https://core.telegram.org/api/entities#entity-length) to the start of the entity */
    offset: number
    /** Length of the entity in [UTF-16 code units](https://core.telegram.org/api/entities#entity-length) */
    length: number
    /** For “text\_link” only, URL that will be opened after the user taps on the text */
    url?: string | undefined
    /** For “text\_mention” only, the mentioned user */
    user?: Types.User | undefined
    /** For “pre” only, the programming language of the entity text */
    language?: string | undefined
    /** For “custom\_emoji” only, unique identifier of the custom emoji. Use [getCustomEmojiStickers](https://core.telegram.org/bots/api#getcustomemojistickers) to get full information about the sticker. */
    custom_emoji_id?: string | undefined
    /** For “date\_time” only, the Unix time associated with the entity */
    unix_time?: number | undefined
    /** For “date\_time” only, the string that defines the formatting of the date and time. See [date-time entity formatting](https://core.telegram.org/bots/api#date-time-entity-formatting) for more details. */
    date_time_format?: string | undefined
  }

  /** This object contains information about the quoted part of a message that is replied to by the given message. */
  export interface TextQuote {
    /** Text of the quoted part of a message that is replied to by the given message; may be empty if the quote was chosen from a rich message */
    text: string
    /** Special entities that appear in the quote. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom\_emoji_, and _date\_time_ entities are kept in quotes. */
    entities?: Array<Types.MessageEntity> | undefined
    /** Rich text of the quote if it was chosen from a [rich message](https://core.telegram.org/bots/api#richmessage). May contain only plain text, [RichTextBold](https://core.telegram.org/bots/api#richtextbold), [RichTextItalic](https://core.telegram.org/bots/api#richtextitalic), [RichTextUnderline](https://core.telegram.org/bots/api#richtextunderline), [RichTextStrikethrough](https://core.telegram.org/bots/api#richtextstrikethrough), [RichTextSpoiler](https://core.telegram.org/bots/api#richtextspoiler), [RichTextSubscript](https://core.telegram.org/bots/api#richtextsubscript), [RichTextSuperscript](https://core.telegram.org/bots/api#richtextsuperscript), [RichTextDateTime](https://core.telegram.org/bots/api#richtextdatetime), [RichTextCustomEmoji](https://core.telegram.org/bots/api#richtextcustomemoji), [RichTextMathematicalExpression](https://core.telegram.org/bots/api#richtextmathematicalexpression), and arrays of them. */
    rich_texts?: Array<Types.RichText> | undefined
    /** Approximate quote position in the original message in UTF-16 code units as specified by the sender. For quotes from rich messages, it is the position in the text formed by joining plain texts of all quotable texts of the message, separated by line feeds. */
    position: number
    /** _True_, if the quote was chosen manually by the message sender. Otherwise, the quote was added automatically by the server. */
    is_manual?: true | undefined
  }

  /** This object contains information about a message that is being replied to, which may come from another chat or forum topic. */
  export interface ExternalReplyInfo {
    /** Origin of the message replied to by the given message */
    origin: Types.MessageOrigin
    /** Chat the original message belongs to. Available only if the chat is a supergroup or a channel. */
    chat?: Types.Chat | undefined
    /** Unique message identifier inside the original chat. Available only if the original chat is a supergroup or a channel. */
    message_id?: number | undefined
    /** Options used for link preview generation for the original message, if it is a text message */
    link_preview_options?: Types.LinkPreviewOptions | undefined
    /** Message is an animation, information about the animation */
    animation?: Types.Animation | undefined
    /** Message is an audio file, information about the file */
    audio?: Types.Audio | undefined
    /** Message is a general file, information about the file */
    document?: Types.Document | undefined
    /** Message is a live photo, information about the live photo */
    live_photo?: Types.LivePhoto | undefined
    /** Message contains paid media; information about the paid media */
    paid_media?: Types.PaidMediaInfo | undefined
    /** Message is a photo, available sizes of the photo */
    photo?: Array<Types.PhotoSize> | undefined
    /** Message is a sticker, information about the sticker */
    sticker?: Types.Sticker | undefined
    /** Message is a forwarded story */
    story?: Types.Story | undefined
    /** Message is a video, information about the video */
    video?: Types.Video | undefined
    /** Message is a [video note](https://telegram.org/blog/video-messages-and-telescope), information about the video message */
    video_note?: Types.VideoNote | undefined
    /** Message is a voice message, information about the file */
    voice?: Types.Voice | undefined
    /** Message is an HTML widget, information about the widget */
    widget?: Types.Widget | undefined
    /** _True_, if the message media is covered by a spoiler animation */
    has_media_spoiler?: true | undefined
    /** Message is a checklist */
    checklist?: Types.Checklist | undefined
    /** Message is a shared contact, information about the contact */
    contact?: Types.Contact | undefined
    /** Message is a dice with random value */
    dice?: Types.Dice | undefined
    /** Message is a game, information about the game. [More about games »](https://core.telegram.org/bots/api#games) */
    game?: Types.Game | undefined
    /** Message is a scheduled giveaway, information about the giveaway */
    giveaway?: Types.Giveaway | undefined
    /** A giveaway with public winners was completed */
    giveaway_winners?: Types.GiveawayWinners | undefined
    /** Message is an invoice for a [payment](https://core.telegram.org/bots/api#payments), information about the invoice. [More about payments »](https://core.telegram.org/bots/api#payments) */
    invoice?: Types.Invoice | undefined
    /** Message is a shared location, information about the location */
    location?: Types.Location | undefined
    /** Message is a native poll, information about the poll */
    poll?: Types.Poll | undefined
    /** Message is a venue, information about the venue */
    venue?: Types.Venue | undefined
  }

  /** Describes reply parameters for the message that is being sent. */
  export interface ReplyParameters {
    /** Identifier of the message that will be replied to in the current chat, or in the chat _chat\_id_ if it is specified. Required if _ephemeral\_message\_id_ isn't specified. */
    message_id?: number | undefined
    /** If the message to be replied to is from a different chat, unique identifier for the chat or username of the bot, supergroup, or channel in the format `@username`. Not supported for messages sent on behalf of a business account, messages from channel direct messages chats and ephemeral messages. */
    chat_id?: number | string | undefined
    /** Identifier of the incoming ephemeral message that will be replied to in the current chat. A reply to an ephemeral message must itself be an ephemeral message. An ephemeral message may only be replied to within 15 seconds of being sent. Required if _message\_id_ isn't specified. */
    ephemeral_message_id?: number | undefined
    /** Pass _True_ if the message should be sent even if the specified message to be replied to is not found. Always _False_ for replies in another chat or forum topic, and sent ephemeral messages. Always _True_ for messages sent on behalf of a business account. */
    allow_sending_without_reply?: boolean | undefined
    /** Quoted part of the message to be replied to; 0-1024 characters after entities parsing. The quote must be an exact substring of the message to be replied to, including _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom\_emoji_, and _date\_time_ entities. The message will fail to send if the quote isn't found in the original message. Ignored for ephemeral messages. */
    quote?: string | undefined
    /** Mode for parsing entities in the quote. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    quote_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the quote. It can be specified instead of _quote\_parse\_mode_. */
    quote_entities?: Array<Types.MessageEntity> | undefined
    /** An array of quoted parts of the [rich message](https://core.telegram.org/bots/api#richmessage) to be replied to. Must contain one element for each quoted text of the message in the order of their appearance. Each of the following is a separate quoted text: the text of a paragraph, a heading, a preformatted block, a footer, or a mathematical expression; the text and the credit of a block quotation or a pull quotation; the summary of a details block; the caption and each cell of a table; the text and the credit of a caption of a media block, a collage, a slideshow, or a map. Texts of blocks nested in lists, block quotations, details, collages, and slideshows are separate quoted texts too. The first and the last elements can contain only a part of the corresponding text; all other elements must contain the whole text. Formatting of the quoted parts must be kept, and rich texts must be nested in the same way as in the message received from the server. Mathematical expressions must be quoted entirely. Buttons in [RichBlockButtons](https://core.telegram.org/bots/api#richblockbuttons), anchors and dividers can't be quoted. Up to 32 quoted texts with a total length of up to 1024 characters can be specified. Only plain text, [RichTextBold](https://core.telegram.org/bots/api#richtextbold), [RichTextItalic](https://core.telegram.org/bots/api#richtextitalic), [RichTextUnderline](https://core.telegram.org/bots/api#richtextunderline), [RichTextStrikethrough](https://core.telegram.org/bots/api#richtextstrikethrough), [RichTextSpoiler](https://core.telegram.org/bots/api#richtextspoiler), [RichTextSubscript](https://core.telegram.org/bots/api#richtextsubscript), [RichTextSuperscript](https://core.telegram.org/bots/api#richtextsuperscript), [RichTextDateTime](https://core.telegram.org/bots/api#richtextdatetime), [RichTextCustomEmoji](https://core.telegram.org/bots/api#richtextcustomemoji), [RichTextMathematicalExpression](https://core.telegram.org/bots/api#richtextmathematicalexpression), and arrays of them are kept in the quote; other rich text types are replaced with their text. If non-empty, then _quote_, _quote\_parse\_mode_ and _quote\_entities_ are ignored. */
    quote_rich_texts?: Array<Types.RichText> | undefined
    /** Position of the quote in the original message in UTF-16 code units. For quotes from rich messages, it is the position in the text formed by joining plain texts of all quotable texts of the message, separated by line feeds. */
    quote_position?: number | undefined
    /** Identifier of the specific checklist task to be replied to */
    checklist_task_id?: number | undefined
    /** Persistent identifier of the specific poll option to be replied to */
    poll_option_id?: string | undefined
  }

  /** Describes the parameters of an ephemeral message to be sent. */
  export interface EphemeralMessageParameters {
    /** Identifier of the user who will receive the message; required unless the message is sent as an ephemeral reply to a callback query. If omitted, then the parameter _chat\_id_ of the method is ignored. If specified together with _callback\_query\_id_, then it must be the identifier of the user who pressed the button. Must be omitted for messages sent in chats where the bot isn't a member, unless the message is a reply to an ephemeral message. It is not guaranteed that the user will receive the message, especially if they are offline. See [here](https://core.telegram.org/bots/api#ephemeral-messages-and-commands) for more details. */
    receiver_user_id?: number | undefined
    /** Identifier of the callback query which triggered the message, if any. If specified and _receiver\_user\_id_ is omitted, then the message is sent as an ephemeral reply to the callback query and will be shown only to the user who pressed the button. Ephemeral replies can't be sent to callback queries from messages in channel direct messages chats. The bot must still answer the callback query using [answerCallbackQuery](https://core.telegram.org/bots/api#answercallbackquery). */
    callback_query_id?: string | undefined
    /** Pass _True_ if the ephemeral message must be shown in place of the original message. Must be _False_ for callback queries from ephemeral messages, which must be edited using regular _editEphemeralMessage…_ methods. */
    replace_callback_query_message?: boolean | undefined
  }

  /**
   * This object describes the origin of a message. It can be one of
   *
   * -   [MessageOriginUser](https://core.telegram.org/bots/api#messageoriginuser)
   * -   [MessageOriginHiddenUser](https://core.telegram.org/bots/api#messageoriginhiddenuser)
   * -   [MessageOriginChat](https://core.telegram.org/bots/api#messageoriginchat)
   * -   [MessageOriginChannel](https://core.telegram.org/bots/api#messageoriginchannel)
   */
  export type MessageOrigin = Types.MessageOriginUser | Types.MessageOriginHiddenUser | Types.MessageOriginChat | Types.MessageOriginChannel

  /** The message was originally sent by a known user. */
  export interface MessageOriginUser {
    /** Type of the message origin, always “user” */
    type: 'user'
    /** Date the message was sent originally in Unix time */
    date: number
    /** User that sent the message originally */
    sender_user: Types.User
  }

  /** The message was originally sent by an unknown user. */
  export interface MessageOriginHiddenUser {
    /** Type of the message origin, always “hidden\_user” */
    type: 'hidden_user'
    /** Date the message was sent originally in Unix time */
    date: number
    /** Name of the user that sent the message originally */
    sender_user_name: string
  }

  /** The message was originally sent on behalf of a chat to a group chat. */
  export interface MessageOriginChat {
    /** Type of the message origin, always “chat” */
    type: 'chat'
    /** Date the message was sent originally in Unix time */
    date: number
    /** Chat that sent the message originally */
    sender_chat: Types.Chat
    /** For messages originally sent by an anonymous chat administrator, original message author signature */
    author_signature?: string | undefined
  }

  /** The message was originally sent to a channel chat. */
  export interface MessageOriginChannel {
    /** Type of the message origin, always “channel” */
    type: 'channel'
    /** Date the message was sent originally in Unix time */
    date: number
    /** Channel chat to which the message was originally sent */
    chat: Types.Chat
    /** Unique message identifier inside the chat */
    message_id: number
    /** Signature of the original post author */
    author_signature?: string | undefined
  }

  /** This object represents one size of a photo or a [file](https://core.telegram.org/bots/api#document) / [sticker](https://core.telegram.org/bots/api#sticker) thumbnail. */
  export interface PhotoSize {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Photo width */
    width: number
    /** Photo height */
    height: number
    /** File size in bytes */
    file_size?: number | undefined
  }

  /** This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound). */
  export interface Animation {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Video width as defined by the sender */
    width: number
    /** Video height as defined by the sender */
    height: number
    /** Duration of the video in seconds as defined by the sender */
    duration: number
    /** Animation thumbnail as defined by the sender */
    thumbnail?: Types.PhotoSize | undefined
    /** Original animation filename as defined by the sender */
    file_name?: string | undefined
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object represents an audio file to be treated as music by the Telegram clients. */
  export interface Audio {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Duration of the audio in seconds as defined by the sender */
    duration: number
    /** Performer of the audio as defined by the sender or by audio tags */
    performer?: string | undefined
    /** Title of the audio as defined by the sender or by audio tags */
    title?: string | undefined
    /** Original filename as defined by the sender */
    file_name?: string | undefined
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
    /** Thumbnail of the album cover to which the music file belongs */
    thumbnail?: Types.PhotoSize | undefined
  }

  /** This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api#photosize), [voice messages](https://core.telegram.org/bots/api#voice) and [audio files](https://core.telegram.org/bots/api#audio)). */
  export interface Document {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Document thumbnail as defined by the sender */
    thumbnail?: Types.PhotoSize | undefined
    /** Original filename as defined by the sender */
    file_name?: string | undefined
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object represents a live photo. */
  export interface LivePhoto {
    /** Available sizes of the corresponding static photo */
    photo?: Array<Types.PhotoSize> | undefined
    /** Identifier for the video file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for the video file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Video width as defined by the sender */
    width: number
    /** Video height as defined by the sender */
    height: number
    /** Duration of the video in seconds as defined by the sender */
    duration: number
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object represents a story. */
  export interface Story {
    /** Chat that posted the story */
    chat: Types.Chat
    /** Unique identifier for the story in the chat */
    id: number
  }

  /** This object represents a video file of a specific quality. */
  export interface VideoQuality {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Video width */
    width: number
    /** Video height */
    height: number
    /** Codec that was used to encode the video, for example, “h264”, “h265”, or “av01” */
    codec: 'h264' | 'h265' | 'av01'
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object represents a video file. */
  export interface Video {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Video width as defined by the sender */
    width: number
    /** Video height as defined by the sender */
    height: number
    /** Duration of the video in seconds as defined by the sender */
    duration: number
    /** Video thumbnail */
    thumbnail?: Types.PhotoSize | undefined
    /** Available sizes of the cover of the video in the message */
    cover?: Array<Types.PhotoSize> | undefined
    /** Timestamp in seconds from which the video will play in the message */
    start_timestamp?: number | undefined
    /** List of available qualities of the video */
    qualities?: Array<Types.VideoQuality> | undefined
    /** Original filename as defined by the sender */
    file_name?: string | undefined
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope). */
  export interface VideoNote {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Video width and height (diameter of the video message) as defined by the sender */
    length: number
    /** Duration of the video in seconds as defined by the sender */
    duration: number
    /** Video thumbnail */
    thumbnail?: Types.PhotoSize | undefined
    /** File size in bytes */
    file_size?: number | undefined
  }

  /** This object represents a voice note. */
  export interface Voice {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Duration of the audio in seconds as defined by the sender */
    duration: number
    /** MIME type of the file as defined by the sender */
    mime_type?: string | undefined
    /** File size in bytes. */
    file_size?: number | undefined
  }

  /** This object describes an [HTML widget](https://core.telegram.org/bots/widgets). */
  export interface Widget {
    /** Unique identifier of the shared widget, which can be used to send the widget again using the method [sendSharedWidget](https://core.telegram.org/bots/api#sendsharedwidget); omitted if the widget isn't shared */
    id?: string | undefined
    /** Width of the widget in logical pixels; omitted if the widget must occupy the whole width of the message bubble */
    width?: number | undefined
    /** Height of the widget in logical pixels; omitted if the height of the widget isn't fixed */
    height?: number | undefined
    /** HTML code of the widget */
    html: string
    /** Public data of the widget, which is available wherever the widget is shown. All messages with a shared widget have the same public data. */
    public_data?: string | undefined
    /** Data of the widget, which is specific to the message */
    chat_data?: string | undefined
  }

  /** Describes the paid media added to a message. */
  export interface PaidMediaInfo {
    /** The number of Telegram Stars that must be paid to buy access to the media */
    star_count: number
    /** Information about the paid media */
    paid_media: Array<Types.PaidMedia>
  }

  /**
   * This object describes paid media. Currently, it can be one of
   *
   * -   [PaidMediaLivePhoto](https://core.telegram.org/bots/api#paidmedialivephoto)
   * -   [PaidMediaPhoto](https://core.telegram.org/bots/api#paidmediaphoto)
   * -   [PaidMediaPreview](https://core.telegram.org/bots/api#paidmediapreview)
   * -   [PaidMediaVideo](https://core.telegram.org/bots/api#paidmediavideo)
   */
  export type PaidMedia = Types.PaidMediaLivePhoto | Types.PaidMediaPhoto | Types.PaidMediaPreview | Types.PaidMediaVideo

  /** The paid media is a [live photo](https://core.telegram.org/bots/api#livephoto). */
  export interface PaidMediaLivePhoto {
    /** Type of the paid media, always “live\_photo” */
    type: 'live_photo'
    /** The photo */
    live_photo: Types.LivePhoto
  }

  /** The paid media is a photo. */
  export interface PaidMediaPhoto {
    /** Type of the paid media, always “photo” */
    type: 'photo'
    /** The photo */
    photo: Array<Types.PhotoSize>
  }

  /** The paid media isn't available before the payment. */
  export interface PaidMediaPreview {
    /** Type of the paid media, always “preview” */
    type: 'preview'
    /** Media width as defined by the sender */
    width?: number | undefined
    /** Media height as defined by the sender */
    height?: number | undefined
    /** Duration of the media in seconds as defined by the sender */
    duration?: number | undefined
  }

  /** The paid media is a video. */
  export interface PaidMediaVideo {
    /** Type of the paid media, always “video” */
    type: 'video'
    /** The video */
    video: Types.Video
  }

  /** This object represents a phone contact. */
  export interface Contact {
    /** Contact's phone number */
    phone_number: string
    /** Contact's first name */
    first_name: string
    /** Contact's last name */
    last_name?: string | undefined
    /** Contact's user identifier in Telegram. */
    user_id?: number | undefined
    /** Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard) */
    vcard?: string | undefined
  }

  /** This object represents an animated emoji that displays a random value. */
  export interface Dice {
    /** Emoji on which the dice throw animation is based */
    emoji: '🎲' | '🎯' | '🎳' | '🏀' | '⚽' | '🎰'
    /** Value of the dice, 1-6 for “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”, “![🎯](//telegram.org/img/emoji/40/F09F8EAF.png)” and “![🎳](//telegram.org/img/emoji/40/F09F8EB3.png)” base emoji, 1-5 for “![🏀](//telegram.org/img/emoji/40/F09F8F80.png)” and “![⚽](//telegram.org/img/emoji/40/E29ABD.png)” base emoji, 1-64 for “![🎰](//telegram.org/img/emoji/40/F09F8EB0.png)” base emoji */
    value: number
  }

  /** Represents an HTTP link. */
  export interface Link {
    /** URL of the link */
    url: string
  }

  /** At most **one** of the optional fields can be present in any given object. */
  export interface PollMedia {
    /** Media is an animation, information about the animation */
    animation?: Types.Animation | undefined
    /** Media is an audio file, information about the file; currently, can't be received in a poll option */
    audio?: Types.Audio | undefined
    /** Media is a general file, information about the file; currently, can't be received in a poll option */
    document?: Types.Document | undefined
    /** The HTTP link attached to the poll option */
    link?: Types.Link | undefined
    /** Media is a live photo, information about the live photo */
    live_photo?: Types.LivePhoto | undefined
    /** Media is a shared location, information about the location */
    location?: Types.Location | undefined
    /** Media is a photo, available sizes of the photo */
    photo?: Array<Types.PhotoSize> | undefined
    /** Media is a sticker, information about the sticker; currently, for poll options only */
    sticker?: Types.Sticker | undefined
    /** Media is a venue, information about the venue */
    venue?: Types.Venue | undefined
    /** Media is a video, information about the video */
    video?: Types.Video | undefined
  }

  /**
   * This object represents the content of a poll description or a quiz explanation to be sent. It should be one of
   *
   * -   [InputMediaAnimation](https://core.telegram.org/bots/api#inputmediaanimation)
   * -   [InputMediaAudio](https://core.telegram.org/bots/api#inputmediaaudio)
   * -   [InputMediaDocument](https://core.telegram.org/bots/api#inputmediadocument)
   * -   [InputMediaLivePhoto](https://core.telegram.org/bots/api#inputmedialivephoto)
   * -   [InputMediaLocation](https://core.telegram.org/bots/api#inputmedialocation)
   * -   [InputMediaPhoto](https://core.telegram.org/bots/api#inputmediaphoto)
   * -   [InputMediaVenue](https://core.telegram.org/bots/api#inputmediavenue)
   * -   [InputMediaVideo](https://core.telegram.org/bots/api#inputmediavideo)
   */
  export type InputPollMedia = Types.InputMediaAnimation | Types.InputMediaAudio | Types.InputMediaDocument | Types.InputMediaLivePhoto | Types.InputMediaLocation | Types.InputMediaPhoto | Types.InputMediaVenue | Types.InputMediaVideo
  /**
   * This object represents the content of a poll option to be sent. It should be one of
   *
   * -   [InputMediaAnimation](https://core.telegram.org/bots/api#inputmediaanimation)
   * -   [InputMediaLink](https://core.telegram.org/bots/api#inputmedialink)
   * -   [InputMediaLivePhoto](https://core.telegram.org/bots/api#inputmedialivephoto)
   * -   [InputMediaLocation](https://core.telegram.org/bots/api#inputmedialocation)
   * -   [InputMediaPhoto](https://core.telegram.org/bots/api#inputmediaphoto)
   * -   [InputMediaSticker](https://core.telegram.org/bots/api#inputmediasticker)
   * -   [InputMediaVenue](https://core.telegram.org/bots/api#inputmediavenue)
   * -   [InputMediaVideo](https://core.telegram.org/bots/api#inputmediavideo)
   */
  export type InputPollOptionMedia = Types.InputMediaAnimation | Types.InputMediaLink | Types.InputMediaLivePhoto | Types.InputMediaLocation | Types.InputMediaPhoto | Types.InputMediaSticker | Types.InputMediaVenue | Types.InputMediaVideo

  /** This object contains information about one answer option in a poll. */
  export interface PollOption {
    /** Unique identifier of the option, persistent on option addition and deletion */
    persistent_id: string
    /** Option text, 1-100 characters */
    text: string
    /** Special entities that appear in the option _text_. Currently, only custom emoji entities are allowed in poll option texts */
    text_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the poll option */
    media?: Types.PollMedia | undefined
    /** Number of users who voted for this option; may be 0 if unknown */
    voter_count: number
    /** User who added the option; omitted if the option wasn't added by a user after poll creation */
    added_by_user?: Types.User | undefined
    /** Chat that added the option; omitted if the option wasn't added by a chat after poll creation */
    added_by_chat?: Types.Chat | undefined
    /** Point in time (Unix timestamp) when the option was added; omitted if the option existed in the original poll */
    addition_date?: number | undefined
  }

  /** This object contains information about one answer option in a poll to be sent. */
  export interface InputPollOption {
    /** Option text, 1-100 characters */
    text: string
    /** Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Currently, only custom emoji entities are allowed. */
    text_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the poll option text. It can be specified instead of _text\_parse\_mode_. */
    text_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the poll option */
    media?: Types.InputPollOptionMedia | undefined
  }

  /** This object represents an answer of a user in a non-anonymous poll. */
  export interface PollAnswer {
    /** Unique poll identifier */
    poll_id: string
    /** The chat that changed the answer to the poll, if the voter is anonymous */
    voter_chat?: Types.Chat | undefined
    /** The user that changed the answer to the poll, if the voter isn't anonymous */
    user?: Types.User | undefined
    /** 0-based identifiers of chosen answer options. May be empty if the vote was retracted. */
    option_ids: Array<number>
    /** Persistent identifiers of the chosen answer options. May be empty if the vote was retracted. */
    option_persistent_ids: Array<string>
  }

  /** This object contains information about a poll. */
  export interface Poll {
    /** Unique poll identifier */
    id: string
    /** Poll question, 1-300 characters */
    question: string
    /** Special entities that appear in the _question_. Currently, only custom emoji entities are allowed in poll questions */
    question_entities?: Array<Types.MessageEntity> | undefined
    /** List of poll options */
    options: Array<Types.PollOption>
    /** Total number of users that voted in the poll */
    total_voter_count: number
    /** _True_, if the poll is closed */
    is_closed: boolean
    /** _True_, if the poll is anonymous */
    is_anonymous: boolean
    /** Poll type, currently can be “regular” or “quiz” */
    type: 'regular' | 'quiz'
    /** _True_, if the poll allows multiple answers */
    allows_multiple_answers: boolean
    /** _True_, if the poll allows changing the chosen answer options */
    allows_revoting: boolean
    /** _True_, if voting is limited to users who have been members of the chat where the poll was originally sent for more than 24 hours */
    members_only: boolean
    /** A list of two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes indicating the countries from which users can vote in the poll. The country code “FT” is used for users with anonymous numbers. If omitted, then users from any country can participate in the poll. */
    country_codes?: Array<string> | undefined
    /** Array of 0-based identifiers of the correct answer options. Available only for polls in quiz mode which are closed or were sent (not forwarded) by the bot or to the private chat with the bot. */
    correct_option_ids?: Array<number> | undefined
    /** Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters */
    explanation?: string | undefined
    /** Special entities like usernames, URLs, bot commands, etc. that appear in the _explanation_ */
    explanation_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the quiz explanation */
    explanation_media?: Types.PollMedia | undefined
    /** Amount of time in seconds the poll will be active after creation */
    open_period?: number | undefined
    /** Point in time (Unix timestamp) when the poll will be automatically closed */
    close_date?: number | undefined
    /** Description of the poll; for polls inside the [Message](https://core.telegram.org/bots/api#message) object only */
    description?: string | undefined
    /** Special entities like usernames, URLs, bot commands, etc. that appear in the description */
    description_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the poll description; for polls inside the [Message](https://core.telegram.org/bots/api#message) object only */
    media?: Types.PollMedia | undefined
  }

  /** Describes a task in a checklist. */
  export interface ChecklistTask {
    /** Unique identifier of the task */
    id: number
    /** Text of the task */
    text: string
    /** Special entities that appear in the task text */
    text_entities?: Array<Types.MessageEntity> | undefined
    /** User that completed the task; omitted if the task wasn't completed by a user */
    completed_by_user?: Types.User | undefined
    /** Chat that completed the task; omitted if the task wasn't completed by a chat */
    completed_by_chat?: Types.Chat | undefined
    /** Point in time (Unix timestamp) when the task was completed; 0 if the task wasn't completed */
    completion_date?: number | undefined
  }

  /** Describes a checklist. */
  export interface Checklist {
    /** Title of the checklist */
    title: string
    /** Special entities that appear in the checklist title */
    title_entities?: Array<Types.MessageEntity> | undefined
    /** List of tasks in the checklist */
    tasks: Array<Types.ChecklistTask>
    /** _True_, if users other than the creator of the list can add tasks to the list */
    others_can_add_tasks?: true | undefined
    /** _True_, if users other than the creator of the list can mark tasks as done or not done */
    others_can_mark_tasks_as_done?: true | undefined
  }

  /** Describes a task to add to a checklist. */
  export interface InputChecklistTask {
    /** Unique identifier of the task; must be positive and unique among all task identifiers currently present in the checklist */
    id: number
    /** Text of the task; 1-100 characters after entities parsing */
    text: string
    /** Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the text, which can be specified instead of parse\_mode. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom\_emoji_, and _date\_time_ entities are allowed. */
    text_entities?: Array<Types.MessageEntity> | undefined
  }

  /** Describes a checklist to create. */
  export interface InputChecklist {
    /** Title of the checklist; 1-255 characters after entities parsing */
    title: string
    /** Mode for parsing entities in the title. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the title, which can be specified instead of parse\_mode. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom\_emoji_, and _date\_time_ entities are allowed. */
    title_entities?: Array<Types.MessageEntity> | undefined
    /** List of 1-30 tasks in the checklist */
    tasks: Array<Types.InputChecklistTask>
    /** Pass _True_ if other users can add tasks to the checklist */
    others_can_add_tasks?: boolean | undefined
    /** Pass _True_ if other users can mark tasks as done or not done in the checklist */
    others_can_mark_tasks_as_done?: boolean | undefined
  }

  /** This object represents a point on the map. */
  export interface Location {
    /** Latitude as defined by the sender */
    latitude: number
    /** Longitude as defined by the sender */
    longitude: number
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
    /** Time relative to the message sending date, during which the location can be updated; in seconds. For active live locations only. */
    live_period?: number | undefined
    /** The direction in which the user is moving, in degrees; 1-360. For active live locations only. */
    heading?: number | undefined
    /** The maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only. */
    proximity_alert_radius?: number | undefined
  }

  /** This object represents a venue. */
  export interface Venue {
    /** Venue location. Can't be a live location. */
    location: Types.Location
    /** Name of the venue */
    title: string
    /** Address of the venue */
    address: string
    /** Foursquare identifier of the venue */
    foursquare_id?: string | undefined
    /** Foursquare type of the venue. (For example, “arts\_entertainment/default”, “arts\_entertainment/aquarium” or “food/icecream”.) */
    foursquare_type?: string | undefined
    /** Google Places identifier of the venue */
    google_place_id?: string | undefined
    /** Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).) */
    google_place_type?: string | undefined
  }

  /** Describes data sent from a [Web App](https://core.telegram.org/bots/webapps) to the bot. */
  export interface WebAppData {
    /** The data. Be aware that a bad client can send arbitrary data in this field. */
    data: string
    /** Text of the _web\_app_ keyboard button from which the Web App was opened. Be aware that a bad client can send arbitrary data in this field. */
    button_text: string
  }

  /** This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user. */
  export interface ProximityAlertTriggered {
    /** User that triggered the alert */
    traveler: Types.User
    /** User that set the alert */
    watcher: Types.User
    /** The distance between the users */
    distance: number
  }

  /** This object represents a service message about a change in auto-delete timer settings. */
  export interface MessageAutoDeleteTimerChanged {
    /** New auto-delete time for messages in the chat; in seconds */
    message_auto_delete_time: number
  }

  /** This object contains information about the bot that was created to be managed by the current bot. */
  export interface ManagedBotCreated {
    /** Information about the bot. The bot's token can be fetched using the method [getManagedBotToken](https://core.telegram.org/bots/api#getmanagedbottoken). */
    bot: Types.User
  }

  /** This object contains information about the creation, token update, or owner update of a bot that is managed by the current bot. */
  export interface ManagedBotUpdated {
    /** User that created the bot */
    user: Types.User
    /** Information about the bot. The token of the bot can be fetched using the method [getManagedBotToken](https://core.telegram.org/bots/api#getmanagedbottoken). */
    bot: Types.User
  }

  /** This object contains information about changes to a user payment subscription toward the current bot. */
  export interface BotSubscriptionUpdated {
    /** User who subscribed for payments toward the bot */
    user: Types.User
    /** Bot-specified invoice payload */
    invoice_payload: string
    /** The new state of the subscription. Currently, it can be one of “canceled” if the user canceled the subscription, “active” if the user re-enabled a previously canceled subscription, or “failed” if payment for the subscription failed. */
    state: 'canceled' | 'active' | 'failed'
  }

  /** This object describes an update about a user stopping message generation. */
  export interface MessageGenerationStopped {
    /** Chat in which the message is generated */
    chat: Types.Chat
    /** Unique identifier of the message thread in which the message is generated */
    message_thread_id?: number | undefined
    /** Unique identifier of the message draft which was stopped */
    draft_id: number
  }

  /** Describes a service message about an option added to a poll. */
  export interface PollOptionAdded {
    /** Message containing the poll to which the option was added, if known. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    poll_message?: Types.MaybeInaccessibleMessage | undefined
    /** Unique identifier of the added option */
    option_persistent_id: string
    /** Option text */
    option_text: string
    /** Special entities that appear in the _option\_text_ */
    option_text_entities?: Array<Types.MessageEntity> | undefined
  }

  /** Describes a service message about an option deleted from a poll. */
  export interface PollOptionDeleted {
    /** Message containing the poll from which the option was deleted, if known. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    poll_message?: Types.MaybeInaccessibleMessage | undefined
    /** Unique identifier of the deleted option */
    option_persistent_id: string
    /** Option text */
    option_text: string
    /** Special entities that appear in the _option\_text_ */
    option_text_entities?: Array<Types.MessageEntity> | undefined
  }

  /** This object represents a service message about a user boosting a chat. */
  export interface ChatBoostAdded {
    /** Number of boosts added by the user */
    boost_count: number
  }

  /**
   * This object describes the way a background is filled based on the selected colors. Currently, it can be one of
   *
   * -   [BackgroundFillSolid](https://core.telegram.org/bots/api#backgroundfillsolid)
   * -   [BackgroundFillGradient](https://core.telegram.org/bots/api#backgroundfillgradient)
   * -   [BackgroundFillFreeformGradient](https://core.telegram.org/bots/api#backgroundfillfreeformgradient)
   */
  export type BackgroundFill = Types.BackgroundFillSolid | Types.BackgroundFillGradient | Types.BackgroundFillFreeformGradient

  /** The background is filled using the selected color. */
  export interface BackgroundFillSolid {
    /** Type of the background fill, always “solid” */
    type: 'solid'
    /** The color of the background fill in the RGB24 format */
    color: number
  }

  /** The background is a gradient fill. */
  export interface BackgroundFillGradient {
    /** Type of the background fill, always “gradient” */
    type: 'gradient'
    /** Top color of the gradient in the RGB24 format */
    top_color: number
    /** Bottom color of the gradient in the RGB24 format */
    bottom_color: number
    /** Clockwise rotation angle of the background fill in degrees; 0-359 */
    rotation_angle: number
  }

  /** The background is a freeform gradient that rotates after every message in the chat. */
  export interface BackgroundFillFreeformGradient {
    /** Type of the background fill, always “freeform\_gradient” */
    type: 'freeform_gradient'
    /** A list of the 3 or 4 base colors that are used to generate the freeform gradient in the RGB24 format */
    colors: Array<number>
  }

  /**
   * This object describes the type of a background. Currently, it can be one of
   *
   * -   [BackgroundTypeFill](https://core.telegram.org/bots/api#backgroundtypefill)
   * -   [BackgroundTypeWallpaper](https://core.telegram.org/bots/api#backgroundtypewallpaper)
   * -   [BackgroundTypePattern](https://core.telegram.org/bots/api#backgroundtypepattern)
   * -   [BackgroundTypeChatTheme](https://core.telegram.org/bots/api#backgroundtypechattheme)
   */
  export type BackgroundType = Types.BackgroundTypeFill | Types.BackgroundTypeWallpaper | Types.BackgroundTypePattern | Types.BackgroundTypeChatTheme

  /** The background is automatically filled based on the selected colors. */
  export interface BackgroundTypeFill {
    /** Type of the background, always “fill” */
    type: 'fill'
    /** The background fill */
    fill: Types.BackgroundFill
    /** Dimming of the background in dark themes, as a percentage; 0-100 */
    dark_theme_dimming: number
  }

  /** The background is a wallpaper in the JPEG format. */
  export interface BackgroundTypeWallpaper {
    /** Type of the background, always “wallpaper” */
    type: 'wallpaper'
    /** Document with the wallpaper */
    document: Types.Document
    /** Dimming of the background in dark themes, as a percentage; 0-100 */
    dark_theme_dimming: number
    /** _True_, if the wallpaper is downscaled to fit in a 450x450 square and then box-blurred with radius 12 */
    is_blurred?: true | undefined
    /** _True_, if the background moves slightly when the device is tilted */
    is_moving?: true | undefined
  }

  /** The background is a .PNG or .TGV (gzipped subset of SVG with MIME type “application/x-tgwallpattern”) pattern to be combined with the background fill chosen by the user. */
  export interface BackgroundTypePattern {
    /** Type of the background, always “pattern” */
    type: 'pattern'
    /** Document with the pattern */
    document: Types.Document
    /** The background fill that is combined with the pattern */
    fill: Types.BackgroundFill
    /** Intensity of the pattern when it is shown above the filled background; 0-100 */
    intensity: number
    /** _True_, if the background fill must be applied only to the pattern itself. All other pixels are black in this case. For dark themes only. */
    is_inverted?: true | undefined
    /** _True_, if the background moves slightly when the device is tilted */
    is_moving?: true | undefined
  }

  /** The background is taken directly from a built-in chat theme. */
  export interface BackgroundTypeChatTheme {
    /** Type of the background, always “chat\_theme” */
    type: 'chat_theme'
    /** Name of the chat theme, which is usually an emoji */
    theme_name: string
  }

  /** This object represents a chat background. */
  export interface ChatBackground {
    /** Type of the background */
    type: Types.BackgroundType
  }

  /** Describes a service message about checklist tasks marked as done or not done. */
  export interface ChecklistTasksDone {
    /** Message containing the checklist whose tasks were marked as done or not done. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    checklist_message?: Types.Message | undefined
    /** Identifiers of the tasks that were marked as done */
    marked_as_done_task_ids?: Array<number> | undefined
    /** Identifiers of the tasks that were marked as not done */
    marked_as_not_done_task_ids?: Array<number> | undefined
  }

  /** Describes a service message about tasks added to a checklist. */
  export interface ChecklistTasksAdded {
    /** Message containing the checklist to which the tasks were added. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    checklist_message?: Types.Message | undefined
    /** List of tasks added to the checklist */
    tasks: Array<Types.ChecklistTask>
  }

  /** Describes a service message about a chat or a bot being added to a community. */
  export interface CommunityChatAdded {
    /** The new community to which the chat or the bot belongs */
    community: Types.Community
  }

  /** Describes a service message about a chat being joined by a user from a community. */
  export interface CommunityChatJoined {
    /** The community from which the chat was joined */
    community: Types.Community
  }

  /** Describes a service message about a chat or a bot being removed from a community. Currently holds no information. */
  export interface CommunityChatRemoved {
  }

  /** This object represents a service message about a new forum topic created in the chat. */
  export interface ForumTopicCreated {
    /** Name of the topic */
    name: string
    /** Color of the topic icon in RGB format */
    icon_color: number
    /** Unique identifier of the custom emoji shown as the topic icon */
    icon_custom_emoji_id?: string | undefined
    /** _True_, if the name of the topic wasn't specified explicitly by its creator and likely needs to be changed by the bot */
    is_name_implicit?: true | undefined
  }

  /** This object represents a service message about a forum topic closed in the chat. Currently holds no information. */
  export interface ForumTopicClosed {
  }

  /** This object represents a service message about an edited forum topic. */
  export interface ForumTopicEdited {
    /** New name of the topic, if it was edited */
    name?: string | undefined
    /** New identifier of the custom emoji shown as the topic icon, if it was edited; an empty string if the icon was removed */
    icon_custom_emoji_id?: string | undefined
  }

  /** This object represents a service message about a forum topic reopened in the chat. Currently holds no information. */
  export interface ForumTopicReopened {
  }

  /** This object represents a service message about the General forum topic hidden in the chat. Currently holds no information. */
  export interface GeneralForumTopicHidden {
  }

  /** This object represents a service message about the General forum topic unhidden in the chat. Currently holds no information. */
  export interface GeneralForumTopicUnhidden {
  }

  /** This object contains information about a user that was shared with the bot using a [KeyboardButtonRequestUsers](https://core.telegram.org/bots/api#keyboardbuttonrequestusers) button. */
  export interface SharedUser {
    /** Identifier of the shared user.  The bot may not have access to the user and could be unable to use this identifier, unless the user is already known to the bot by some other means. */
    user_id: number
    /** First name of the user, if the name was requested by the bot */
    first_name?: string | undefined
    /** Last name of the user, if the name was requested by the bot */
    last_name?: string | undefined
    /** Username of the user, if the username was requested by the bot */
    username?: string | undefined
    /** Available sizes of the chat photo, if the photo was requested by the bot */
    photo?: Array<Types.PhotoSize> | undefined
  }

  /** This object contains information about the users whose identifiers were shared with the bot using a [KeyboardButtonRequestUsers](https://core.telegram.org/bots/api#keyboardbuttonrequestusers) button. */
  export interface UsersShared {
    /** Identifier of the request */
    request_id: number
    /** Information about users shared with the bot */
    users: Array<Types.SharedUser>
  }

  /** This object contains information about a chat that was shared with the bot using a [KeyboardButtonRequestChat](https://core.telegram.org/bots/api#keyboardbuttonrequestchat) button. */
  export interface ChatShared {
    /** Identifier of the request */
    request_id: number
    /** Identifier of the shared chat.  The bot may not have access to the chat and could be unable to use this identifier, unless the chat is already known to the bot by some other means. */
    chat_id: number
    /** Title of the chat, if the title was requested by the bot */
    title?: string | undefined
    /** Username of the chat, if the username was requested by the bot and available */
    username?: string | undefined
    /** Available sizes of the chat photo, if the photo was requested by the bot */
    photo?: Array<Types.PhotoSize> | undefined
  }

  /** This object represents a service message about a user allowing a bot to write messages after adding it to the attachment menu, launching a Web App from a link, or accepting an explicit request from a Web App sent by the method [requestWriteAccess](https://core.telegram.org/bots/webapps#initializing-mini-apps), or about a user being invited to the private chat with the bot by the owner of the bot. */
  export interface WriteAccessAllowed {
    /** _True_, if the access was granted after the user accepted an explicit request from a Web App sent by the method [requestWriteAccess](https://core.telegram.org/bots/webapps#initializing-mini-apps) */
    from_request?: boolean | undefined
    /** Name of the Web App, if the access was granted when the Web App was launched from a link */
    web_app_name?: string | undefined
    /** _True_, if the access was granted when the bot was added to the attachment or side menu */
    from_attachment_menu?: boolean | undefined
    /** The owner of the bot, if the access was granted when the owner invited the user to the private chat with the bot. Bot owners can invite up to 10 users at once by pressing the link `https://t.me/botinvite/<bot_username>`. */
    inviter?: Types.User | undefined
  }

  /** This object represents a service message about a video chat scheduled in the chat. */
  export interface VideoChatScheduled {
    /** Point in time (Unix timestamp) when the video chat is supposed to be started by a chat administrator */
    start_date: number
  }

  /** This object represents a service message about a video chat started in the chat. Currently holds no information. */
  export interface VideoChatStarted {
  }

  /** This object represents a service message about a video chat ended in the chat. */
  export interface VideoChatEnded {
    /** Video chat duration in seconds */
    duration: number
  }

  /** This object represents a service message about new members invited to a video chat. */
  export interface VideoChatParticipantsInvited {
    /** New members that were invited to the video chat */
    users: Array<Types.User>
  }

  /** Describes a service message about a change in the price of paid messages within a chat. */
  export interface PaidMessagePriceChanged {
    /** The new number of Telegram Stars that must be paid by non-administrator users of the supergroup chat for each sent message */
    paid_message_star_count: number
  }

  /** Describes a service message about a change in the price of direct messages sent to a channel chat. */
  export interface DirectMessagePriceChanged {
    /** _True_, if direct messages are enabled for the channel chat; _False_ otherwise */
    are_direct_messages_enabled: boolean
    /** The new number of Telegram Stars that must be paid by users for each direct message sent to the channel. Does not apply to users who have been exempted by administrators. Defaults to 0. */
    direct_message_star_count?: number | undefined
  }

  /** Describes a service message about the approval of a suggested post. */
  export interface SuggestedPostApproved {
    /** Message containing the suggested post. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    suggested_post_message?: Types.Message | undefined
    /** Amount paid for the post */
    price?: Types.SuggestedPostPrice | undefined
    /** Date when the post will be published */
    send_date: number
  }

  /** Describes a service message about the failed approval of a suggested post. Currently, only caused by insufficient user funds at the time of approval. */
  export interface SuggestedPostApprovalFailed {
    /** Message containing the suggested post whose approval has failed. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    suggested_post_message?: Types.Message | undefined
    /** Expected price of the post */
    price: Types.SuggestedPostPrice
  }

  /** Describes a service message about the rejection of a suggested post. */
  export interface SuggestedPostDeclined {
    /** Message containing the suggested post. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    suggested_post_message?: Types.Message | undefined
    /** Comment with which the post was declined */
    comment?: string | undefined
  }

  /** Describes a service message about a successful payment for a suggested post. */
  export interface SuggestedPostPaid {
    /** Message containing the suggested post. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    suggested_post_message?: Types.Message | undefined
    /** Currency in which the payment was made. Currently, one of “XTR” for Telegram Stars or “TON” for TON grams. */
    currency: 'XTR' | 'TON'
    /** The amount of the currency that was received by the channel in nanograms; for payments in TON grams only */
    amount?: number | undefined
    /** The amount of Telegram Stars that was received by the channel; for payments in Telegram Stars only */
    star_amount?: Types.StarAmount | undefined
  }

  /** Describes a service message about a payment refund for a suggested post. */
  export interface SuggestedPostRefunded {
    /** Message containing the suggested post. Note that the [Message](https://core.telegram.org/bots/api#message) object in this field will not contain the _reply\_to\_message_ field even if it itself is a reply. */
    suggested_post_message?: Types.Message | undefined
    /** Reason for the refund. Currently, one of “post\_deleted” if the post was deleted within 24 hours of being posted or removed from scheduled messages without being posted, or “payment\_refunded” if the payer refunded their payment. */
    reason: 'post_deleted' | 'payment_refunded'
  }

  /** Describes a service message about the sender of the message using a link of the other user, which allows sending messages to the user without paying Telegram Stars. Currently holds no information. */
  export interface PaidMessagesWaived {
  }

  /** Describes a service message about a transfer with a TON wallet. */
  export interface TonWalletTransfer {
    /** Unique identifier of the transaction; may be empty if the transfer hasn't been sent yet */
    transaction_id: string
    /** Address of the transfer peer in the TON blockchain */
    peer_address: string
    /** The amount of transferred cryptocurrency, in the _smallest units_ of the cryptocurrency, as a decimal number; negative for outgoing transfers */
    amount: string
    /** Comment added to the transfer; omitted if the comment is encrypted */
    comment?: string | undefined
  }

  /** This object represents a service message about the creation of a scheduled giveaway. */
  export interface GiveawayCreated {
    /** The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only */
    prize_star_count?: number | undefined
  }

  /** This object represents a message about a scheduled giveaway. */
  export interface Giveaway {
    /** The list of chats which the user must join to participate in the giveaway */
    chats: Array<Types.Chat>
    /** Point in time (Unix timestamp) when winners of the giveaway will be selected */
    winners_selection_date: number
    /** The number of users who are supposed to be selected as winners of the giveaway */
    winner_count: number
    /** _True_, if only users who join the chats after the giveaway started should be eligible to win */
    only_new_members?: true | undefined
    /** _True_, if the list of giveaway winners will be visible to everyone */
    has_public_winners?: true | undefined
    /** Description of an additional giveaway prize */
    prize_description?: string | undefined
    /** A list of two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes indicating the countries from which eligible users for the giveaway must come. If empty, then all users can participate in the giveaway. Users with a phone number that was bought on Fragment can always participate in giveaways. */
    country_codes?: Array<string> | undefined
    /** The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only */
    prize_star_count?: number | undefined
    /** The number of months the Telegram Premium subscription won from the giveaway will be active for; for Telegram Premium giveaways only */
    premium_subscription_month_count?: number | undefined
  }

  /** This object represents a message about the completion of a giveaway with public winners. */
  export interface GiveawayWinners {
    /** The chat that created the giveaway */
    chat: Types.Chat
    /** Identifier of the message with the giveaway in the chat */
    giveaway_message_id: number
    /** Point in time (Unix timestamp) when winners of the giveaway were selected */
    winners_selection_date: number
    /** Total number of winners in the giveaway */
    winner_count: number
    /** List of up to 100 winners of the giveaway */
    winners: Array<Types.User>
    /** The number of other chats the user had to join in order to be eligible for the giveaway */
    additional_chat_count?: number | undefined
    /** The number of Telegram Stars that were split between giveaway winners; for Telegram Star giveaways only */
    prize_star_count?: number | undefined
    /** The number of months the Telegram Premium subscription won from the giveaway will be active for; for Telegram Premium giveaways only */
    premium_subscription_month_count?: number | undefined
    /** Number of undistributed prizes */
    unclaimed_prize_count?: number | undefined
    /** _True_, if only users who had joined the chats after the giveaway started were eligible to win */
    only_new_members?: true | undefined
    /** _True_, if the giveaway was canceled because the payment for it was refunded */
    was_refunded?: true | undefined
    /** Description of an additional giveaway prize */
    prize_description?: string | undefined
  }

  /** This object represents a service message about the completion of a giveaway without public winners. */
  export interface GiveawayCompleted {
    /** Number of winners in the giveaway */
    winner_count: number
    /** Number of undistributed prizes */
    unclaimed_prize_count?: number | undefined
    /** Message with the giveaway that was completed, if it wasn't deleted */
    giveaway_message?: Types.Message | undefined
    /** _True_, if the giveaway is a Telegram Star giveaway. Otherwise, currently, the giveaway is a Telegram Premium giveaway. */
    is_star_giveaway?: true | undefined
  }

  /** Describes the options used for link preview generation. */
  export interface LinkPreviewOptions {
    /** _True_, if the link preview is disabled */
    is_disabled?: boolean | undefined
    /** URL to use for the link preview. If empty, then the first URL found in the message text will be used. */
    url?: string | undefined
    /** _True_, if the media in the link preview is supposed to be shrunk; ignored if the URL isn't explicitly specified or media size change isn't supported for the preview */
    prefer_small_media?: boolean | undefined
    /** _True_, if the media in the link preview is supposed to be enlarged; ignored if the URL isn't explicitly specified or media size change isn't supported for the preview */
    prefer_large_media?: boolean | undefined
    /** _True_, if the link preview must be shown above the message text; otherwise, the link preview will be shown below the message text */
    show_above_text?: boolean | undefined
  }

  /** Describes the price of a suggested post. */
  export interface SuggestedPostPrice {
    /** Currency in which the post will be paid. Currently, must be one of “XTR” for Telegram Stars or “TON” for TON grams. */
    currency: 'XTR' | 'TON'
    /** The amount of the currency that will be paid for the post in the _smallest units_ of the currency, i.e. Telegram Stars or nanograms. Currently, price in Telegram Stars must be between 5 and 100000, and price in nanograms must be between 10000000 and 10000000000000. */
    amount: number
  }

  /** Contains information about a suggested post. */
  export interface SuggestedPostInfo {
    /** State of the suggested post. Currently, it can be one of “pending”, “approved”, “declined”. */
    state: 'pending' | 'approved' | 'declined'
    /** Proposed price of the post. If the field is omitted, then the post is unpaid. */
    price?: Types.SuggestedPostPrice | undefined
    /** Proposed send date of the post. If the field is omitted, then the post can be published at any time within 30 days at the sole discretion of the user or administrator who approves it. */
    send_date?: number | undefined
  }

  /** Contains parameters of a post that is being suggested by the bot. */
  export interface SuggestedPostParameters {
    /** Proposed price for the post. If the field is omitted, then the post is unpaid. */
    price?: Types.SuggestedPostPrice | undefined
    /** Proposed send date of the post. If specified, then the date must be between 300 seconds and 2678400 seconds (30 days) in the future. If the field is omitted, then the post can be published at any time within 30 days at the sole discretion of the user who approves it. */
    send_date?: number | undefined
  }

  /** Describes a topic of a direct messages chat. */
  export interface DirectMessagesTopic {
    /** Unique identifier of the topic. */
    topic_id: number
    /** Information about the user that created the topic. Currently, it is always present. */
    user?: Types.User | undefined
  }

  /** This object represents a user's profile pictures. */
  export interface UserProfilePhotos {
    /** Total number of profile pictures the target user has */
    total_count: number
    /** Requested profile pictures (in up to 4 sizes each) */
    photos: Array<Array<Types.PhotoSize>>
  }

  /** This object represents the audios displayed on a user's profile. */
  export interface UserProfileAudios {
    /** Total number of profile audios for the target user */
    total_count: number
    /** Requested profile audios */
    audios: Array<Types.Audio>
  }

  /**
   * This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api#getfile).
   *
   * > The maximum file size to download is 20 MB
   */
  export interface File {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** File size in bytes. */
    file_size?: number | undefined
    /** File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file. */
    file_path?: string | undefined
  }

  /** Describes a [Web App](https://core.telegram.org/bots/webapps). */
  export interface WebAppInfo {
    /** An HTTPS URL of a Web App to be opened with additional data as specified in [Initializing Web Apps](https://core.telegram.org/bots/webapps#initializing-mini-apps) */
    url: string
  }

  /** This object represents a [custom keyboard](https://core.telegram.org/bots/features#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots/features#keyboards) for details and examples). Not supported in channels and for messages sent on behalf of a business account. */
  export interface ReplyKeyboardMarkup {
    /** Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api#keyboardbutton) objects */
    keyboard: Array<Array<string | Types.KeyboardButton>>
    /** Requests clients to always show the keyboard when the regular keyboard is hidden. Defaults to _False_, in which case the custom keyboard can be hidden and opened with a keyboard icon. */
    is_persistent?: boolean | undefined
    /** Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to _False_, in which case the custom keyboard is always of the same height as the app's standard keyboard. */
    resize_keyboard?: boolean | undefined
    /** Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat - the user can press a special button in the input field to see the custom keyboard again. Defaults to _False_. */
    one_time_keyboard?: boolean | undefined
    /** The placeholder to be shown in the input field when the keyboard is active; 1-64 characters */
    input_field_placeholder?: string | undefined
    /**
     * Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the _text_ of the [Message](https://core.telegram.org/bots/api#message) object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message.
     *
     * _Example:_ A user requests to change the bot's language, and the bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.
     */
    selective?: boolean | undefined
    /** Pass _True_ if the reply interface must be shown to the user, as if they had manually selected the bot's message and tapped 'Reply' */
    force_reply?: boolean | undefined
  }

  /** This object represents one button of the reply keyboard. At most one of the fields other than _text_, _icon\_custom\_emoji\_id_, and _style_ must be used to specify the type of the button. For simple text buttons, _String_ can be used instead of this object to specify the button text. */
  export interface KeyboardButton {
    /** Text of the button. If none of the fields other than _text_, _icon\_custom\_emoji\_id_, and _style_ are used, it will be sent as a message when the button is pressed. */
    text: string
    /** Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on [Fragment](https://fragment.com/) or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription. */
    icon_custom_emoji_id?: string | undefined
    /** Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used. */
    style?: 'danger' | 'success' | 'primary' | undefined
    /** If specified, pressing the button will open a list of suitable users. Identifiers of selected users will be sent to the bot in a “users\_shared” service message. Available in private chats only. */
    request_users?: Types.KeyboardButtonRequestUsers | undefined
    /** If specified, pressing the button will open a list of suitable chats. Tapping on a chat will send its identifier to the bot in a “chat\_shared” service message. Available in private chats only. */
    request_chat?: Types.KeyboardButtonRequestChat | undefined
    /** If specified, pressing the button will ask the user to create and share a bot that will be managed by the current bot. Available for bots that enabled management of other bots in the [@BotFather](https://t.me/BotFather) Mini App or using the parameter _can\_manage\_bots_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings). Available in private chats only. */
    request_managed_bot?: Types.KeyboardButtonRequestManagedBot | undefined
    /** If _True_, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only. */
    request_contact?: boolean | undefined
    /** If _True_, the user's current location will be sent when the button is pressed. Available in private chats only. */
    request_location?: boolean | undefined
    /** If specified, the user will be asked to create a poll and send it to the bot when the button is pressed. Available in private chats only. */
    request_poll?: Types.KeyboardButtonPollType | undefined
    /** If specified, the described [Web App](https://core.telegram.org/bots/webapps) will be launched when the button is pressed. The Web App will be able to send a “web\_app\_data” service message. Available in private chats only. */
    web_app?: Types.WebAppInfo | undefined
  }

  /** This object defines the criteria used to request suitable users. Information about the selected users will be shared with the bot when the corresponding button is pressed. [More about requesting users »](https://core.telegram.org/bots/features#chat-and-user-selection) */
  export interface KeyboardButtonRequestUsers {
    /** Signed 32-bit identifier of the request that will be received back in the [UsersShared](https://core.telegram.org/bots/api#usersshared) object. Must be unique within the message. */
    request_id: number
    /** Pass _True_ to request bots, pass _False_ to request regular users. If not specified, no additional restrictions are applied. */
    user_is_bot?: boolean | undefined
    /** Pass _True_ to request premium users, pass _False_ to request non-premium users. If not specified, no additional restrictions are applied. */
    user_is_premium?: boolean | undefined
    /** The maximum number of users to be selected; 1-10. Defaults to 1. */
    max_quantity?: number | undefined
    /** Pass _True_ to request the users' first and last names */
    request_name?: boolean | undefined
    /** Pass _True_ to request the users' usernames */
    request_username?: boolean | undefined
    /** Pass _True_ to request the users' photos */
    request_photo?: boolean | undefined
  }

  /** This object defines the criteria used to request a suitable chat. Information about the selected chat will be shared with the bot when the corresponding button is pressed. The bot will be granted the requested rights in the chat if appropriate. [More about requesting chats »](https://core.telegram.org/bots/features#chat-and-user-selection). */
  export interface KeyboardButtonRequestChat {
    /** Signed 32-bit identifier of the request, which will be received back in the [ChatShared](https://core.telegram.org/bots/api#chatshared) object. Must be unique within the message. */
    request_id: number
    /** Pass _True_ to request a channel chat, pass _False_ to request a group or a supergroup chat */
    chat_is_channel: boolean
    /** Pass _True_ to request a forum supergroup, pass _False_ to request a non-forum chat. If not specified, no additional restrictions are applied. */
    chat_is_forum?: boolean | undefined
    /** Pass _True_ to request a supergroup or a channel with a username, pass _False_ to request a chat without a username. If not specified, no additional restrictions are applied. */
    chat_has_username?: boolean | undefined
    /** Pass _True_ to request a chat owned by the user. Otherwise, no additional restrictions are applied. */
    chat_is_created?: boolean | undefined
    /** An object listing the required administrator rights of the user in the chat. The rights must be a superset of _bot\_administrator\_rights_. If not specified, no additional restrictions are applied. */
    user_administrator_rights?: Types.ChatAdministratorRights | undefined
    /** An object listing the required administrator rights of the bot in the chat. The rights must be a subset of _user\_administrator\_rights_. If not specified, no additional restrictions are applied. */
    bot_administrator_rights?: Types.ChatAdministratorRights | undefined
    /** Pass _True_ to request a chat with the bot as a member. Otherwise, no additional restrictions are applied. */
    bot_is_member?: boolean | undefined
    /** Pass _True_ to request the chat's title */
    request_title?: boolean | undefined
    /** Pass _True_ to request the chat's username */
    request_username?: boolean | undefined
    /** Pass _True_ to request the chat's photo */
    request_photo?: boolean | undefined
  }

  /** This object defines the parameters for the creation of a managed bot. Information about the created bot will be shared with the bot using the update _managed\_bot_ and a [Message](https://core.telegram.org/bots/api#message) with the field _managed\_bot\_created_. */
  export interface KeyboardButtonRequestManagedBot {
    /** Signed 32-bit identifier of the request. Must be unique within the message. */
    request_id: number
    /** Suggested name for the bot */
    suggested_name?: string | undefined
    /** Suggested username for the bot. The username must end with “bot”. If the user creating the bot has a Telegram Premium subscription, then the username can also end with “agent”, “ai”, “app”, “game”, or “gay”; in this case, the username will be assigned to the bot as a secondary username, and a regular username ending with “bot” will be assigned to the bot automatically. */
    suggested_username?: string | undefined
  }

  /** This object represents the type of a poll, which is allowed to be created and sent when the corresponding button is pressed. */
  export interface KeyboardButtonPollType {
    /** If _quiz_ is passed, the user will be allowed to create only polls in the quiz mode. If _regular_ is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type. */
    type?: 'quiz' | 'regular' | undefined
  }

  /** Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api#replykeyboardmarkup)). Not supported in channels and for messages sent on behalf of a business account. */
  export interface ReplyKeyboardRemove {
    /** Requests clients to remove the custom keyboard (the user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use _one\_time\_keyboard_ in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api#replykeyboardmarkup)) */
    remove_keyboard: true
    /**
     * Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the _text_ of the [Message](https://core.telegram.org/bots/api#message) object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message.
     *
     * _Example:_ A user votes in a poll, and the bot returns a confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.
     */
    selective?: boolean | undefined
  }

  /** This object represents an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) that appears right next to the message it belongs to. */
  export interface InlineKeyboardMarkup {
    /** Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api#inlinekeyboardbutton) objects */
    inline_keyboard: Array<Array<Types.InlineKeyboardButton>>
    /** Pass _True_ if the reply interface must be shown to the user, as if they had manually selected the bot's message and tapped 'Reply'. The value of the field can't be changed when the inline keyboard is edited. */
    force_reply?: boolean | undefined
  }

  /** This object represents one button of an inline keyboard. Exactly one of the fields other than _text_, _icon\_custom\_emoji\_id_, and _style_ must be used to specify the type of the button. */
  export interface InlineKeyboardButton {
    /** Label text on the button */
    text: string
    /** Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on [Fragment](https://fragment.com/) or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription. */
    icon_custom_emoji_id?: string | undefined
    /** Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used. */
    style?: 'danger' | 'success' | 'primary' | undefined
    /** HTTP or tg:// URL to be opened when the button is pressed. Links `tg://user?id=<user_id>` can be used to mention a user by their identifier without using a username, if this is allowed by their privacy settings. */
    url?: string | undefined
    /** Data to be sent in a [callback query](https://core.telegram.org/bots/api#callbackquery) to the bot when the button is pressed, 1-64 bytes */
    callback_data?: string | undefined
    /** Description of the [Web App](https://core.telegram.org/bots/webapps) that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method [answerWebAppQuery](https://core.telegram.org/bots/api#answerwebappquery). Available only in private chats between a user and the bot. Not supported for messages sent on behalf of a business account and ephemeral messages. */
    web_app?: Types.WebAppInfo | undefined
    /** An HTTPS URL used to automatically authorize the user. Can be used as a replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login). Not supported for ephemeral messages. */
    login_url?: Types.LoginUrl | undefined
    /** If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. May be empty, in which case just the bot's username will be inserted. Not supported for messages sent in channel direct messages chats and on behalf of a business account. */
    switch_inline_query?: string | undefined
    /**
     * If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. May be empty, in which case only the bot's username will be inserted.
     *
     * This offers a quick way for the user to open your bot in inline mode in the same chat - good for selecting something from multiple options. Not supported in channels and for messages sent in channel direct messages chats and on behalf of a business account.
     */
    switch_inline_query_current_chat?: string | undefined
    /** If set, pressing the button will prompt the user to select one of their chats of the specified type, open that chat and insert the bot's username and the specified inline query in the input field. Not supported for messages sent in channel direct messages chats and on behalf of a business account. */
    switch_inline_query_chosen_chat?: Types.SwitchInlineQueryChosenChat | undefined
    /** Description of the button that copies the specified text to the clipboard */
    copy_text?: Types.CopyTextButton | undefined
    /**
     * Description of the game that will be launched when the user presses the button.
     *
     * **NOTE:** This type of button **must** always be the first button in the first row.
     */
    callback_game?: Types.CallbackGame | undefined
    /**
     * Specify _True_ to send a [Pay button](https://core.telegram.org/bots/api#payments). Substrings “![⭐](//telegram.org/img/emoji/40/E2AD90.png)” and “XTR” in the button's text will be replaced with a Telegram Star icon.
     *
     * **NOTE:** This type of button **must** always be the first button in the first row and can only be used in invoice messages.
     */
    pay?: boolean | undefined
    /** If set, then the button is disabled and does nothing */
    disabled?: Types.DisabledButton | undefined
  }

  /**
   * This object represents a parameter of the inline keyboard button used to automatically authorize a user. It serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:
   *
   * [![TITLE](/file/811140909/1631/20k1Z53eiyY.23995/c541e89b74253623d9 "TITLE")](https://core.telegram.org/file/811140015/1734/8VZFkwWXalM.97872/6127fa62d8a0bf2b3c)
   *
   * > Sample bot: [@DiscussBot](https://t.me/discussbot)
   */
  export interface LoginUrl {
    /**
     * An HTTPS URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).
     *
     * **NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).
     */
    url: string
    /** New text of the button in forwarded messages */
    forward_text?: string | undefined
    /** Username of a bot, which will be used for user authorization; not supported in [RichMessageButton](https://core.telegram.org/bots/api#richmessagebutton). See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The _url_'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details. */
    bot_username?: string | undefined
    /** Pass _True_ to request the permission for your bot to send messages to the user */
    request_write_access?: boolean | undefined
  }

  /** This object represents an inline button that switches the current user to inline mode in a chosen chat, with an optional default inline query. */
  export interface SwitchInlineQueryChosenChat {
    /** The default inline query to be inserted in the input field. If left empty, only the bot's username will be inserted. */
    query?: string | undefined
    /** _True_, if private chats with users can be chosen */
    allow_user_chats?: boolean | undefined
    /** _True_, if private chats with bots can be chosen */
    allow_bot_chats?: boolean | undefined
    /** _True_, if group and supergroup chats can be chosen */
    allow_group_chats?: boolean | undefined
    /** _True_, if channel chats can be chosen */
    allow_channel_chats?: boolean | undefined
  }

  /** This object represents an inline keyboard button that copies specified text to the clipboard. */
  export interface CopyTextButton {
    /** The text to be copied to the clipboard; 1-256 characters */
    text: string
  }

  /** This object represents a disabled button which does nothing. Currently holds no information. */
  export interface DisabledButton {
  }

  /**
   * This object represents an incoming callback query from a callback button in an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) or in a [rich message](https://core.telegram.org/bots/api#richmessage). If the button that originated the query belongs to a message sent by the bot, the field _message_ will be present, unless the field _inline\_message\_id_ is used instead as specified by the parameter _callback\_query\_mode_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings). If the button belongs to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api#inline-mode)), the field _inline\_message\_id_ will be present. Exactly one of the fields _data_ or _game\_short\_name_ will be present.
   *
   * > **NOTE:** After the user presses a callback button, Telegram clients will display a progress bar until you call [answerCallbackQuery](https://core.telegram.org/bots/api#answercallbackquery). It is, therefore, necessary to react by calling [answerCallbackQuery](https://core.telegram.org/bots/api#answercallbackquery) even if no notification to the user is needed (e.g., without specifying any of the optional parameters).
   */
  export interface CallbackQuery {
    /** Unique identifier for this query */
    id: string
    /** Sender */
    from: Types.User
    /** Message sent by the bot with the callback button that originated the query */
    message?: Types.MaybeInaccessibleMessage | undefined
    /** Identifier of the message sent via the bot in inline mode, that originated the query. Can also be present for messages sent by the bot, depending on the parameter _callback\_query\_mode_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings). */
    inline_message_id?: string | undefined
    /** Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api#games). */
    chat_instance: string
    /** Data associated with the callback button. Be aware that the message that originated the query can contain no callback buttons with this data. */
    data?: string | undefined
    /** Short name of a [Game](https://core.telegram.org/bots/api#game) to be returned, serves as the unique identifier for the game */
    game_short_name?: string | undefined
  }

  /**
   * This object describes the type of a query from a widget. Currently, it can be one of
   *
   * -   [WidgetQueryTypeData](https://core.telegram.org/bots/api#widgetquerytypedata)
   * -   [WidgetQueryTypeSignData](https://core.telegram.org/bots/api#widgetquerytypesigndata)
   * -   [WidgetQueryTypeSentTransaction](https://core.telegram.org/bots/api#widgetquerytypesenttransaction)
   */
  export type WidgetQueryType = Types.WidgetQueryTypeData | Types.WidgetQueryTypeSignData | Types.WidgetQueryTypeSentTransaction

  /** The query contains data for the bot. */
  export interface WidgetQueryTypeData {
    /** Type of the query, always “data” */
    type: 'data'
    /** TON wallet card of the user who sent the query, if it was sent to the bot along with the query */
    wallet_card?: Types.TonWalletCard | undefined
  }

  /** The query contains data signed by a TON wallet of the user who sent the query. The data is signed for the domain `bot<bot_id>`, where `<bot_id>` is the identifier of the bot. */
  export interface WidgetQueryTypeSignData {
    /** Type of the query, always “sign\_data” */
    type: 'sign_data'
    /** The wallet that signed the data */
    wallet: Types.WidgetQueryWallet
    /** JSON-serialized signed data */
    sign_data: string
  }

  /** The query notifies the bot about a transaction sent from a TON wallet of the user who sent the query. */
  export interface WidgetQueryTypeSentTransaction {
    /** Type of the query, always “sent\_transaction” */
    type: 'sent_transaction'
    /** The wallet from which the transaction was sent */
    wallet: Types.WidgetQueryWallet
    /** Value of _msg\_hash_ of the transaction */
    msg_hash: string
  }

  /** This object describes a TON wallet of the user, which is used in a query from a widget. */
  export interface WidgetQueryWallet {
    /** Address of the wallet */
    address: string
    /** Balance of the wallet, in the _smallest units_ of the cryptocurrency, as a decimal number */
    amount: string
    /** Hex-encoded public key of the wallet; omitted if unknown */
    public_key?: string | undefined
    /** Base64-encoded serialized StateInit of the wallet contract; omitted if and only if _public\_key_ is omitted */
    state_init?: string | undefined
  }

  /** This object represents an incoming query from a widget in a message sent by the bot or via the bot. Use [answerWidgetQuery](https://core.telegram.org/bots/api#answerwidgetquery) to answer the query. Each user can send at most 5 queries per 5 seconds to the bot from all its widgets. */
  export interface WidgetQuery {
    /** Unique identifier for this query */
    id: string
    /** Sender */
    from: Types.User
    /** Chat with the message containing the widget; omitted if the widget is in an inline message */
    chat?: Types.Chat | undefined
    /** Identifier of the message containing the widget; omitted if the widget is in an inline message */
    message_id?: number | undefined
    /** Identifier of the inline message containing the widget */
    inline_message_id?: string | undefined
    /** Global identifier, uniquely corresponding to the chat to which the message with the widget was sent */
    chat_instance: string
    /** For widgets in inline messages, type of the chat to which the message was sent. Can be either “sender” for a private chat with the inline query sender, “private”, “group”, “supergroup”, or “channel”. */
    chat_type?: 'sender' | 'private' | 'group' | 'supergroup' | 'channel' | undefined
    /** Type of the query */
    type: Types.WidgetQueryType
    /** Data of the query, 1-64 bytes */
    data: string
    /** Unique identifier of the shared widget, which sent the query; omitted if the widget isn't shared */
    widget_id?: string | undefined
  }

  /** This object represents an incoming query from a forwarded message with a shared widget created by the bot. Use [answerWidgetQuery](https://core.telegram.org/bots/api#answerwidgetquery) to answer the query. Each user can send at most 5 queries per 5 seconds to the bot from all its widgets. */
  export interface SharedWidgetQuery {
    /** Unique identifier for this query */
    id: string
    /** Sender */
    from: Types.User
    /** Type of the query */
    type: Types.WidgetQueryType
    /** Data of the query, 1-64 bytes */
    data: string
    /** Unique identifier of the shared widget, which sent the query */
    widget_id: string
  }

  /**
   * Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](https://core.telegram.org/bots/features#privacy-mode). Not supported in channels and for messages sent on behalf of a business account.
   *
   * > **Example:** A [poll bot](https://t.me/PollBot) for groups runs in privacy mode (only receives commands, replies to its messages and mentions). There could be two ways to create a new poll:
   * >
   * > -   Explain to the user how to send a command with parameters (e.g. /newpoll question answer1 answer2). May be appealing for hardcore users but lacks modern-day polish.
   * > -   Guide the user through a step-by-step process. 'Please send me your question', 'Cool, now let's add the first answer option', 'Great. Keep adding answer options, then send /done when you're ready'.
   * >
   * > The last option is definitely more attractive. And if you use [ForceReply](https://core.telegram.org/bots/api#forcereply) in your bot's questions, it will receive the user's answers even if it only receives replies, commands and mentions - without any extra work for the user.
   */
  export interface ForceReply {
    /** Shows reply interface to the user, as if they had manually selected the bot's message and tapped 'Reply' */
    force_reply: true
    /** The placeholder to be shown in the input field when the reply is active; 1-64 characters */
    input_field_placeholder?: string | undefined
    /** Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the _text_ of the [Message](https://core.telegram.org/bots/api#message) object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message. */
    selective?: boolean | undefined
  }

  /** Represents a community (a group of chats). */
  export interface Community {
    /** Unique identifier for this community. */
    id: number
    /** Name of the community */
    name: string
  }

  /** This object represents a chat photo. */
  export interface ChatPhoto {
    /** File identifier of small (160x160) chat photo. This file\_id can be used only for photo download and only for as long as the photo is not changed. */
    small_file_id: string
    /** Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    small_file_unique_id: string
    /** File identifier of big (640x640) chat photo. This file\_id can be used only for photo download and only for as long as the photo is not changed. */
    big_file_id: string
    /** Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    big_file_unique_id: string
  }

  /** Represents an invite link for a chat. */
  export interface ChatInviteLink {
    /** The invite link. If the link was created by another chat administrator, then the second part of the link will be replaced with “…”. */
    invite_link: string
    /** Creator of the link */
    creator: Types.User
    /** _True_, if users joining the chat via the link need to be approved by chat administrators */
    creates_join_request: boolean
    /** _True_, if the link is primary */
    is_primary: boolean
    /** _True_, if the link is revoked */
    is_revoked: boolean
    /** Invite link name */
    name?: string | undefined
    /** Point in time (Unix timestamp) when the link will expire or has expired */
    expire_date?: number | undefined
    /** The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999 */
    member_limit?: number | undefined
    /** Number of pending join requests created using this link */
    pending_join_request_count?: number | undefined
    /** The number of seconds the subscription will be active for before the next payment */
    subscription_period?: number | undefined
    /** The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat using the link */
    subscription_price?: number | undefined
  }

  /** Represents the rights of an administrator in a chat. */
  export interface ChatAdministratorRights {
    /** _True_, if the user's presence in the chat is hidden */
    is_anonymous: boolean
    /** _True_, if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege. */
    can_manage_chat: boolean
    /** _True_, if the administrator can delete messages of other users */
    can_delete_messages: boolean
    /** _True_, if the administrator can manage video chats */
    can_manage_video_chats: boolean
    /** _True_, if the administrator can restrict, ban or unban chat members, or access supergroup statistics */
    can_restrict_members: boolean
    /** _True_, if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by the user) */
    can_promote_members: boolean
    /** _True_, if the user is allowed to change the chat title, photo and other settings */
    can_change_info: boolean
    /** _True_, if the user is allowed to invite new users to the chat */
    can_invite_users: boolean
    /** _True_, if the administrator can post stories to the chat */
    can_post_stories: boolean
    /** _True_, if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive */
    can_edit_stories: boolean
    /** _True_, if the administrator can delete stories posted by other users */
    can_delete_stories: boolean
    /** _True_, if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only */
    can_post_messages?: boolean | undefined
    /** _True_, if the administrator can edit messages of other users and can pin messages; for channels only */
    can_edit_messages?: boolean | undefined
    /** _True_, if the user is allowed to pin messages; for groups and supergroups only */
    can_pin_messages?: boolean | undefined
    /** _True_, if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only */
    can_manage_topics?: boolean | undefined
    /** _True_, if the administrator can manage direct messages of the channel and decline suggested posts; for channels only */
    can_manage_direct_messages?: boolean | undefined
    /** _True_, if the administrator can edit the tags of regular members; for groups and supergroups only */
    can_manage_tags?: boolean | undefined
    /** _True_, if the administrator can manage chat welcome messages or directly send them in the case of bots */
    can_send_welcome_messages: boolean
  }

  /** This object represents changes in the status of a chat member. */
  export interface ChatMemberUpdated {
    /** Chat the user belongs to */
    chat: Types.Chat
    /** Performer of the action, which resulted in the change */
    from: Types.User
    /** Date the change was done in Unix time */
    date: number
    /** Previous information about the chat member */
    old_chat_member: Types.ChatMember
    /** New information about the chat member */
    new_chat_member: Types.ChatMember
    /** Chat invite link, which was used by the user to join the chat; for joining by invite link events only */
    invite_link?: Types.ChatInviteLink | undefined
    /** _True_, if the user joined the chat after sending a direct join request without using an invite link and being approved by an administrator */
    via_join_request?: boolean | undefined
    /** _True_, if the user joined the chat via a chat folder invite link */
    via_chat_folder_invite_link?: boolean | undefined
  }

  /**
   * This object contains information about one member of a chat. Currently, the following 6 types of chat members are supported:
   *
   * -   [ChatMemberOwner](https://core.telegram.org/bots/api#chatmemberowner)
   * -   [ChatMemberAdministrator](https://core.telegram.org/bots/api#chatmemberadministrator)
   * -   [ChatMemberMember](https://core.telegram.org/bots/api#chatmembermember)
   * -   [ChatMemberRestricted](https://core.telegram.org/bots/api#chatmemberrestricted)
   * -   [ChatMemberLeft](https://core.telegram.org/bots/api#chatmemberleft)
   * -   [ChatMemberBanned](https://core.telegram.org/bots/api#chatmemberbanned)
   */
  export type ChatMember = Types.ChatMemberOwner | Types.ChatMemberAdministrator | Types.ChatMemberMember | Types.ChatMemberRestricted | Types.ChatMemberLeft | Types.ChatMemberBanned

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that owns the chat and has all administrator privileges. */
  export interface ChatMemberOwner {
    /** The member's status in the chat, always “creator” */
    status: 'creator'
    /** Information about the user */
    user: Types.User
    /** _True_, if the user's presence in the chat is hidden */
    is_anonymous: boolean
    /** Custom title for this user */
    custom_title?: string | undefined
  }

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that has some additional privileges. */
  export interface ChatMemberAdministrator {
    /** The member's status in the chat, always “administrator” */
    status: 'administrator'
    /** Information about the user */
    user: Types.User
    /** _True_, if the bot is allowed to edit administrator privileges of that user */
    can_be_edited: boolean
    /** _True_, if the user's presence in the chat is hidden */
    is_anonymous: boolean
    /** _True_, if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege. */
    can_manage_chat: boolean
    /** _True_, if the administrator can delete messages of other users */
    can_delete_messages: boolean
    /** _True_, if the administrator can manage video chats */
    can_manage_video_chats: boolean
    /** _True_, if the administrator can restrict, ban or unban chat members, or access supergroup statistics */
    can_restrict_members: boolean
    /** _True_, if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by the user) */
    can_promote_members: boolean
    /** _True_, if the user is allowed to change the chat title, photo and other settings */
    can_change_info: boolean
    /** _True_, if the user is allowed to invite new users to the chat */
    can_invite_users: boolean
    /** _True_, if the administrator can post stories to the chat */
    can_post_stories: boolean
    /** _True_, if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive */
    can_edit_stories: boolean
    /** _True_, if the administrator can delete stories posted by other users */
    can_delete_stories: boolean
    /** _True_, if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only */
    can_post_messages?: boolean | undefined
    /** _True_, if the administrator can edit messages of other users and can pin messages; for channels only */
    can_edit_messages?: boolean | undefined
    /** _True_, if the user is allowed to pin messages; for groups and supergroups only */
    can_pin_messages?: boolean | undefined
    /** _True_, if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only */
    can_manage_topics?: boolean | undefined
    /** _True_, if the administrator can manage direct messages of the channel and decline suggested posts; for channels only */
    can_manage_direct_messages?: boolean | undefined
    /** _True_, if the administrator can edit the tags of regular members; for groups and supergroups only */
    can_manage_tags?: boolean | undefined
    /** _True_, if the administrator can manage chat welcome messages or directly send them in the case of bots */
    can_send_welcome_messages: boolean
    /** Custom title for this user */
    custom_title?: string | undefined
  }

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that has no additional privileges or restrictions. */
  export interface ChatMemberMember {
    /** The member's status in the chat, always “member” */
    status: 'member'
    /** Tag of the member */
    tag?: string | undefined
    /** Information about the user */
    user: Types.User
    /** Date when the user's subscription will expire; Unix time */
    until_date?: number | undefined
  }

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that is under certain restrictions in the chat. Supergroups only. */
  export interface ChatMemberRestricted {
    /** The member's status in the chat, always “restricted” */
    status: 'restricted'
    /** Tag of the member */
    tag?: string | undefined
    /** Information about the user */
    user: Types.User
    /** _True_, if the user is a member of the chat at the moment of the request */
    is_member: boolean
    /** _True_, if the user is allowed to send text messages, rich messages, contacts, giveaways, giveaway winners, invoices, locations and venues */
    can_send_messages: boolean
    /** _True_, if the user is allowed to send audios */
    can_send_audios: boolean
    /** _True_, if the user is allowed to send documents */
    can_send_documents: boolean
    /** _True_, if the user is allowed to send photos */
    can_send_photos: boolean
    /** _True_, if the user is allowed to send videos */
    can_send_videos: boolean
    /** _True_, if the user is allowed to send video notes */
    can_send_video_notes: boolean
    /** _True_, if the user is allowed to send voice notes */
    can_send_voice_notes: boolean
    /** _True_, if the user is allowed to send polls and checklists */
    can_send_polls: boolean
    /** _True_, if the user is allowed to send animations, games, stickers, widgets and use inline bots */
    can_send_other_messages: boolean
    /** _True_, if the user is allowed to add web page previews to their messages */
    can_add_web_page_previews: boolean
    /** _True_, if the user is allowed to react to messages */
    can_react_to_messages: boolean
    /** _True_, if the user is allowed to edit their own tag */
    can_edit_tag: boolean
    /** _True_, if the user is allowed to change the chat title, photo and other settings */
    can_change_info: boolean
    /** _True_, if the user is allowed to invite new users to the chat */
    can_invite_users: boolean
    /** _True_, if the user is allowed to pin messages */
    can_pin_messages: boolean
    /** _True_, if the user is allowed to create forum topics */
    can_manage_topics: boolean
    /** Date when restrictions will be lifted for this user; Unix time. If 0, then the user is restricted forever. */
    until_date: number
  }

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that isn't currently a member of the chat, but may join it themselves. */
  export interface ChatMemberLeft {
    /** The member's status in the chat, always “left” */
    status: 'left'
    /** Information about the user */
    user: Types.User
  }

  /** Represents a [chat member](https://core.telegram.org/bots/api#chatmember) that was banned in the chat and can't return to the chat or view chat messages. */
  export interface ChatMemberBanned {
    /** The member's status in the chat, always “kicked” */
    status: 'kicked'
    /** Information about the user */
    user: Types.User
    /** Date when restrictions will be lifted for this user; Unix time. If 0, then the user is banned forever. */
    until_date: number
  }

  /** Represents a join request sent to a chat. */
  export interface ChatJoinRequest {
    /** Chat to which the request was sent */
    chat: Types.Chat
    /** User that sent the join request */
    from: Types.User
    /** Identifier of a private chat with the user who sent the join request.  The bot can use this identifier for 5 minutes to send messages until the join request is processed, assuming no other administrator contacted the user. */
    user_chat_id: number
    /** Date the request was sent in Unix time */
    date: number
    /** Bio of the user */
    bio?: string | undefined
    /** Chat invite link that was used by the user to send the join request */
    invite_link?: Types.ChatInviteLink | undefined
    /** Identifier of the join request query; for bots assigned to process join requests only. If present, then the bot must call [sendChatJoinRequestWebApp](https://core.telegram.org/bots/api#sendchatjoinrequestwebapp) or directly call [answerChatJoinRequestQuery](https://core.telegram.org/bots/api#answerchatjoinrequestquery) within 10 seconds. */
    query_id?: string | undefined
  }

  /** Describes actions that a non-administrator user is allowed to take in a chat. */
  export interface ChatPermissions {
    /** _True_, if the user is allowed to send text messages, rich messages, contacts, giveaways, giveaway winners, invoices, locations and venues */
    can_send_messages?: boolean | undefined
    /** _True_, if the user is allowed to send audios */
    can_send_audios?: boolean | undefined
    /** _True_, if the user is allowed to send documents */
    can_send_documents?: boolean | undefined
    /** _True_, if the user is allowed to send photos */
    can_send_photos?: boolean | undefined
    /** _True_, if the user is allowed to send videos */
    can_send_videos?: boolean | undefined
    /** _True_, if the user is allowed to send video notes */
    can_send_video_notes?: boolean | undefined
    /** _True_, if the user is allowed to send voice notes */
    can_send_voice_notes?: boolean | undefined
    /** _True_, if the user is allowed to send polls and checklists */
    can_send_polls?: boolean | undefined
    /** _True_, if the user is allowed to send animations, games, stickers, widgets and use inline bots */
    can_send_other_messages?: boolean | undefined
    /** _True_, if the user is allowed to add web page previews to their messages */
    can_add_web_page_previews?: boolean | undefined
    /** _True_, if the user is allowed to react to messages. If omitted, defaults to the value of _can\_send\_messages_. */
    can_react_to_messages?: boolean | undefined
    /** _True_, if the user is allowed to edit their own tag. If omitted, defaults to the value of _can\_pin\_messages_. */
    can_edit_tag?: boolean | undefined
    /** _True_, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups. */
    can_change_info?: boolean | undefined
    /** _True_, if the user is allowed to invite new users to the chat */
    can_invite_users?: boolean | undefined
    /** _True_, if the user is allowed to pin messages. Ignored in public supergroups. */
    can_pin_messages?: boolean | undefined
    /** _True_, if the user is allowed to create forum topics. If omitted, defaults to the value of can\_pin\_messages. */
    can_manage_topics?: boolean | undefined
  }

  /** Describes the birthdate of a user. */
  export interface Birthdate {
    /** Day of the user's birth; 1-31 */
    day: number
    /** Month of the user's birth; 1-12 */
    month: number
    /** Year of the user's birth */
    year?: number | undefined
  }

  /** Contains information about the start page settings of a Telegram Business account. */
  export interface BusinessIntro {
    /** Title text of the business intro */
    title?: string | undefined
    /** Message text of the business intro */
    message?: string | undefined
    /** Sticker of the business intro */
    sticker?: Types.Sticker | undefined
  }

  /** Contains information about the location of a Telegram Business account. */
  export interface BusinessLocation {
    /** Address of the business */
    address: string
    /** Location of the business */
    location?: Types.Location | undefined
  }

  /** Describes an interval of time during which a business is open. */
  export interface BusinessOpeningHoursInterval {
    /** The minute's sequence number in a week, starting on Monday, marking the start of the time interval during which the business is open; 0 - 7 \* 24 \* 60 */
    opening_minute: number
    /** The minute's sequence number in a week, starting on Monday, marking the end of the time interval during which the business is open; 0 - 8 \* 24 \* 60 */
    closing_minute: number
  }

  /** Describes the opening hours of a business. */
  export interface BusinessOpeningHours {
    /** Unique name of the time zone for which the opening hours are defined */
    time_zone_name: string
    /** List of time intervals describing business opening hours */
    opening_hours: Array<Types.BusinessOpeningHoursInterval>
  }

  /** This object describes the rating of a user based on their Telegram Star spending. */
  export interface UserRating {
    /** Current level of the user, indicating their reliability when purchasing digital goods and services. A higher level suggests a more trustworthy customer; a negative level is likely a reason for concern. */
    level: number
    /** Numerical value of the user's rating; the higher the rating, the better */
    rating: number
    /** The rating value required to get the current level */
    current_level_rating: number
    /** The rating value required to get to the next level; omitted if the maximum level was reached */
    next_level_rating?: number | undefined
  }

  /** Describes the position of a rectangle area on a story media or a TON wallet card. */
  export interface AreaPosition {
    /** The abscissa of the area's center, as a percentage of the media or the card width */
    x_percentage: number
    /** The ordinate of the area's center, as a percentage of the media or the card height */
    y_percentage: number
    /** The width of the area's rectangle, as a percentage of the media or the card width */
    width_percentage: number
    /** The height of the area's rectangle, as a percentage of the media or the card height */
    height_percentage: number
    /** The clockwise rotation angle of the rectangle, in degrees; 0-360 */
    rotation_angle: number
    /** The radius of the rectangle corner rounding, as a percentage of the media or the card width */
    corner_radius_percentage: number
  }

  /** This object represents an NFT in the TON blockchain. */
  export interface TonNft {
    /** Address of the NFT */
    address: string
    /** Address of the collection to which the NFT belongs; omitted if unknown */
    collection_address?: string | undefined
    /** Index of the NFT among all NFTs from the collection as a decimal number */
    index: string
    /** Name of the NFT */
    name: string
    /** Description of the NFT */
    description: string
    /** Attributes of the NFT */
    attributes?: Array<Types.TonNftAttribute> | undefined
    /** The unique gift corresponding to the NFT */
    gift?: Types.UniqueGift | undefined
  }

  /** This object represents an attribute of an NFT in the TON blockchain. */
  export interface TonNftAttribute {
    /** Trait type of the attribute */
    trait_type: string
    /** Value of the attribute */
    value: string
  }

  /** This object describes a sticker on a TON wallet card. */
  export interface TonWalletCardSticker {
    /** Position of the sticker on the card */
    position: Types.AreaPosition
    /** The NFT shown as the sticker */
    nft: Types.TonNft
  }

  /** This object describes a TON wallet card, which is shown on the profile page of a user to everyone. */
  export interface TonWalletCard {
    /** Address of the wallet */
    address: string
    /** Balance of the wallet, in the _smallest units_ of the cryptocurrency, as a decimal number */
    amount: string
    /** Stickers placed on the card */
    stickers: Array<Types.TonWalletCardSticker>
    /** Address of the NFT of one of the stickers, whose colors must be used for the card background; omitted if the default background must be used */
    background_nft_address?: string | undefined
  }

  /**
   * This object describes an emoji. Currently, it can be one of
   *
   * -   [EmojiTypeEmoji](https://core.telegram.org/bots/api#emojitypeemoji)
   * -   [EmojiTypeCustomEmoji](https://core.telegram.org/bots/api#emojitypecustomemoji)
   */
  export type EmojiType = Types.EmojiTypeEmoji | Types.EmojiTypeCustomEmoji

  /** A regular emoji. */
  export interface EmojiTypeEmoji {
    /** Type of the emoji, always “emoji” */
    type: 'emoji'
    /** The emoji */
    emoji: string
  }

  /** A custom emoji. */
  export interface EmojiTypeCustomEmoji {
    /** Type of the emoji, always “custom\_emoji” */
    type: 'custom_emoji'
    /** Identifier of the custom emoji. Use [getCustomEmojiStickers](https://core.telegram.org/bots/api#getcustomemojistickers) to get full information about the sticker. */
    custom_emoji_id: string
  }

  /**
   * This object describes the theme of the screen for sharing a link to a user or a chat. Currently, it can be one of
   *
   * -   [ChatShareThemeEmoji](https://core.telegram.org/bots/api#chatsharethemeemoji)
   * -   [ChatShareThemeUniqueGift](https://core.telegram.org/bots/api#chatsharethemeuniquegift)
   */
  export type ChatShareTheme = Types.ChatShareThemeEmoji | Types.ChatShareThemeUniqueGift

  /** The theme with emoji placed on a background. */
  export interface ChatShareThemeEmoji {
    /** Type of the theme, always “emoji” */
    type: 'emoji'
    /** The emoji; 0-6 regular or custom emoji */
    emojis: Array<Types.EmojiType>
    /** Identifier of the backdrop used as the background; omitted if the default background is used. Use [getChatShareThemeBackdrops](https://core.telegram.org/bots/api#getchatsharethemebackdrops) to get details about the backdrop. */
    background_backdrop_id?: number | undefined
  }

  /** The theme based on a unique gift owned by the user or the chat. */
  export interface ChatShareThemeUniqueGift {
    /** Type of the theme, always “unique\_gift” */
    type: 'unique_gift'
    /** The gift */
    gift: Types.UniqueGift
  }

  /** This object contains a list of backdrops, which can be used as the background of a theme of the screen for sharing a link to a user or a chat. */
  export interface ChatShareThemeBackdrops {
    /** The list of backdrops */
    backdrops: Array<Types.ChatShareThemeBackdrop>
  }

  /** This object describes a backdrop, which can be used as the background of a theme of the screen for sharing a link to a user or a chat. */
  export interface ChatShareThemeBackdrop {
    /** Unique identifier of the backdrop */
    id: number
    /** Name of the backdrop */
    name: string
    /** Colors of the backdrop */
    colors: Types.UniqueGiftBackdropColors
  }

  /** Describes the physical address of a location. */
  export interface LocationAddress {
    /** The two-letter ISO 3166-1 alpha-2 country code of the country where the location is located */
    country_code: string
    /** State of the location */
    state?: string | undefined
    /** City of the location */
    city?: string | undefined
    /** Street address of the location */
    street?: string | undefined
  }

  /**
   * Describes the type of a clickable area on a story. Currently, it can be one of
   *
   * -   [StoryAreaTypeLocation](https://core.telegram.org/bots/api#storyareatypelocation)
   * -   [StoryAreaTypeSuggestedReaction](https://core.telegram.org/bots/api#storyareatypesuggestedreaction)
   * -   [StoryAreaTypeLink](https://core.telegram.org/bots/api#storyareatypelink)
   * -   [StoryAreaTypeWeather](https://core.telegram.org/bots/api#storyareatypeweather)
   * -   [StoryAreaTypeUniqueGift](https://core.telegram.org/bots/api#storyareatypeuniquegift)
   */
  export type StoryAreaType = Types.StoryAreaTypeLocation | Types.StoryAreaTypeSuggestedReaction | Types.StoryAreaTypeLink | Types.StoryAreaTypeWeather | Types.StoryAreaTypeUniqueGift

  /** Describes a story area pointing to a location. Currently, a story can have up to 10 location areas. */
  export interface StoryAreaTypeLocation {
    /** Type of the area, always “location” */
    type: 'location'
    /** Location latitude in degrees */
    latitude: number
    /** Location longitude in degrees */
    longitude: number
    /** Address of the location */
    address?: Types.LocationAddress | undefined
  }

  /** Describes a story area pointing to a suggested reaction. Currently, a story can have up to 5 suggested reaction areas. */
  export interface StoryAreaTypeSuggestedReaction {
    /** Type of the area, always “suggested\_reaction” */
    type: 'suggested_reaction'
    /** Type of the reaction */
    reaction_type: Types.ReactionType
    /** Pass _True_ if the reaction area has a dark background */
    is_dark?: boolean | undefined
    /** Pass _True_ if the reaction area corner is flipped */
    is_flipped?: boolean | undefined
  }

  /** Describes a story area pointing to an HTTP or tg:// link. Currently, a story can have up to 3 link areas. */
  export interface StoryAreaTypeLink {
    /** Type of the area, always “link” */
    type: 'link'
    /** HTTP or tg:// URL to be opened when the area is clicked */
    url: string
  }

  /** Describes a story area containing weather information. Currently, a story can have up to 3 weather areas. */
  export interface StoryAreaTypeWeather {
    /** Type of the area, always “weather” */
    type: 'weather'
    /** Temperature, in degrees Celsius */
    temperature: number
    /** Emoji representing the weather */
    emoji: string
    /** A color of the area background in the ARGB format */
    background_color: number
  }

  /** Describes a story area pointing to a unique gift. Currently, a story can have at most 1 unique gift area. */
  export interface StoryAreaTypeUniqueGift {
    /** Type of the area, always “unique\_gift” */
    type: 'unique_gift'
    /** Unique name of the gift */
    name: string
  }

  /** Describes a clickable area on a story media. */
  export interface StoryArea {
    /** Position of the area */
    position: Types.AreaPosition
    /** Type of the area */
    type: Types.StoryAreaType
  }

  /** Represents a location to which a chat is connected. */
  export interface ChatLocation {
    /** The location to which the supergroup is connected. Can't be a live location. */
    location: Types.Location
    /** Location address; 1-64 characters, as defined by the chat owner */
    address: string
  }

  /**
   * This object describes the type of a reaction. Currently, it can be one of
   *
   * -   [ReactionTypeEmoji](https://core.telegram.org/bots/api#reactiontypeemoji)
   * -   [ReactionTypeCustomEmoji](https://core.telegram.org/bots/api#reactiontypecustomemoji)
   * -   [ReactionTypePaid](https://core.telegram.org/bots/api#reactiontypepaid)
   */
  export type ReactionType = Types.ReactionTypeEmoji | Types.ReactionTypeCustomEmoji | Types.ReactionTypePaid

  /** The reaction is based on an emoji. */
  export interface ReactionTypeEmoji {
    /** Type of the reaction, always “emoji” */
    type: 'emoji'
    /** Reaction emoji. Currently, it can be one of "![❤](//telegram.org/img/emoji/40/E29DA4.png)", "![👍](//telegram.org/img/emoji/40/F09F918D.png)", "![👎](//telegram.org/img/emoji/40/F09F918E.png)", "![🔥](//telegram.org/img/emoji/40/F09F94A5.png)", "![🥰](//telegram.org/img/emoji/40/F09FA5B0.png)", "![👏](//telegram.org/img/emoji/40/F09F918F.png)", "![😁](//telegram.org/img/emoji/40/F09F9881.png)", "![🤔](//telegram.org/img/emoji/40/F09FA494.png)", "![🤯](//telegram.org/img/emoji/40/F09FA4AF.png)", "![😱](//telegram.org/img/emoji/40/F09F98B1.png)", "![🤬](//telegram.org/img/emoji/40/F09FA4AC.png)", "![😢](//telegram.org/img/emoji/40/F09F98A2.png)", "![🎉](//telegram.org/img/emoji/40/F09F8E89.png)", "![🤩](//telegram.org/img/emoji/40/F09FA4A9.png)", "![🤮](//telegram.org/img/emoji/40/F09FA4AE.png)", "![💩](//telegram.org/img/emoji/40/F09F92A9.png)", "![🙏](//telegram.org/img/emoji/40/F09F998F.png)", "![👌](//telegram.org/img/emoji/40/F09F918C.png)", "![🕊](//telegram.org/img/emoji/40/F09F958A.png)", "![🤡](//telegram.org/img/emoji/40/F09FA4A1.png)", "![🥱](//telegram.org/img/emoji/40/F09FA5B1.png)", "![🥴](//telegram.org/img/emoji/40/F09FA5B4.png)", "![😍](//telegram.org/img/emoji/40/F09F988D.png)", "![🐳](//telegram.org/img/emoji/40/F09F90B3.png)", "![❤‍🔥](//telegram.org/img/emoji/40/E29DA4E2808DF09F94A5.png)", "![🌚](//telegram.org/img/emoji/40/F09F8C9A.png)", "![🌭](//telegram.org/img/emoji/40/F09F8CAD.png)", "![💯](//telegram.org/img/emoji/40/F09F92AF.png)", "![🤣](//telegram.org/img/emoji/40/F09FA4A3.png)", "![⚡](//telegram.org/img/emoji/40/E29AA1.png)", "![🍌](//telegram.org/img/emoji/40/F09F8D8C.png)", "![🏆](//telegram.org/img/emoji/40/F09F8F86.png)", "![💔](//telegram.org/img/emoji/40/F09F9294.png)", "![🤨](//telegram.org/img/emoji/40/F09FA4A8.png)", "![😐](//telegram.org/img/emoji/40/F09F9890.png)", "![🍓](//telegram.org/img/emoji/40/F09F8D93.png)", "![🍾](//telegram.org/img/emoji/40/F09F8DBE.png)", "![💋](//telegram.org/img/emoji/40/F09F928B.png)", "![🖕](//telegram.org/img/emoji/40/F09F9695.png)", "![😈](//telegram.org/img/emoji/40/F09F9888.png)", "![😴](//telegram.org/img/emoji/40/F09F98B4.png)", "![😭](//telegram.org/img/emoji/40/F09F98AD.png)", "![🤓](//telegram.org/img/emoji/40/F09FA493.png)", "![👻](//telegram.org/img/emoji/40/F09F91BB.png)", "![👨‍💻](//telegram.org/img/emoji/40/F09F91A8E2808DF09F92BB.png)", "![👀](//telegram.org/img/emoji/40/F09F9180.png)", "![🎃](//telegram.org/img/emoji/40/F09F8E83.png)", "![🙈](//telegram.org/img/emoji/40/F09F9988.png)", "![😇](//telegram.org/img/emoji/40/F09F9887.png)", "![😨](//telegram.org/img/emoji/40/F09F98A8.png)", "![🤝](//telegram.org/img/emoji/40/F09FA49D.png)", "![✍](//telegram.org/img/emoji/40/E29C8D.png)", "![🤗](//telegram.org/img/emoji/40/F09FA497.png)", "![🫡](//telegram.org/img/emoji/40/F09FABA1.png)", "![🎅](//telegram.org/img/emoji/40/F09F8E85.png)", "![🎄](//telegram.org/img/emoji/40/F09F8E84.png)", "![☃](//telegram.org/img/emoji/40/E29883.png)", "![💅](//telegram.org/img/emoji/40/F09F9285.png)", "![🤪](//telegram.org/img/emoji/40/F09FA4AA.png)", "![🗿](//telegram.org/img/emoji/40/F09F97BF.png)", "![🆒](//telegram.org/img/emoji/40/F09F8692.png)", "![💘](//telegram.org/img/emoji/40/F09F9298.png)", "![🙉](//telegram.org/img/emoji/40/F09F9989.png)", "![🦄](//telegram.org/img/emoji/40/F09FA684.png)", "![😘](//telegram.org/img/emoji/40/F09F9898.png)", "![💊](//telegram.org/img/emoji/40/F09F928A.png)", "![🙊](//telegram.org/img/emoji/40/F09F998A.png)", "![😎](//telegram.org/img/emoji/40/F09F988E.png)", "![👾](//telegram.org/img/emoji/40/F09F91BE.png)", "![🤷‍♂](//telegram.org/img/emoji/40/F09FA4B7E2808DE29982.png)", "![🤷](//telegram.org/img/emoji/40/F09FA4B7.png)", "![🤷‍♀](//telegram.org/img/emoji/40/F09FA4B7E2808DE29980.png)", "![😡](//telegram.org/img/emoji/40/F09F98A1.png)". */
    emoji: string
  }

  /** The reaction is based on a custom emoji. */
  export interface ReactionTypeCustomEmoji {
    /** Type of the reaction, always “custom\_emoji” */
    type: 'custom_emoji'
    /** Custom emoji identifier */
    custom_emoji_id: string
  }

  /** The reaction is paid. */
  export interface ReactionTypePaid {
    /** Type of the reaction, always “paid” */
    type: 'paid'
  }

  /** Represents a reaction added to a message along with the number of times it was added. */
  export interface ReactionCount {
    /** Type of the reaction */
    type: Types.ReactionType
    /** Number of times the reaction was added */
    total_count: number
  }

  /** This object represents a change of a reaction on a message performed by a user. */
  export interface MessageReactionUpdated {
    /** The chat containing the message the user reacted to */
    chat: Types.Chat
    /** Unique identifier of the message inside the chat */
    message_id: number
    /** The user that changed the reaction, if the user isn't anonymous */
    user?: Types.User | undefined
    /** The chat on behalf of which the reaction was changed, if the user is anonymous */
    actor_chat?: Types.Chat | undefined
    /** Date of the change in Unix time */
    date: number
    /** Previous list of reaction types that were set by the user */
    old_reaction: Array<Types.ReactionType>
    /** New list of reaction types that have been set by the user */
    new_reaction: Array<Types.ReactionType>
  }

  /** This object represents reaction changes on a message with anonymous reactions. */
  export interface MessageReactionCountUpdated {
    /** The chat containing the message */
    chat: Types.Chat
    /** Unique message identifier inside the chat */
    message_id: number
    /** Date of the change in Unix time */
    date: number
    /** List of reactions that are present on the message */
    reactions: Array<Types.ReactionCount>
  }

  /** This object represents a forum topic. */
  export interface ForumTopic {
    /** Unique identifier of the forum topic */
    message_thread_id: number
    /** Name of the topic */
    name: string
    /** Color of the topic icon in RGB format */
    icon_color: number
    /** Unique identifier of the custom emoji shown as the topic icon */
    icon_custom_emoji_id?: string | undefined
    /** _True_, if the name of the topic wasn't specified explicitly by its creator and likely needs to be changed by the bot */
    is_name_implicit?: true | undefined
  }

  /** This object describes the background of a gift. */
  export interface GiftBackground {
    /** Center color of the background in RGB format */
    center_color: number
    /** Edge color of the background in RGB format */
    edge_color: number
    /** Text color of the background in RGB format */
    text_color: number
  }

  /** This object represents a gift that can be sent by the bot. */
  export interface Gift {
    /** Unique identifier of the gift */
    id: string
    /** The sticker that represents the gift */
    sticker: Types.Sticker
    /** The number of Telegram Stars that must be paid to send the sticker */
    star_count: number
    /** The number of Telegram Stars that must be paid to upgrade the gift to a unique one */
    upgrade_star_count?: number | undefined
    /** _True_, if the gift can only be purchased by Telegram Premium subscribers */
    is_premium?: true | undefined
    /** _True_, if the gift can be used (after being upgraded) to customize a user's appearance */
    has_colors?: true | undefined
    /** The total number of gifts of this type that can be sent by all users; for limited gifts only */
    total_count?: number | undefined
    /** The number of remaining gifts of this type that can be sent by all users; for limited gifts only */
    remaining_count?: number | undefined
    /** The total number of gifts of this type that can be sent by the bot; for limited gifts only */
    personal_total_count?: number | undefined
    /** The number of remaining gifts of this type that can be sent by the bot; for limited gifts only */
    personal_remaining_count?: number | undefined
    /** Background of the gift */
    background?: Types.GiftBackground | undefined
    /** The total number of different unique gifts that can be obtained by upgrading the gift */
    unique_gift_variant_count?: number | undefined
    /** Information about the chat that published the gift */
    publisher_chat?: Types.Chat | undefined
  }

  /** This object represents a list of gifts. */
  export interface Gifts {
    /** The list of gifts */
    gifts: Array<Types.Gift>
  }

  /** This object describes the model of a unique gift. */
  export interface UniqueGiftModel {
    /** Name of the model */
    name: string
    /** The sticker that represents the unique gift */
    sticker: Types.Sticker
    /** The number of unique gifts that receive this model for every 1000 gift upgrades. Always 0 for crafted gifts. */
    rarity_per_mille: number
    /** Rarity of the model if it is a crafted model. Currently, can be “uncommon”, “rare”, “epic”, or “legendary”. */
    rarity?: 'uncommon' | 'rare' | 'epic' | 'legendary' | undefined
  }

  /** This object describes the symbol shown on the pattern of a unique gift. */
  export interface UniqueGiftSymbol {
    /** Name of the symbol */
    name: string
    /** The sticker that represents the unique gift */
    sticker: Types.Sticker
    /** The number of unique gifts that receive this symbol for every 1000 gifts upgraded */
    rarity_per_mille: number
  }

  /** This object describes the colors of the backdrop of a unique gift. */
  export interface UniqueGiftBackdropColors {
    /** The color in the center of the backdrop in RGB format */
    center_color: number
    /** The color on the edges of the backdrop in RGB format */
    edge_color: number
    /** The color to be applied to the symbol in RGB format */
    symbol_color: number
    /** The color for the text on the backdrop in RGB format */
    text_color: number
  }

  /** This object describes the backdrop of a unique gift. */
  export interface UniqueGiftBackdrop {
    /** Name of the backdrop */
    name: string
    /** Colors of the backdrop */
    colors: Types.UniqueGiftBackdropColors
    /** The number of unique gifts that receive this backdrop for every 1000 gifts upgraded */
    rarity_per_mille: number
  }

  /** This object contains information about the color scheme for a user's name, message replies and link previews based on a unique gift. */
  export interface UniqueGiftColors {
    /** Custom emoji identifier of the unique gift's model */
    model_custom_emoji_id: string
    /** Custom emoji identifier of the unique gift's symbol */
    symbol_custom_emoji_id: string
    /** Main color used in light themes; RGB format */
    light_theme_main_color: number
    /** List of 1-3 additional colors used in light themes; RGB format */
    light_theme_other_colors: Array<number>
    /** Main color used in dark themes; RGB format */
    dark_theme_main_color: number
    /** List of 1-3 additional colors used in dark themes; RGB format */
    dark_theme_other_colors: Array<number>
  }

  /** This object describes a unique gift that was upgraded from a regular gift. */
  export interface UniqueGift {
    /** Identifier of the regular gift from which the gift was upgraded */
    gift_id: string
    /** Human-readable name of the regular gift from which this unique gift was upgraded */
    base_name: string
    /** Unique name of the gift. This name can be used in `https://t.me/nft/...` links and story areas. */
    name: string
    /** Unique number of the upgraded gift among gifts upgraded from the same regular gift */
    number: number
    /** Model of the gift */
    model: Types.UniqueGiftModel
    /** Symbol of the gift */
    symbol: Types.UniqueGiftSymbol
    /** Backdrop of the gift */
    backdrop: Types.UniqueGiftBackdrop
    /** _True_, if the original regular gift was exclusively purchasable by Telegram Premium subscribers */
    is_premium?: true | undefined
    /** _True_, if the gift was used to craft another gift and isn't available anymore */
    is_burned?: true | undefined
    /** _True_, if the gift is assigned from the TON blockchain and can't be resold or transferred in Telegram */
    is_from_blockchain?: true | undefined
    /** The color scheme that can be used by the gift's owner for the chat's name, replies to messages and link previews; for business account gifts and gifts that are currently on sale only */
    colors?: Types.UniqueGiftColors | undefined
    /** Information about the chat that published the gift */
    publisher_chat?: Types.Chat | undefined
  }

  /** Describes a service message about a regular gift that was sent or received. */
  export interface GiftInfo {
    /** Information about the gift */
    gift: Types.Gift
    /** Unique identifier of the received gift for the bot; only present for gifts received on behalf of business accounts */
    owned_gift_id?: string | undefined
    /** Number of Telegram Stars that can be claimed by the receiver by converting the gift; omitted if conversion to Telegram Stars is impossible */
    convert_star_count?: number | undefined
    /** Number of Telegram Stars that were prepaid for the ability to upgrade the gift */
    prepaid_upgrade_star_count?: number | undefined
    /** _True_, if the gift's upgrade was purchased after the gift was sent */
    is_upgrade_separate?: true | undefined
    /** _True_, if the gift can be upgraded to a unique gift */
    can_be_upgraded?: true | undefined
    /** Text of the message that was added to the gift */
    text?: string | undefined
    /** Special entities that appear in the text */
    entities?: Array<Types.MessageEntity> | undefined
    /** _True_, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them */
    is_private?: true | undefined
    /** Unique number reserved for this gift when upgraded. See the _number_ field in [UniqueGift](https://core.telegram.org/bots/api#uniquegift). */
    unique_gift_number?: number | undefined
  }

  /** Describes a service message about a unique gift that was sent or received. */
  export interface UniqueGiftInfo {
    /** Information about the gift */
    gift: Types.UniqueGift
    /** Origin of the gift. Currently, either “upgrade” for gifts upgraded from regular gifts, “transfer” for gifts transferred from other users or channels, “resale” for gifts bought from other users, “gifted\_upgrade” for upgrades purchased after the gift was sent, or “offer” for gifts bought or sold through gift purchase offers. */
    origin: 'upgrade' | 'transfer' | 'resale' | 'gifted_upgrade' | 'offer'
    /** Text of the message that was added to the gift */
    text?: string | undefined
    /** Special entities that appear in the text */
    entities?: Array<Types.MessageEntity> | undefined
    /** _True_, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them */
    is_private?: true | undefined
    /** For gifts bought from other users, the currency in which the payment for the gift was done. Currently, one of “XTR” for Telegram Stars or “TON” for TON grams. */
    last_resale_currency?: 'XTR' | 'TON' | undefined
    /** For gifts bought from other users, the price paid for the gift in either Telegram Stars or nanograms */
    last_resale_amount?: number | undefined
    /** Unique identifier of the received gift for the bot; only present for gifts received on behalf of business accounts */
    owned_gift_id?: string | undefined
    /** Number of Telegram Stars that must be paid to transfer the gift; omitted if the bot cannot transfer the gift */
    transfer_star_count?: number | undefined
    /** Point in time (Unix timestamp) when the gift can be transferred. If it is in the past, then the gift can be transferred now. */
    next_transfer_date?: number | undefined
  }

  /**
   * This object describes a gift received and owned by a user or a chat. Currently, it can be one of
   *
   * -   [OwnedGiftRegular](https://core.telegram.org/bots/api#ownedgiftregular)
   * -   [OwnedGiftUnique](https://core.telegram.org/bots/api#ownedgiftunique)
   */
  export type OwnedGift = Types.OwnedGiftRegular | Types.OwnedGiftUnique

  /** Describes a regular gift owned by a user or a chat. */
  export interface OwnedGiftRegular {
    /** Type of the gift, always “regular” */
    type: 'regular'
    /** Information about the regular gift */
    gift: Types.Gift
    /** Unique identifier of the gift for the bot; for gifts received on behalf of business accounts only */
    owned_gift_id?: string | undefined
    /** Sender of the gift if it is a known user */
    sender_user?: Types.User | undefined
    /** Date the gift was sent in Unix time */
    send_date: number
    /** Text of the message that was added to the gift */
    text?: string | undefined
    /** Special entities that appear in the text */
    entities?: Array<Types.MessageEntity> | undefined
    /** _True_, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them */
    is_private?: true | undefined
    /** _True_, if the gift is displayed on the account's profile page; for gifts received on behalf of business accounts only */
    is_saved?: true | undefined
    /** _True_, if the gift can be upgraded to a unique gift; for gifts received on behalf of business accounts only */
    can_be_upgraded?: true | undefined
    /** _True_, if the gift was refunded and isn't available anymore */
    was_refunded?: true | undefined
    /** Number of Telegram Stars that can be claimed by the receiver instead of the gift; omitted if the gift cannot be converted to Telegram Stars; for gifts received on behalf of business accounts only */
    convert_star_count?: number | undefined
    /** Number of Telegram Stars that were paid for the ability to upgrade the gift */
    prepaid_upgrade_star_count?: number | undefined
    /** _True_, if the gift's upgrade was purchased after the gift was sent; for gifts received on behalf of business accounts only */
    is_upgrade_separate?: true | undefined
    /** Unique number reserved for this gift when upgraded. See the _number_ field in [UniqueGift](https://core.telegram.org/bots/api#uniquegift). */
    unique_gift_number?: number | undefined
  }

  /** Describes a unique gift received and owned by a user or a chat. */
  export interface OwnedGiftUnique {
    /** Type of the gift, always “unique” */
    type: 'unique'
    /** Information about the unique gift */
    gift: Types.UniqueGift
    /** Unique identifier of the received gift for the bot; for gifts received on behalf of business accounts only */
    owned_gift_id?: string | undefined
    /** Sender of the gift if it is a known user */
    sender_user?: Types.User | undefined
    /** Date the gift was sent in Unix time */
    send_date: number
    /** _True_, if the gift is displayed on the account's profile page; for gifts received on behalf of business accounts only */
    is_saved?: true | undefined
    /** _True_, if the gift can be transferred to another owner; for gifts received on behalf of business accounts only */
    can_be_transferred?: true | undefined
    /** Number of Telegram Stars that must be paid to transfer the gift; omitted if the bot cannot transfer the gift */
    transfer_star_count?: number | undefined
    /** Point in time (Unix timestamp) when the gift can be transferred. If it is in the past, then the gift can be transferred now. */
    next_transfer_date?: number | undefined
  }

  /** Contains the list of gifts received and owned by a user or a chat. */
  export interface OwnedGifts {
    /** The total number of gifts owned by the user or the chat */
    total_count: number
    /** The list of gifts */
    gifts: Array<Types.OwnedGift>
    /** Offset for the next request. If empty, then there are no more results. */
    next_offset?: string | undefined
  }

  /** This object describes the access settings of a bot. */
  export interface BotAccessSettings {
    /** _True_, if only selected users can access the bot. The bot's owner can always access it. */
    is_access_restricted: boolean
    /** The list of other users who have access to the bot if the access is restricted */
    added_users?: Array<Types.User> | undefined
  }

  /** This object describes the types of gifts that can be gifted to a user or a chat. */
  export interface AcceptedGiftTypes {
    /** _True_, if unlimited regular gifts are accepted */
    unlimited_gifts: boolean
    /** _True_, if limited regular gifts are accepted */
    limited_gifts: boolean
    /** _True_, if unique gifts or gifts that can be upgraded to unique for free are accepted */
    unique_gifts: boolean
    /** _True_, if a Telegram Premium subscription is accepted */
    premium_subscription: boolean
    /** _True_, if transfers of unique gifts from channels are accepted */
    gifts_from_channels: boolean
  }

  /** Describes an amount of Telegram Stars. */
  export interface StarAmount {
    /** Integer amount of Telegram Stars, rounded to 0; can be negative */
    amount: number
    /** The number of 1/1000000000 shares of Telegram Stars; from -999999999 to 999999999; can be negative if and only if _amount_ is non-positive */
    nanostar_amount?: number | undefined
  }

  /** This object represents a bot command. */
  export interface BotCommand {
    /** Text of the command; 1-32 characters. Can contain only lowercase English letters, digits and underscores. */
    command: string
    /** Description of the command; 1-256 characters */
    description: string
    /** _True_, if the command sends an ephemeral message, which can be seen only by the sender of the message and the bot */
    is_ephemeral?: boolean | undefined
  }

  /**
   * This object represents the scope to which bot commands are applied. Currently, the following 7 scopes are supported:
   *
   * -   [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault)
   * -   [BotCommandScopeAllPrivateChats](https://core.telegram.org/bots/api#botcommandscopeallprivatechats)
   * -   [BotCommandScopeAllGroupChats](https://core.telegram.org/bots/api#botcommandscopeallgroupchats)
   * -   [BotCommandScopeAllChatAdministrators](https://core.telegram.org/bots/api#botcommandscopeallchatadministrators)
   * -   [BotCommandScopeChat](https://core.telegram.org/bots/api#botcommandscopechat)
   * -   [BotCommandScopeChatAdministrators](https://core.telegram.org/bots/api#botcommandscopechatadministrators)
   * -   [BotCommandScopeChatMember](https://core.telegram.org/bots/api#botcommandscopechatmember)
   */
  export type BotCommandScope = Types.BotCommandScopeDefault | Types.BotCommandScopeAllPrivateChats | Types.BotCommandScopeAllGroupChats | Types.BotCommandScopeAllChatAdministrators | Types.BotCommandScopeChat | Types.BotCommandScopeChatAdministrators | Types.BotCommandScopeChatMember

  /** Represents the default [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands. Default commands are used if no commands with a [narrower scope](https://core.telegram.org/bots/api#determining-list-of-commands) are specified for the user. */
  export interface BotCommandScopeDefault {
    /** Scope type, must be _default_ */
    type: 'default'
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering all private chats. */
  export interface BotCommandScopeAllPrivateChats {
    /** Scope type, must be _all\_private\_chats_ */
    type: 'all_private_chats'
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering all group and supergroup chats. */
  export interface BotCommandScopeAllGroupChats {
    /** Scope type, must be _all\_group\_chats_ */
    type: 'all_group_chats'
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering all group and supergroup chat administrators. */
  export interface BotCommandScopeAllChatAdministrators {
    /** Scope type, must be _all\_chat\_administrators_ */
    type: 'all_chat_administrators'
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering a specific chat. */
  export interface BotCommandScopeChat {
    /** Scope type, must be _chat_ */
    type: 'chat'
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported. */
    chat_id: number | string
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering all administrators of a specific group or supergroup chat. */
  export interface BotCommandScopeChatAdministrators {
    /** Scope type, must be _chat\_administrators_ */
    type: 'chat_administrators'
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported. */
    chat_id: number | string
  }

  /** Represents the [scope](https://core.telegram.org/bots/api#botcommandscope) of bot commands, covering a specific member of a group or supergroup chat. */
  export interface BotCommandScopeChatMember {
    /** Scope type, must be _chat\_member_ */
    type: 'chat_member'
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported. */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
  }

  /** This object represents the bot's name. */
  export interface BotName {
    /** The bot's name */
    name: string
  }

  /** This object represents the bot's description. */
  export interface BotDescription {
    /** The bot's description */
    description: string
  }

  /** This object represents the bot's short description. */
  export interface BotShortDescription {
    /** The bot's short description */
    short_description: string
  }

  /**
   * This object describes the bot's menu button in a private chat. It should be one of
   *
   * -   [MenuButtonCommands](https://core.telegram.org/bots/api#menubuttoncommands)
   * -   [MenuButtonWebApp](https://core.telegram.org/bots/api#menubuttonwebapp)
   * -   [MenuButtonDefault](https://core.telegram.org/bots/api#menubuttondefault)
   *
   * If a menu button other than [MenuButtonDefault](https://core.telegram.org/bots/api#menubuttondefault) is set for a private chat, then it is applied in the chat. Otherwise the default menu button is applied. By default, the menu button opens the list of bot commands.
   */
  export type MenuButton = Types.MenuButtonCommands | Types.MenuButtonWebApp | Types.MenuButtonDefault

  /** Represents a menu button, which opens the bot's list of commands. */
  export interface MenuButtonCommands {
    /** Type of the button, must be _commands_ */
    type: 'commands'
  }

  /** Represents a menu button, which launches a [Web App](https://core.telegram.org/bots/webapps). */
  export interface MenuButtonWebApp {
    /** Type of the button, must be _web\_app_ */
    type: 'web_app'
    /** Text on the button */
    text: string
    /** Description of the Web App that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method [answerWebAppQuery](https://core.telegram.org/bots/api#answerwebappquery). Alternatively, a `t.me` link to a Web App of the bot can be specified in the object instead of the Web App's URL, in which case the Web App will be opened as if the user pressed the link. */
    web_app: Types.WebAppInfo
  }

  /** Describes that no specific value for the menu button was set. */
  export interface MenuButtonDefault {
    /** Type of the button, must be _default_ */
    type: 'default'
  }

  /**
   * This object describes the source of a chat boost. It can be one of
   *
   * -   [ChatBoostSourcePremium](https://core.telegram.org/bots/api#chatboostsourcepremium)
   * -   [ChatBoostSourceGiftCode](https://core.telegram.org/bots/api#chatboostsourcegiftcode)
   * -   [ChatBoostSourceGiveaway](https://core.telegram.org/bots/api#chatboostsourcegiveaway)
   */
  export type ChatBoostSource = Types.ChatBoostSourcePremium | Types.ChatBoostSourceGiftCode | Types.ChatBoostSourceGiveaway

  /** The boost was obtained by subscribing to Telegram Premium or by gifting a Telegram Premium subscription to another user. */
  export interface ChatBoostSourcePremium {
    /** Source of the boost, always “premium” */
    source: 'premium'
    /** User that boosted the chat */
    user: Types.User
  }

  /** The boost was obtained by the creation of Telegram Premium gift codes to boost a chat. Each such code boosts the chat 4 times for the duration of the corresponding Telegram Premium subscription. */
  export interface ChatBoostSourceGiftCode {
    /** Source of the boost, always “gift\_code” */
    source: 'gift_code'
    /** User for whom the gift code was created */
    user: Types.User
  }

  /** The boost was obtained by the creation of a Telegram Premium or a Telegram Star giveaway. This boosts the chat 4 times for the duration of the corresponding Telegram Premium subscription for Telegram Premium giveaways and _prize\_star\_count_ / 500 times for one year for Telegram Star giveaways. */
  export interface ChatBoostSourceGiveaway {
    /** Source of the boost, always “giveaway” */
    source: 'giveaway'
    /** Identifier of a message in the chat with the giveaway; the message could have been deleted already. May be 0 if the message isn't sent yet. */
    giveaway_message_id: number
    /** User that won the prize in the giveaway if any; for Telegram Premium giveaways only */
    user?: Types.User | undefined
    /** The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only */
    prize_star_count?: number | undefined
    /** _True_, if the giveaway was completed, but there was no user to win the prize */
    is_unclaimed?: true | undefined
  }

  /** This object contains information about a chat boost. */
  export interface ChatBoost {
    /** Unique identifier of the boost */
    boost_id: string
    /** Point in time (Unix timestamp) when the chat was boosted */
    add_date: number
    /** Point in time (Unix timestamp) when the boost will automatically expire, unless the booster's Telegram Premium subscription is prolonged */
    expiration_date: number
    /** Source of the added boost */
    source: Types.ChatBoostSource
  }

  /** This object represents a boost added to a chat or changed. */
  export interface ChatBoostUpdated {
    /** Chat which was boosted */
    chat: Types.Chat
    /** Information about the chat boost */
    boost: Types.ChatBoost
  }

  /** This object represents a boost removed from a chat. */
  export interface ChatBoostRemoved {
    /** Chat which was boosted */
    chat: Types.Chat
    /** Unique identifier of the boost */
    boost_id: string
    /** Point in time (Unix timestamp) when the boost was removed */
    remove_date: number
    /** Source of the removed boost */
    source: Types.ChatBoostSource
  }

  /** Describes a service message about the chat owner leaving the chat. */
  export interface ChatOwnerLeft {
    /** The user who will become the new owner of the chat if the previous owner does not return to the chat */
    new_owner?: Types.User | undefined
  }

  /** Describes a service message about an ownership change in the chat. */
  export interface ChatOwnerChanged {
    /** The new owner of the chat */
    new_owner: Types.User
  }

  /** This object represents a list of boosts added to a chat by a user. */
  export interface UserChatBoosts {
    /** The list of boosts added to the chat by the user */
    boosts: Array<Types.ChatBoost>
  }

  /** Represents the rights of a business bot. */
  export interface BusinessBotRights {
    /** _True_, if the bot can send and edit messages in the private chats that had incoming messages in the last 24 hours */
    can_reply?: true | undefined
    /** _True_, if the bot can mark incoming private messages as read */
    can_read_messages?: true | undefined
    /** _True_, if the bot can delete messages sent by the bot */
    can_delete_sent_messages?: true | undefined
    /** _True_, if the bot can delete all private messages in managed chats */
    can_delete_all_messages?: true | undefined
    /** _True_, if the bot can edit the first and last name of the business account */
    can_edit_name?: true | undefined
    /** _True_, if the bot can edit the bio of the business account */
    can_edit_bio?: true | undefined
    /** _True_, if the bot can edit the profile photo of the business account */
    can_edit_profile_photo?: true | undefined
    /** _True_, if the bot can edit the username of the business account */
    can_edit_username?: true | undefined
    /** _True_, if the bot can change the privacy settings pertaining to gifts for the business account */
    can_change_gift_settings?: true | undefined
    /** _True_, if the bot can view gifts and the amount of Telegram Stars owned by the business account */
    can_view_gifts_and_stars?: true | undefined
    /** _True_, if the bot can convert regular gifts owned by the business account to Telegram Stars */
    can_convert_gifts_to_stars?: true | undefined
    /** _True_, if the bot can transfer and upgrade gifts owned by the business account */
    can_transfer_and_upgrade_gifts?: true | undefined
    /** _True_, if the bot can transfer Telegram Stars received by the business account to its own account, or use them to upgrade and transfer gifts */
    can_transfer_stars?: true | undefined
    /** _True_, if the bot can post, edit and delete stories on behalf of the business account */
    can_manage_stories?: true | undefined
  }

  /** Describes the connection of the bot with a business account. */
  export interface BusinessConnection {
    /** Unique identifier of the business connection */
    id: string
    /** Business account user that created the business connection */
    user: Types.User
    /** Identifier of a private chat with the user who created the business connection. */
    user_chat_id: number
    /** Date the connection was established in Unix time */
    date: number
    /** Rights of the business bot */
    rights?: Types.BusinessBotRights | undefined
    /** _True_, if the connection is active */
    is_enabled: boolean
  }

  /** This object is received when messages are deleted from a connected business account. */
  export interface BusinessMessagesDeleted {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Information about a chat in the business account. The bot may not have access to the chat or the corresponding user. */
    chat: Types.Chat
    /** The list of identifiers of deleted messages in the chat of the business account */
    message_ids: Array<number>
  }

  /** Describes an inline message sent by a [Web App](https://core.telegram.org/bots/webapps) on behalf of a user. */
  export interface SentWebAppMessage {
    /** Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api#inlinekeyboardmarkup) attached to the message. */
    inline_message_id?: string | undefined
  }

  /** Describes an inline message sent by a guest bot. */
  export interface SentGuestMessage {
    /** Identifier of the sent inline message */
    inline_message_id: string
  }

  /** Describes an inline message to be sent by a user of a Mini App. */
  export interface PreparedInlineMessage {
    /** Unique identifier of the prepared message */
    id: string
    /** Expiration date of the prepared message, in Unix time. Expired prepared messages can no longer be used. */
    expiration_date: number
  }

  /** Describes a keyboard button to be used by a user of a Mini App. */
  export interface PreparedKeyboardButton {
    /** Unique identifier of the keyboard button */
    id: string
  }

  /** Describes why a request was unsuccessful. */
  export interface ResponseParameters {
    /** The group has been migrated to a supergroup with the specified identifier. */
    migrate_to_chat_id?: number | undefined
    /** In case of exceeding flood control, the number of seconds left to wait before the request can be repeated */
    retry_after?: number | undefined
  }

  /**
   * This object represents the content of a media message to be sent. It should be one of
   *
   * -   [InputMediaAnimation](https://core.telegram.org/bots/api#inputmediaanimation)
   * -   [InputMediaAudio](https://core.telegram.org/bots/api#inputmediaaudio)
   * -   [InputMediaDocument](https://core.telegram.org/bots/api#inputmediadocument)
   * -   [InputMediaLivePhoto](https://core.telegram.org/bots/api#inputmedialivephoto)
   * -   [InputMediaPhoto](https://core.telegram.org/bots/api#inputmediaphoto)
   * -   [InputMediaVideo](https://core.telegram.org/bots/api#inputmediavideo)
   */
  export type InputMedia = Types.InputMediaAnimation | Types.InputMediaAudio | Types.InputMediaDocument | Types.InputMediaLivePhoto | Types.InputMediaPhoto | Types.InputMediaVideo

  /** Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent. */
  export interface InputMediaAnimation {
    /** Type of the media, must be _animation_ */
    type: 'animation'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: string | undefined
    /** Caption of the animation to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Animation width */
    width?: number | undefined
    /** Animation height */
    height?: number | undefined
    /** Animation duration in seconds */
    duration?: number | undefined
    /** Pass _True_ if the animation needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
  }

  /** Represents an audio file to be treated as music to be sent. */
  export interface InputMediaAudio {
    /** Type of the media, must be _audio_ */
    type: 'audio'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: string | undefined
    /** Caption of the audio to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Duration of the audio in seconds */
    duration?: number | undefined
    /** Performer of the audio */
    performer?: string | undefined
    /** Title of the audio */
    title?: string | undefined
  }

  /** Represents a general file to be sent. */
  export interface InputMediaDocument {
    /** Type of the media, must be _document_ */
    type: 'document'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: string | undefined
    /** Caption of the document to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always _True_, if the document is sent as part of an album. */
    disable_content_type_detection?: boolean | undefined
  }

  /** Represents an HTTP link to be sent. */
  export interface InputMediaLink {
    /** Type of the media, must be _link_ */
    type: string
    /** HTTP URL of the link */
    url: string
  }

  /** Represents a live photo to be sent. */
  export interface InputMediaLivePhoto {
    /** Type of the media, must be _live\_photo_ */
    type: string
    /** Video of the live photo to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended) or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    media: string
    /** The static photo to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended) or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    photo: string
    /** Caption of the live photo to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the live photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the live photo needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
  }

  /** Represents a location to be sent. */
  export interface InputMediaLocation {
    /** Type of the media, must be _location_ */
    type: string
    /** Latitude of the location */
    latitude: number
    /** Longitude of the location */
    longitude: number
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
  }

  /** Represents a photo to be sent. */
  export interface InputMediaPhoto {
    /** Type of the media, must be _photo_ */
    type: 'photo'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Caption of the photo to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the photo needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
  }

  /** Represents a sticker file to be sent. */
  export interface InputMediaSticker {
    /** Type of the media, must be _sticker_ */
    type: string
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a .WEBP sticker from the Internet, or pass “attach://<file\_attach\_name>” to upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Emoji associated with the sticker; only for just uploaded stickers */
    emoji?: string | undefined
  }

  /** Represents a venue to be sent. */
  export interface InputMediaVenue {
    /** Type of the media, must be _venue_ */
    type: string
    /** Latitude of the location */
    latitude: number
    /** Longitude of the location */
    longitude: number
    /** Name of the venue */
    title: string
    /** Address of the venue */
    address: string
    /** Foursquare identifier of the venue */
    foursquare_id?: string | undefined
    /** Foursquare type of the venue, if known. (For example, “arts\_entertainment/default”, “arts\_entertainment/aquarium” or “food/icecream”.) */
    foursquare_type?: string | undefined
    /** Google Places identifier of the venue */
    google_place_id?: string | undefined
    /** Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).) */
    google_place_type?: string | undefined
  }

  /** Represents a video to be sent. */
  export interface InputMediaVideo {
    /** Type of the media, must be _video_ */
    type: 'video'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: string | undefined
    /** Cover for the video in the message. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    cover?: string | undefined
    /** Start timestamp for the video in the message */
    start_timestamp?: number | undefined
    /** Caption of the video to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Video width */
    width?: number | undefined
    /** Video height */
    height?: number | undefined
    /** Video duration in seconds */
    duration?: number | undefined
    /** Pass _True_ if the uploaded video is suitable for streaming */
    supports_streaming?: boolean | undefined
    /** Pass _True_ if the video needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
  }

  /** Represents a voice message file to be sent. */
  export interface InputMediaVoiceNote {
    /** Type of the media, must be _voice\_note_ */
    type: string
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Caption of the voice message to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Duration of the voice message in seconds */
    duration?: number | undefined
  }

  /**
   * This object describes the paid media to be sent. Currently, it can be one of
   *
   * -   [InputPaidMediaLivePhoto](https://core.telegram.org/bots/api#inputpaidmedialivephoto)
   * -   [InputPaidMediaPhoto](https://core.telegram.org/bots/api#inputpaidmediaphoto)
   * -   [InputPaidMediaVideo](https://core.telegram.org/bots/api#inputpaidmediavideo)
   */
  export type InputPaidMedia = Types.InputPaidMediaLivePhoto | Types.InputPaidMediaPhoto | Types.InputPaidMediaVideo

  /** The paid media to send is a live photo. */
  export interface InputPaidMediaLivePhoto {
    /** Type of the media, must be _live\_photo_ */
    type: string
    /** Video of the live photo to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended) or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    media: string
    /** The static photo to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended) or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    photo: string
  }

  /** The paid media to send is a photo. */
  export interface InputPaidMediaPhoto {
    /** Type of the media, must be _photo_ */
    type: 'photo'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
  }

  /** The paid media to send is a video. */
  export interface InputPaidMediaVideo {
    /** Type of the media, must be _video_ */
    type: 'video'
    /** File to send. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    media: string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: string | undefined
    /** Cover for the video in the message. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    cover?: string | undefined
    /** Start timestamp for the video in the message */
    start_timestamp?: number | undefined
    /** Video width */
    width?: number | undefined
    /** Video height */
    height?: number | undefined
    /** Video duration in seconds */
    duration?: number | undefined
    /** Pass _True_ if the uploaded video is suitable for streaming */
    supports_streaming?: boolean | undefined
  }

  /**
   * This object describes a profile photo to set. Currently, it can be one of
   *
   * -   [InputProfilePhotoStatic](https://core.telegram.org/bots/api#inputprofilephotostatic)
   * -   [InputProfilePhotoAnimated](https://core.telegram.org/bots/api#inputprofilephotoanimated)
   */
  export type InputProfilePhoto = Types.InputProfilePhotoStatic | Types.InputProfilePhotoAnimated

  /** A static profile photo in the .JPG format. */
  export interface InputProfilePhotoStatic {
    /** Type of the profile photo, must be _static_ */
    type: 'static'
    /** The static profile photo. Profile photos can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the photo was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    photo: string
  }

  /** An animated profile photo in the MPEG4 format. */
  export interface InputProfilePhotoAnimated {
    /** Type of the profile photo, must be _animated_ */
    type: 'animated'
    /** The animated profile photo. Profile photos can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the photo was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    animation: string
    /** Timestamp in seconds of the frame that will be used as the static profile photo. Defaults to 0.0. */
    main_frame_timestamp?: number | undefined
  }

  /**
   * This object describes the content of a story to post. Currently, it can be one of
   *
   * -   [InputStoryContentPhoto](https://core.telegram.org/bots/api#inputstorycontentphoto)
   * -   [InputStoryContentVideo](https://core.telegram.org/bots/api#inputstorycontentvideo)
   */
  export type InputStoryContent = Types.InputStoryContentPhoto | Types.InputStoryContentVideo

  /** Describes a photo to post as a story. */
  export interface InputStoryContentPhoto {
    /** Type of the content, must be _photo_ */
    type: 'photo'
    /** The photo to post as a story. The photo must be of the size 1080x1920 and must not exceed 10 MB. The photo can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the photo was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    photo: string
  }

  /** Describes a video to post as a story. */
  export interface InputStoryContentVideo {
    /** Type of the content, must be _video_ */
    type: 'video'
    /** The video to post as a story. The video must be of the size 720x1280, streamable, encoded with H.265 codec, with key frames added each second in the MPEG4 format, and must not exceed 30 MB. The video can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the video was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    video: string
    /** Precise duration of the video in seconds; 0-60 */
    duration?: number | undefined
    /** Timestamp in seconds of the frame that will be used as the static cover for the story. Defaults to 0.0. */
    cover_frame_timestamp?: number | undefined
    /** Pass _True_ if the video has no sound */
    is_animation?: boolean | undefined
  }

  /** This object represents a sticker. */
  export interface Sticker {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** Type of the sticker, currently one of “regular”, “mask”, “custom\_emoji”. The type of the sticker is independent from its format, which is determined by the fields _is\_animated_ and _is\_video_. */
    type: 'regular' | 'mask' | 'custom_emoji'
    /** Sticker width */
    width: number
    /** Sticker height */
    height: number
    /** _True_, if the sticker is [animated](https://telegram.org/blog/animated-stickers) */
    is_animated: boolean
    /** _True_, if the sticker is a [video sticker](https://telegram.org/blog/video-stickers-better-reactions) */
    is_video: boolean
    /** Sticker thumbnail in the .WEBP or .JPG format */
    thumbnail?: Types.PhotoSize | undefined
    /** Emoji associated with the sticker */
    emoji?: string | undefined
    /** Name of the sticker set to which the sticker belongs */
    set_name?: string | undefined
    /** For premium regular stickers, premium animation for the sticker */
    premium_animation?: Types.File | undefined
    /** For mask stickers, the position where the mask should be placed */
    mask_position?: Types.MaskPosition | undefined
    /** For custom emoji stickers, unique identifier of the custom emoji */
    custom_emoji_id?: string | undefined
    /** _True_, if the sticker must be repainted to a text color in messages, the color of the Telegram Premium badge in emoji status, white color on chat photos, or another appropriate color in other places */
    needs_repainting?: true | undefined
    /** File size in bytes */
    file_size?: number | undefined
  }

  /** This object represents a sticker set. */
  export interface StickerSet {
    /** Sticker set name */
    name: string
    /** Sticker set title */
    title: string
    /** Type of stickers in the set, currently one of “regular”, “mask”, “custom\_emoji” */
    sticker_type: 'regular' | 'mask' | 'custom_emoji'
    /** List of all set stickers */
    stickers: Array<Types.Sticker>
    /** Sticker set thumbnail in the .WEBP, .TGS, or .WEBM format */
    thumbnail?: Types.PhotoSize | undefined
  }

  /** This object describes the position on faces where a mask should be placed by default. */
  export interface MaskPosition {
    /** The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”. */
    point: 'forehead' | 'eyes' | 'mouth' | 'chin'
    /** Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place the mask just to the left of the default mask position. */
    x_shift: number
    /** Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position. */
    y_shift: number
    /** Mask scaling coefficient. For example, 2.0 means double size. */
    scale: number
  }

  /** This object describes a sticker to be added to a sticker set. */
  export interface InputSticker {
    /** The added sticker. Pass a _file\_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new file using multipart/form-data under <file\_attach\_name> name. Animated and video stickers can't be uploaded via HTTP URL. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    sticker: string
    /** Format of the added sticker, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, “video” for a **.WEBM** video */
    format: 'static' | 'animated' | 'video'
    /** List of 1-20 emoji associated with the sticker */
    emoji_list: Array<string>
    /** Position where the mask should be placed on faces. For “mask” stickers only. */
    mask_position?: Types.MaskPosition | undefined
    /** List of 0-20 search keywords for the sticker with a total length of up to 64 characters. For “regular” and “custom\_emoji” stickers only. */
    keywords?: Array<string> | undefined
  }

  /** Rich formatted message. */
  export interface RichMessage {
    /** Content of the message */
    blocks: Array<Types.RichBlock>
    /** _True_, if the rich message must be shown right-to-left */
    is_rtl?: boolean | undefined
  }

  /** Describes a rich message to be sent. Exactly **one** of the fields _html_, _markdown_, or _blocks_ must be used. */
  export interface InputRichMessage {
    /** Content of the rich message to send described as a list of blocks */
    blocks?: Array<Types.InputRichBlock> | undefined
    /** Content of the rich message to send described using HTML formatting. See [rich message formatting options](https://core.telegram.org/bots/api#rich-message-formatting-options) for more details. Use the _media_ field to specify the media used in the message. */
    html?: string | undefined
    /** Content of the rich message to send described using Markdown formatting. See [rich message formatting options](https://core.telegram.org/bots/api#rich-message-formatting-options) for more details. Use the _media_ field to specify the media used in the message. */
    markdown?: string | undefined
    /** List of media that are specified in the _markdown_ or _html_ fields using `tg://photo?id=`, `tg://video?id=`, `tg://document?id=`, and `tg://audio?id=` links */
    media?: Array<Types.InputRichMessageMedia> | undefined
    /** Pass _True_ if the rich message must be shown right-to-left */
    is_rtl?: boolean | undefined
    /** Pass _True_ to skip automatic detection of entities (e.g., URLs, email addresses, username mentions, hashtags, cashtags, bot commands, or phone numbers) in the text */
    skip_entity_detection?: boolean | undefined
  }

  /** Describes a media element embedded in an outgoing rich message. */
  export interface InputRichMessageMedia {
    /** Unique identifier of the media used in a `tg://photo?id=`, `tg://video?id=`, `tg://document?id=`, or `tg://audio?id=` link. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed. */
    id: string
    /** The media to be sent. Everything except the media itself and its properties is ignored. */
    media: Types.InputMediaAnimation | Types.InputMediaAudio | Types.InputMediaDocument | Types.InputMediaPhoto | Types.InputMediaVideo | Types.InputMediaVoiceNote
  }

  /** This object represents a button in a [RichMessage](https://core.telegram.org/bots/api#richmessage). Exactly one of the fields other than _text_ and _style_ must be used to specify the type of the button. */
  export interface RichMessageButton {
    /** Text of the button. May contain only plain text, [RichTextCustomEmoji](https://core.telegram.org/bots/api#richtextcustomemoji) and [RichTextDateTime](https://core.telegram.org/bots/api#richtextdatetime) entities. */
    text: Types.RichText
    /** Style of the button. Must be one of “danger”, “success”, “primary”, or “link” (the button is shown as a regular link without borders). Apps may use theme-specific colors for the button background and text based on the style. The style “link” is allowed only for callback buttons. */
    style?: 'danger' | 'success' | 'primary' | 'link' | undefined
    /** HTTP or tg:// URL to be opened when the button is pressed. Links `tg://user?id=<user_id>` can be used to mention a user by their identifier without using a username, if this is allowed by their privacy settings. */
    url?: string | undefined
    /** Data to be sent in a [callback query](https://core.telegram.org/bots/api#callbackquery) to the bot when the button is pressed, 1-64 bytes */
    callback_data?: string | undefined
    /** Description of the [Web App](https://core.telegram.org/bots/webapps) that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method [answerWebAppQuery](https://core.telegram.org/bots/api#answerwebappquery). Available only in private chats between a user and the bot. Not supported for messages sent on behalf of a business account. */
    web_app?: Types.WebAppInfo | undefined
    /** An HTTPS URL used to automatically authorize the user. Can be used as a replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login). Not supported for ephemeral messages. */
    login_url?: Types.LoginUrl | undefined
    /** If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. May be empty, in which case just the bot's username will be inserted. Not supported for messages sent in channel direct messages chats and on behalf of a business account. */
    switch_inline_query?: string | undefined
    /** If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. May be empty, in which case only the bot's username will be inserted. Not supported in channels and for messages sent in channel direct messages chats and on behalf of a business account. */
    switch_inline_query_current_chat?: string | undefined
    /** If set, pressing the button will prompt the user to select one of their chats of the specified type, open that chat and insert the bot's username and the specified inline query in the input field. Not supported for messages sent in channel direct messages chats and on behalf of a business account. */
    switch_inline_query_chosen_chat?: Types.SwitchInlineQueryChosenChat | undefined
    /** A button that copies the specified text to the clipboard */
    copy_text?: Types.CopyTextButton | undefined
    /** If set, then the button is disabled and does nothing */
    disabled?: Types.DisabledButton | undefined
  }

  /**
   * This object represents a rich formatted text. Currently, it can be either a String for plain text, an Array of [RichText](https://core.telegram.org/bots/api#richtext), or any of the following types:
   *
   * -   [RichTextBold](https://core.telegram.org/bots/api#richtextbold)
   * -   [RichTextItalic](https://core.telegram.org/bots/api#richtextitalic)
   * -   [RichTextUnderline](https://core.telegram.org/bots/api#richtextunderline)
   * -   [RichTextStrikethrough](https://core.telegram.org/bots/api#richtextstrikethrough)
   * -   [RichTextSpoiler](https://core.telegram.org/bots/api#richtextspoiler)
   * -   [RichTextDateTime](https://core.telegram.org/bots/api#richtextdatetime)
   * -   [RichTextTextMention](https://core.telegram.org/bots/api#richtexttextmention)
   * -   [RichTextSubscript](https://core.telegram.org/bots/api#richtextsubscript)
   * -   [RichTextSuperscript](https://core.telegram.org/bots/api#richtextsuperscript)
   * -   [RichTextMarked](https://core.telegram.org/bots/api#richtextmarked)
   * -   [RichTextCode](https://core.telegram.org/bots/api#richtextcode)
   * -   [RichTextCustomEmoji](https://core.telegram.org/bots/api#richtextcustomemoji)
   * -   [RichTextMathematicalExpression](https://core.telegram.org/bots/api#richtextmathematicalexpression)
   * -   [RichTextUrl](https://core.telegram.org/bots/api#richtexturl)
   * -   [RichTextEmailAddress](https://core.telegram.org/bots/api#richtextemailaddress)
   * -   [RichTextPhoneNumber](https://core.telegram.org/bots/api#richtextphonenumber)
   * -   [RichTextBankCardNumber](https://core.telegram.org/bots/api#richtextbankcardnumber)
   * -   [RichTextTonAddress](https://core.telegram.org/bots/api#richtexttonaddress)
   * -   [RichTextMention](https://core.telegram.org/bots/api#richtextmention)
   * -   [RichTextHashtag](https://core.telegram.org/bots/api#richtexthashtag)
   * -   [RichTextCashtag](https://core.telegram.org/bots/api#richtextcashtag)
   * -   [RichTextBotCommand](https://core.telegram.org/bots/api#richtextbotcommand)
   * -   [RichTextButton](https://core.telegram.org/bots/api#richtextbutton)
   * -   [RichTextAnchor](https://core.telegram.org/bots/api#richtextanchor)
   * -   [RichTextAnchorLink](https://core.telegram.org/bots/api#richtextanchorlink)
   * -   [RichTextReference](https://core.telegram.org/bots/api#richtextreference)
   * -   [RichTextReferenceLink](https://core.telegram.org/bots/api#richtextreferencelink)
   */
  export type RichText = string | Array<Types.RichText> | Types.RichTextBold | Types.RichTextItalic | Types.RichTextUnderline | Types.RichTextStrikethrough | Types.RichTextSpoiler | Types.RichTextDateTime | Types.RichTextTextMention | Types.RichTextSubscript | Types.RichTextSuperscript | Types.RichTextMarked | Types.RichTextCode | Types.RichTextCustomEmoji | Types.RichTextMathematicalExpression | Types.RichTextUrl | Types.RichTextEmailAddress | Types.RichTextPhoneNumber | Types.RichTextBankCardNumber | Types.RichTextTonAddress | Types.RichTextMention | Types.RichTextHashtag | Types.RichTextCashtag | Types.RichTextBotCommand | Types.RichTextButton | Types.RichTextAnchor | Types.RichTextAnchorLink | Types.RichTextReference | Types.RichTextReferenceLink

  /** A bold text. */
  export interface RichTextBold {
    /** Type of the rich text, always “bold” */
    type: 'bold'
    /** The text */
    text: Types.RichText
  }

  /** An italicized text. */
  export interface RichTextItalic {
    /** Type of the rich text, always “italic” */
    type: 'italic'
    /** The text */
    text: Types.RichText
  }

  /** An underlined text. */
  export interface RichTextUnderline {
    /** Type of the rich text, always “underline” */
    type: 'underline'
    /** The text */
    text: Types.RichText
  }

  /** A strikethrough text. */
  export interface RichTextStrikethrough {
    /** Type of the rich text, always “strikethrough” */
    type: 'strikethrough'
    /** The text */
    text: Types.RichText
  }

  /** A text covered by a spoiler. */
  export interface RichTextSpoiler {
    /** Type of the rich text, always “spoiler” */
    type: 'spoiler'
    /** The text */
    text: Types.RichText
  }

  /** Formatted date and time. */
  export interface RichTextDateTime {
    /** Type of the rich text, always “date\_time” */
    type: 'date_time'
    /** The text */
    text: Types.RichText
    /** The Unix time associated with the entity */
    unix_time: number
    /** The string that defines the formatting of the date and time. See [date-time entity formatting](https://core.telegram.org/bots/api#date-time-entity-formatting) for more details. */
    date_time_format: string
  }

  /** A mention of a Telegram user by their identifier. */
  export interface RichTextTextMention {
    /** Type of the rich text, always “text\_mention” */
    type: 'text_mention'
    /** The text */
    text: Types.RichText
    /** The mentioned user */
    user: Types.User
  }

  /** A subscript text. */
  export interface RichTextSubscript {
    /** Type of the rich text, always “subscript” */
    type: 'subscript'
    /** The text */
    text: Types.RichText
  }

  /** A superscript text. */
  export interface RichTextSuperscript {
    /** Type of the rich text, always “superscript” */
    type: 'superscript'
    /** The text */
    text: Types.RichText
  }

  /** A marked text. */
  export interface RichTextMarked {
    /** Type of the rich text, always “marked” */
    type: 'marked'
    /** The text */
    text: Types.RichText
  }

  /** A monowidth text. */
  export interface RichTextCode {
    /** Type of the rich text, always “code” */
    type: 'code'
    /** The text */
    text: Types.RichText
  }

  /** A custom emoji. */
  export interface RichTextCustomEmoji {
    /** Type of the rich text, always “custom\_emoji” */
    type: 'custom_emoji'
    /** Unique identifier of the custom emoji. Use [getCustomEmojiStickers](https://core.telegram.org/bots/api#getcustomemojistickers) to get full information about the sticker. */
    custom_emoji_id: string
    /** Alternative emoji for the custom emoji */
    alternative_text: string
  }

  /** A mathematical expression. */
  export interface RichTextMathematicalExpression {
    /** Type of the rich text, always “mathematical\_expression” */
    type: 'mathematical_expression'
    /** The expression in LaTeX format */
    expression: string
  }

  /** A text with a link. */
  export interface RichTextUrl {
    /** Type of the rich text, always “url” */
    type: 'url'
    /** The text */
    text: Types.RichText
    /** URL of the link */
    url: string
  }

  /** A text with an email address. */
  export interface RichTextEmailAddress {
    /** Type of the rich text, always “email\_address” */
    type: 'email_address'
    /** The text */
    text: Types.RichText
    /** The email address */
    email_address: string
  }

  /** A text with a phone number. */
  export interface RichTextPhoneNumber {
    /** Type of the rich text, always “phone\_number” */
    type: 'phone_number'
    /** The text */
    text: Types.RichText
    /** The phone number */
    phone_number: string
  }

  /** A text with a bank card number. */
  export interface RichTextBankCardNumber {
    /** Type of the rich text, always “bank\_card\_number” */
    type: 'bank_card_number'
    /** The text */
    text: Types.RichText
    /** The bank card number */
    bank_card_number: string
  }

  /** An address in the TON blockchain. */
  export interface RichTextTonAddress {
    /** Type of the rich text, always “ton\_address” */
    type: 'ton_address'
    /** Text of the address */
    text: Types.RichText
    /** The address */
    address: string
  }

  /** A mention by a username. */
  export interface RichTextMention {
    /** Type of the rich text, always “mention” */
    type: 'mention'
    /** The text */
    text: Types.RichText
    /** The username */
    username: string
  }

  /** A hashtag. */
  export interface RichTextHashtag {
    /** Type of the rich text, always “hashtag” */
    type: 'hashtag'
    /** The text */
    text: Types.RichText
    /** The hashtag */
    hashtag: string
  }

  /** A cashtag. */
  export interface RichTextCashtag {
    /** Type of the rich text, always “cashtag” */
    type: 'cashtag'
    /** The text */
    text: Types.RichText
    /** The cashtag */
    cashtag: string
  }

  /** A bot command. */
  export interface RichTextBotCommand {
    /** Type of the rich text, always “bot\_command” */
    type: 'bot_command'
    /** The text */
    text: Types.RichText
    /** The bot command */
    bot_command: string
  }

  /** A button. */
  export interface RichTextButton {
    /** Type of the rich text, always “button” */
    type: 'button'
    /** The button */
    button: Types.RichMessageButton
  }

  /** An anchor. */
  export interface RichTextAnchor {
    /** Type of the rich text, always “anchor” */
    type: 'anchor'
    /** The name of the anchor */
    name: string
  }

  /** A link to an anchor. */
  export interface RichTextAnchorLink {
    /** Type of the rich text, always “anchor\_link” */
    type: 'anchor_link'
    /** The link text */
    text: Types.RichText
    /** The name of the anchor. If the name is empty, then the link brings the user back to the top of the message. */
    anchor_name: string
  }

  /** A reference. */
  export interface RichTextReference {
    /** Type of the rich text, always “reference” */
    type: 'reference'
    /** Text of the reference */
    text: Types.RichText
    /** The name of the reference */
    name: string
  }

  /** A link to a reference. */
  export interface RichTextReferenceLink {
    /** Type of the rich text, always “reference\_link” */
    type: 'reference_link'
    /** The link text */
    text: Types.RichText
    /** The name of the reference */
    reference_name: string
  }

  /** Caption of a rich formatted block. */
  export interface RichBlockCaption {
    /** Block caption */
    text: Types.RichText
    /** Block credit which corresponds to the HTML tag <cite> */
    credit?: Types.RichText | undefined
  }

  /** Cell in a table. */
  export interface RichBlockTableCell {
    /** Text in the cell. If omitted, then the cell is invisible. */
    text?: Types.RichText | undefined
    /** _True_, if the cell is a header cell */
    is_header?: true | undefined
    /** The number of columns the cell spans if it is bigger than 1 */
    colspan?: number | undefined
    /** The number of rows the cell spans if it is bigger than 1 */
    rowspan?: number | undefined
    /** Horizontal cell content alignment. Currently, must be one of “left”, “center”, or “right”. */
    align: 'left' | 'center' | 'right'
    /** Vertical cell content alignment. Currently, must be one of “top”, “middle”, or “bottom”. */
    valign: 'top' | 'middle' | 'bottom'
  }

  /** An item of a list. */
  export interface RichBlockListItem {
    /** Label of the item */
    label: string
    /** The content of the item */
    blocks: Array<Types.RichBlock>
    /** _True_, if the item has a checkbox */
    has_checkbox?: true | undefined
    /** _True_, if the item has a checked checkbox */
    is_checked?: true | undefined
    /** For ordered lists, the numeric value of the item label */
    value?: number | undefined
    /** For ordered lists, the type of the item label; must be one of “a” for lowercase letters, “A” for uppercase letters, “i” for lowercase Roman numerals, “I” for uppercase Roman numerals, or “1” for decimal numbers */
    type?: 'a' | 'A' | 'i' | 'I' | '1' | undefined
  }

  /**
   * This object represents a block in a rich formatted message. Currently, it can be any of the following types:
   *
   * -   [RichBlockParagraph](https://core.telegram.org/bots/api#richblockparagraph)
   * -   [RichBlockSectionHeading](https://core.telegram.org/bots/api#richblocksectionheading)
   * -   [RichBlockPreformatted](https://core.telegram.org/bots/api#richblockpreformatted)
   * -   [RichBlockFooter](https://core.telegram.org/bots/api#richblockfooter)
   * -   [RichBlockDivider](https://core.telegram.org/bots/api#richblockdivider)
   * -   [RichBlockMathematicalExpression](https://core.telegram.org/bots/api#richblockmathematicalexpression)
   * -   [RichBlockAnchor](https://core.telegram.org/bots/api#richblockanchor)
   * -   [RichBlockList](https://core.telegram.org/bots/api#richblocklist)
   * -   [RichBlockBlockQuotation](https://core.telegram.org/bots/api#richblockblockquotation)
   * -   [RichBlockExpandableBlockQuotation](https://core.telegram.org/bots/api#richblockexpandableblockquotation)
   * -   [RichBlockPullQuotation](https://core.telegram.org/bots/api#richblockpullquotation)
   * -   [RichBlockCollage](https://core.telegram.org/bots/api#richblockcollage)
   * -   [RichBlockSlideshow](https://core.telegram.org/bots/api#richblockslideshow)
   * -   [RichBlockTable](https://core.telegram.org/bots/api#richblocktable)
   * -   [RichBlockDetails](https://core.telegram.org/bots/api#richblockdetails)
   * -   [RichBlockMap](https://core.telegram.org/bots/api#richblockmap)
   * -   [RichBlockButtons](https://core.telegram.org/bots/api#richblockbuttons)
   * -   [RichBlockAnimation](https://core.telegram.org/bots/api#richblockanimation)
   * -   [RichBlockAudio](https://core.telegram.org/bots/api#richblockaudio)
   * -   [RichBlockDocument](https://core.telegram.org/bots/api#richblockdocument)
   * -   [RichBlockPhoto](https://core.telegram.org/bots/api#richblockphoto)
   * -   [RichBlockVideo](https://core.telegram.org/bots/api#richblockvideo)
   * -   [RichBlockVoiceNote](https://core.telegram.org/bots/api#richblockvoicenote)
   * -   [RichBlockThinking](https://core.telegram.org/bots/api#richblockthinking)
   */
  export type RichBlock = Types.RichBlockParagraph | Types.RichBlockSectionHeading | Types.RichBlockPreformatted | Types.RichBlockFooter | Types.RichBlockDivider | Types.RichBlockMathematicalExpression | Types.RichBlockAnchor | Types.RichBlockList | Types.RichBlockBlockQuotation | Types.RichBlockExpandableBlockQuotation | Types.RichBlockPullQuotation | Types.RichBlockCollage | Types.RichBlockSlideshow | Types.RichBlockTable | Types.RichBlockDetails | Types.RichBlockMap | Types.RichBlockButtons | Types.RichBlockAnimation | Types.RichBlockAudio | Types.RichBlockDocument | Types.RichBlockPhoto | Types.RichBlockVideo | Types.RichBlockVoiceNote | Types.RichBlockThinking

  /** A text paragraph, corresponding to the HTML tag `<p>`. */
  export interface RichBlockParagraph {
    /** Type of the block, always “paragraph” */
    type: 'paragraph'
    /** Text of the block */
    text: Types.RichText
  }

  /** A section heading, corresponding to the HTML tags `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, or `<h6>`. */
  export interface RichBlockSectionHeading {
    /** Type of the block, always “heading” */
    type: 'heading'
    /** Text of the block */
    text: Types.RichText
    /** Relative size of the text font; 1-6, 1 is the largest, 6 is the smallest */
    size: number
  }

  /** A preformatted text block, corresponding to the nested HTML tags `<pre>` and `<code>`. */
  export interface RichBlockPreformatted {
    /** Type of the block, always “pre” */
    type: 'pre'
    /** Text of the block */
    text: Types.RichText
    /** The programming language of the text */
    language?: string | undefined
  }

  /** A footer, corresponding to the HTML tag `<footer>`. */
  export interface RichBlockFooter {
    /** Type of the block, always “footer” */
    type: 'footer'
    /** Text of the block */
    text: Types.RichText
  }

  /** A divider, corresponding to the HTML tag `<hr/>`. */
  export interface RichBlockDivider {
    /** Type of the block, always “divider” */
    type: 'divider'
  }

  /** A block with a mathematical expression in LaTeX format, corresponding to the custom HTML tag `<tg-math-block>`. */
  export interface RichBlockMathematicalExpression {
    /** Type of the block, always “mathematical\_expression” */
    type: 'mathematical_expression'
    /** The mathematical expression in LaTeX format */
    expression: string
  }

  /** A block with an anchor, corresponding to the HTML tag `<a>` with the attribute `name`. */
  export interface RichBlockAnchor {
    /** Type of the block, always “anchor” */
    type: 'anchor'
    /** The name of the anchor */
    name: string
  }

  /** A list of blocks, corresponding to the HTML tag `<ul>` or `<ol>` with multiple nested tags `<li>`. */
  export interface RichBlockList {
    /** Type of the block, always “list” */
    type: 'list'
    /** Items of the list */
    items: Array<Types.RichBlockListItem>
  }

  /** A block quotation, corresponding to the HTML tag `<blockquote>`. */
  export interface RichBlockBlockQuotation {
    /** Type of the block, always “blockquote” */
    type: 'blockquote'
    /** Content of the block */
    blocks: Array<Types.RichBlock>
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A block quotation, corresponding to the HTML tag `<blockquote>` with the custom attribute `"expandable"`. */
  export interface RichBlockExpandableBlockQuotation {
    /** Type of the block, always “expandable\_blockquote” */
    type: 'expandable_blockquote'
    /** Content of the block */
    blocks: Array<Types.RichBlock>
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A quotation with centered text, loosely corresponding to the HTML tag `<aside>`. */
  export interface RichBlockPullQuotation {
    /** Type of the block, always “pullquote” */
    type: 'pullquote'
    /** Text of the block */
    text: Types.RichText
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A collage, corresponding to the custom HTML tag `<tg-collage>`. */
  export interface RichBlockCollage {
    /** Type of the block, always “collage” */
    type: 'collage'
    /** Elements of the collage */
    blocks: Array<Types.RichBlock>
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A slideshow, corresponding to the custom HTML tag `<tg-slideshow>`. */
  export interface RichBlockSlideshow {
    /** Type of the block, always “slideshow” */
    type: 'slideshow'
    /** Elements of the slideshow */
    blocks: Array<Types.RichBlock>
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A table, corresponding to the HTML tag `<table>`. */
  export interface RichBlockTable {
    /** Type of the block, always “table” */
    type: 'table'
    /** Cells of the table */
    cells: Array<Array<Types.RichBlockTableCell>>
    /** _True_, if the table has borders */
    is_bordered?: true | undefined
    /** _True_, if the table is striped */
    is_striped?: true | undefined
    /** _True_, if table cells have smaller indents */
    is_compact?: true | undefined
    /** Caption of the table */
    caption?: Types.RichText | undefined
  }

  /** An expandable block for details disclosure, corresponding to the HTML tag `<details>`. */
  export interface RichBlockDetails {
    /** Type of the block, always “details” */
    type: 'details'
    /** Always shown summary of the block */
    summary: Types.RichText
    /** Content of the block */
    blocks: Array<Types.RichBlock>
    /** _True_, if the content of the block is visible by default */
    is_open?: true | undefined
  }

  /** A block with a map, corresponding to the custom HTML tag `<tg-map>`. */
  export interface RichBlockMap {
    /** Type of the block, always “map” */
    type: 'map'
    /** Location of the center of the map */
    location: Types.Location
    /** Map zoom level */
    zoom: number
    /** Expected width of the map */
    width: number
    /** Expected height of the map */
    height: number
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block containing a list of buttons that are shown in one row, corresponding to the custom HTML tag `<tg-button-row>`. */
  export interface RichBlockButtons {
    /** Type of the block, always “buttons” */
    type: 'buttons'
    /** The buttons */
    buttons: Array<Types.RichMessageButton>
    /** Horizontal alignment of the buttons. Currently, must be one of “left”, “center”, or “right”. */
    align?: 'left' | 'center' | 'right' | undefined
  }

  /** A block with an animation, corresponding to the HTML tag `<video>`. */
  export interface RichBlockAnimation {
    /** Type of the block, always “animation” */
    type: 'animation'
    /** The animation */
    animation: Types.Animation
    /** _True_, if the media preview is covered by a spoiler animation */
    has_spoiler?: true | undefined
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a music file, corresponding to the HTML tag `<audio>`. */
  export interface RichBlockAudio {
    /** Type of the block, always “audio” */
    type: 'audio'
    /** The audio */
    audio: Types.Audio
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a general file, corresponding to the custom HTML tag `<tg-document>`. */
  export interface RichBlockDocument {
    /** Type of the block, always “document” */
    type: 'document'
    /** The document */
    document: Types.Document
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a photo, corresponding to the HTML tag `<img>`. */
  export interface RichBlockPhoto {
    /** Type of the block, always “photo” */
    type: 'photo'
    /** Available sizes of the photo */
    photo: Array<Types.PhotoSize>
    /** _True_, if the media preview is covered by a spoiler animation */
    has_spoiler?: true | undefined
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a video, corresponding to the HTML tag `<video>`. */
  export interface RichBlockVideo {
    /** Type of the block, always “video” */
    type: 'video'
    /** The video */
    video: Types.Video
    /** _True_, if the media preview is covered by a spoiler animation */
    has_spoiler?: true | undefined
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a voice note, corresponding to the HTML tag `<audio>`. */
  export interface RichBlockVoiceNote {
    /** Type of the block, always “voice\_note” */
    type: 'voice_note'
    /** The voice note */
    voice_note: Types.Voice
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a “Thinking…” placeholder, corresponding to the custom HTML tag `<tg-thinking>`. The block may be used only in [sendRichMessageDraft](https://core.telegram.org/bots/api#sendrichmessagedraft); therefore, it can't be received in messages. See [](https://t.me/addemoji/AIActions)[https://t.me/addemoji/AIActions](https://t.me/addemoji/AIActions) for examples of custom emoji that are recommended for usage in the block. */
  export interface RichBlockThinking {
    /** Type of the block, always “thinking” */
    type: 'thinking'
    /** Text of the block. See [](https://t.me/addemoji/AIActions)[https://t.me/addemoji/AIActions](https://t.me/addemoji/AIActions) for examples of custom emoji that are recommended for usage in the block. */
    text: Types.RichText
  }

  /** An item of a list to be sent. */
  export interface InputRichBlockListItem {
    /** The content of the item */
    blocks: Array<Types.InputRichBlock>
    /** Pass _True_ if the item has a checkbox */
    has_checkbox?: true | undefined
    /** Pass _True_ if the item has a checked checkbox */
    is_checked?: true | undefined
    /** For ordered lists, the numeric value of the item label */
    value?: number | undefined
    /** For ordered lists, the type of the item label; must be one of “a” for lowercase letters, “A” for uppercase letters, “i” for lowercase Roman numerals, “I” for uppercase Roman numerals, or “1” for decimal numbers */
    type?: 'a' | 'A' | 'i' | 'I' | '1' | undefined
  }

  /**
   * This object represents a block in a rich formatted message to be sent. Currently, it can be any of the following types:
   *
   * -   [InputRichBlockParagraph](https://core.telegram.org/bots/api#inputrichblockparagraph)
   * -   [InputRichBlockSectionHeading](https://core.telegram.org/bots/api#inputrichblocksectionheading)
   * -   [InputRichBlockPreformatted](https://core.telegram.org/bots/api#inputrichblockpreformatted)
   * -   [InputRichBlockFooter](https://core.telegram.org/bots/api#inputrichblockfooter)
   * -   [InputRichBlockDivider](https://core.telegram.org/bots/api#inputrichblockdivider)
   * -   [InputRichBlockMathematicalExpression](https://core.telegram.org/bots/api#inputrichblockmathematicalexpression)
   * -   [InputRichBlockAnchor](https://core.telegram.org/bots/api#inputrichblockanchor)
   * -   [InputRichBlockList](https://core.telegram.org/bots/api#inputrichblocklist)
   * -   [InputRichBlockBlockQuotation](https://core.telegram.org/bots/api#inputrichblockblockquotation)
   * -   [InputRichBlockExpandableBlockQuotation](https://core.telegram.org/bots/api#inputrichblockexpandableblockquotation)
   * -   [InputRichBlockPullQuotation](https://core.telegram.org/bots/api#inputrichblockpullquotation)
   * -   [InputRichBlockCollage](https://core.telegram.org/bots/api#inputrichblockcollage)
   * -   [InputRichBlockSlideshow](https://core.telegram.org/bots/api#inputrichblockslideshow)
   * -   [InputRichBlockTable](https://core.telegram.org/bots/api#inputrichblocktable)
   * -   [InputRichBlockDetails](https://core.telegram.org/bots/api#inputrichblockdetails)
   * -   [InputRichBlockMap](https://core.telegram.org/bots/api#inputrichblockmap)
   * -   [InputRichBlockButtons](https://core.telegram.org/bots/api#inputrichblockbuttons)
   * -   [InputRichBlockAnimation](https://core.telegram.org/bots/api#inputrichblockanimation)
   * -   [InputRichBlockAudio](https://core.telegram.org/bots/api#inputrichblockaudio)
   * -   [InputRichBlockDocument](https://core.telegram.org/bots/api#inputrichblockdocument)
   * -   [InputRichBlockPhoto](https://core.telegram.org/bots/api#inputrichblockphoto)
   * -   [InputRichBlockVideo](https://core.telegram.org/bots/api#inputrichblockvideo)
   * -   [InputRichBlockVoiceNote](https://core.telegram.org/bots/api#inputrichblockvoicenote)
   * -   [InputRichBlockThinking](https://core.telegram.org/bots/api#inputrichblockthinking)
   */
  export type InputRichBlock = Types.InputRichBlockParagraph | Types.InputRichBlockSectionHeading | Types.InputRichBlockPreformatted | Types.InputRichBlockFooter | Types.InputRichBlockDivider | Types.InputRichBlockMathematicalExpression | Types.InputRichBlockAnchor | Types.InputRichBlockList | Types.InputRichBlockBlockQuotation | Types.InputRichBlockExpandableBlockQuotation | Types.InputRichBlockPullQuotation | Types.InputRichBlockCollage | Types.InputRichBlockSlideshow | Types.InputRichBlockTable | Types.InputRichBlockDetails | Types.InputRichBlockMap | Types.InputRichBlockButtons | Types.InputRichBlockAnimation | Types.InputRichBlockAudio | Types.InputRichBlockDocument | Types.InputRichBlockPhoto | Types.InputRichBlockVideo | Types.InputRichBlockVoiceNote | Types.InputRichBlockThinking

  /** A text paragraph, corresponding to the HTML tag `<p>`. */
  export interface InputRichBlockParagraph {
    /** Type of the block, always “paragraph” */
    type: 'paragraph'
    /** Text of the block */
    text: Types.RichText
  }

  /** A section heading, corresponding to the HTML tags `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, or `<h6>`. */
  export interface InputRichBlockSectionHeading {
    /** Type of the block, always “heading” */
    type: 'heading'
    /** Text of the block */
    text: Types.RichText
    /** Relative size of the text font; 1-6, 1 is the largest, 6 is the smallest */
    size: number
  }

  /** A preformatted text block, corresponding to the nested HTML tags `<pre>` and `<code>`. */
  export interface InputRichBlockPreformatted {
    /** Type of the block, always “pre” */
    type: 'pre'
    /** Text of the block */
    text: Types.RichText
    /** The programming language of the text */
    language?: string | undefined
  }

  /** A footer, corresponding to the HTML tag `<footer>`. */
  export interface InputRichBlockFooter {
    /** Type of the block, always “footer” */
    type: 'footer'
    /** Text of the block */
    text: Types.RichText
  }

  /** A divider, corresponding to the HTML tag `<hr/>`. */
  export interface InputRichBlockDivider {
    /** Type of the block, always “divider” */
    type: 'divider'
  }

  /** A block with a mathematical expression in LaTeX format, corresponding to the custom HTML tag `<tg-math-block>`. */
  export interface InputRichBlockMathematicalExpression {
    /** Type of the block, always “mathematical\_expression” */
    type: 'mathematical_expression'
    /** The mathematical expression in LaTeX format */
    expression: string
  }

  /** A block with an anchor, corresponding to the HTML tag `<a>` with the attribute `name`. */
  export interface InputRichBlockAnchor {
    /** Type of the block, always “anchor” */
    type: 'anchor'
    /** The name of the anchor */
    name: string
  }

  /** A list of blocks, corresponding to the HTML tag `<ul>` or `<ol>` with multiple nested tags `<li>`. */
  export interface InputRichBlockList {
    /** Type of the block, always “list” */
    type: 'list'
    /** Items of the list */
    items: Array<Types.InputRichBlockListItem>
  }

  /** A block quotation, corresponding to the HTML tag `<blockquote>`. */
  export interface InputRichBlockBlockQuotation {
    /** Type of the block, always “blockquote” */
    type: 'blockquote'
    /** Content of the block */
    blocks: Array<Types.InputRichBlock>
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A block quotation, corresponding to the HTML tag `<blockquote>` with the custom attribute `"expandable"`. */
  export interface InputRichBlockExpandableBlockQuotation {
    /** Type of the block, always “expandable\_blockquote” */
    type: 'expandable_blockquote'
    /** Content of the block */
    blocks: Array<Types.InputRichBlock>
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A quotation with centered text, loosely corresponding to the HTML tag `<aside>`. */
  export interface InputRichBlockPullQuotation {
    /** Type of the block, always “pullquote” */
    type: 'pullquote'
    /** Text of the block */
    text: Types.RichText
    /** Credit of the block */
    credit?: Types.RichText | undefined
  }

  /** A collage, corresponding to the custom HTML tag `<tg-collage>`. */
  export interface InputRichBlockCollage {
    /** Type of the block, always “collage” */
    type: 'collage'
    /** Elements of the collage */
    blocks: Array<Types.InputRichBlock>
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A slideshow, corresponding to the custom HTML tag `<tg-slideshow>`. */
  export interface InputRichBlockSlideshow {
    /** Type of the block, always “slideshow” */
    type: 'slideshow'
    /** Elements of the slideshow */
    blocks: Array<Types.InputRichBlock>
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A table, corresponding to the HTML tag `<table>`. */
  export interface InputRichBlockTable {
    /** Type of the block, always “table” */
    type: 'table'
    /** Cells of the table */
    cells: Array<Array<Types.RichBlockTableCell>>
    /** Pass _True_ if the table has borders */
    is_bordered?: true | undefined
    /** Pass _True_ if the table is striped */
    is_striped?: true | undefined
    /** Pass _True_ if table cells must have smaller indents */
    is_compact?: true | undefined
    /** Caption of the table */
    caption?: Types.RichText | undefined
  }

  /** An expandable block for details disclosure, corresponding to the HTML tag `<details>`. */
  export interface InputRichBlockDetails {
    /** Type of the block, always “details” */
    type: 'details'
    /** Always shown summary of the block */
    summary: Types.RichText
    /** Content of the block */
    blocks: Array<Types.InputRichBlock>
    /** Pass _True_ if the content of the block is visible by default */
    is_open?: true | undefined
  }

  /** A block with a map, corresponding to the custom HTML tag `<tg-map>`. The map's width and height must not exceed 10000 in total. The width and height ratio must be at most 20. */
  export interface InputRichBlockMap {
    /** Type of the block, always “map” */
    type: 'map'
    /** Location of the center of the map */
    location: Types.Location
    /** Map zoom level; 0-24 */
    zoom?: number | undefined
    /** Map width; 0-10000 */
    width?: number | undefined
    /** Map height; 0-10000 */
    height?: number | undefined
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block containing a list of buttons that are shown in one row, corresponding to the custom HTML tag `<tg-button-row>`. */
  export interface InputRichBlockButtons {
    /** Type of the block, always “buttons” */
    type: 'buttons'
    /** List of 1-8 buttons to send */
    buttons: Array<Types.RichMessageButton>
    /** Horizontal alignment of the buttons. Currently, must be one of “left”, “center”, or “right”. */
    align?: 'left' | 'center' | 'right' | undefined
  }

  /** A block with an animation, corresponding to the HTML tag `<video>`. */
  export interface InputRichBlockAnimation {
    /** Type of the block, always “animation” */
    type: 'animation'
    /** The animation. Caption is ignored. */
    animation: Types.InputMediaAnimation
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a music file, corresponding to the HTML tag `<audio>`. */
  export interface InputRichBlockAudio {
    /** Type of the block, always “audio” */
    type: 'audio'
    /** The audio. Caption is ignored. */
    audio: Types.InputMediaAudio
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a general file, corresponding to the custom HTML tag `<tg-document>`. */
  export interface InputRichBlockDocument {
    /** Type of the block, always “document” */
    type: 'document'
    /** The document. Caption is ignored. */
    document: Types.InputMediaDocument
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a photo, corresponding to the HTML tag `<img>`. */
  export interface InputRichBlockPhoto {
    /** Type of the block, always “photo” */
    type: 'photo'
    /** The photo. Caption is ignored. */
    photo: Types.InputMediaPhoto
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a video, corresponding to the HTML tag `<video>`. */
  export interface InputRichBlockVideo {
    /** Type of the block, always “video” */
    type: 'video'
    /** The video. Caption is ignored. */
    video: Types.InputMediaVideo
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a voice note, corresponding to the HTML tag `<audio>`. */
  export interface InputRichBlockVoiceNote {
    /** Type of the block, always “voice\_note” */
    type: 'voice_note'
    /** The voice note. Caption is ignored. */
    voice_note: Types.InputMediaVoiceNote
    /** Caption of the block */
    caption?: Types.RichBlockCaption | undefined
  }

  /** A block with a “Thinking…” placeholder, corresponding to the custom HTML tag `<tg-thinking>`. The block may be used only in [sendRichMessageDraft](https://core.telegram.org/bots/api#sendrichmessagedraft); therefore, it can't be received in messages. See [](https://t.me/addemoji/AIActions)[https://t.me/addemoji/AIActions](https://t.me/addemoji/AIActions) for examples of custom emoji that are recommended for usage in the block. */
  export interface InputRichBlockThinking {
    /** Type of the block, always “thinking” */
    type: 'thinking'
    /** Text of the block. See [](https://t.me/addemoji/AIActions)[https://t.me/addemoji/AIActions](https://t.me/addemoji/AIActions) for examples of custom emoji that are recommended for usage in the block. */
    text: Types.RichText
  }

  /** This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results. */
  export interface InlineQuery {
    /** Unique identifier for this query */
    id: string
    /** Sender */
    from: Types.User
    /** Text of the query (up to 256 characters) */
    query: string
    /** Offset of the results to be returned, can be controlled by the bot */
    offset: string
    /** Type of the chat from which the inline query was sent. Can be either “sender” for a private chat with the inline query sender, “private”, “group”, “supergroup”, or “channel”. The chat type should always be known for requests sent from official clients and most third-party clients, unless the request was sent from a secret chat. */
    chat_type?: 'sender' | 'private' | 'group' | 'supergroup' | 'channel' | undefined
    /** Sender location, only for bots that enabled user location requests via [@BotFather](https://t.me/botfather) or using the parameter _needs\_inline\_query\_location_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings) */
    location?: Types.Location | undefined
  }

  /** This object represents a button to be shown above inline query results. You **must** use exactly one of the optional fields. */
  export interface InlineQueryResultsButton {
    /** Label text on the button */
    text: string
    /** Description of the [Web App](https://core.telegram.org/bots/webapps) that will be launched when the user presses the button. The Web App will be able to switch back to the inline mode using the method [switchInlineQuery](https://core.telegram.org/bots/webapps#initializing-mini-apps) inside the Web App. */
    web_app?: Types.WebAppInfo | undefined
    /**
     * [Deep-linking](https://core.telegram.org/bots/features#deep-linking) parameter for the /start message sent to the bot when a user presses the button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.
     *
     * _Example:_ An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an OAuth link. Once done, the bot can offer a [_switch\_inline_](https://core.telegram.org/bots/api#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.
     */
    start_parameter?: string | undefined
  }

  /**
   * This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:
   *
   * -   [InlineQueryResultCachedAudio](https://core.telegram.org/bots/api#inlinequeryresultcachedaudio)
   * -   [InlineQueryResultCachedDocument](https://core.telegram.org/bots/api#inlinequeryresultcacheddocument)
   * -   [InlineQueryResultCachedGif](https://core.telegram.org/bots/api#inlinequeryresultcachedgif)
   * -   [InlineQueryResultCachedMpeg4Gif](https://core.telegram.org/bots/api#inlinequeryresultcachedmpeg4gif)
   * -   [InlineQueryResultCachedPhoto](https://core.telegram.org/bots/api#inlinequeryresultcachedphoto)
   * -   [InlineQueryResultCachedSticker](https://core.telegram.org/bots/api#inlinequeryresultcachedsticker)
   * -   [InlineQueryResultCachedVideo](https://core.telegram.org/bots/api#inlinequeryresultcachedvideo)
   * -   [InlineQueryResultCachedVoice](https://core.telegram.org/bots/api#inlinequeryresultcachedvoice)
   * -   [InlineQueryResultArticle](https://core.telegram.org/bots/api#inlinequeryresultarticle)
   * -   [InlineQueryResultAudio](https://core.telegram.org/bots/api#inlinequeryresultaudio)
   * -   [InlineQueryResultContact](https://core.telegram.org/bots/api#inlinequeryresultcontact)
   * -   [InlineQueryResultGame](https://core.telegram.org/bots/api#inlinequeryresultgame)
   * -   [InlineQueryResultDocument](https://core.telegram.org/bots/api#inlinequeryresultdocument)
   * -   [InlineQueryResultGif](https://core.telegram.org/bots/api#inlinequeryresultgif)
   * -   [InlineQueryResultLocation](https://core.telegram.org/bots/api#inlinequeryresultlocation)
   * -   [InlineQueryResultMpeg4Gif](https://core.telegram.org/bots/api#inlinequeryresultmpeg4gif)
   * -   [InlineQueryResultPhoto](https://core.telegram.org/bots/api#inlinequeryresultphoto)
   * -   [InlineQueryResultVenue](https://core.telegram.org/bots/api#inlinequeryresultvenue)
   * -   [InlineQueryResultVideo](https://core.telegram.org/bots/api#inlinequeryresultvideo)
   * -   [InlineQueryResultVoice](https://core.telegram.org/bots/api#inlinequeryresultvoice)
   *
   * **Note:** All URLs passed in inline query results will be available to end users and therefore must be assumed to be **public**.
   */
  export type InlineQueryResult = Types.InlineQueryResultCachedAudio | Types.InlineQueryResultCachedDocument | Types.InlineQueryResultCachedGif | Types.InlineQueryResultCachedMpeg4Gif | Types.InlineQueryResultCachedPhoto | Types.InlineQueryResultCachedSticker | Types.InlineQueryResultCachedVideo | Types.InlineQueryResultCachedVoice | Types.InlineQueryResultArticle | Types.InlineQueryResultAudio | Types.InlineQueryResultContact | Types.InlineQueryResultGame | Types.InlineQueryResultDocument | Types.InlineQueryResultGif | Types.InlineQueryResultLocation | Types.InlineQueryResultMpeg4Gif | Types.InlineQueryResultPhoto | Types.InlineQueryResultVenue | Types.InlineQueryResultVideo | Types.InlineQueryResultVoice

  /** Represents a link to an article or web page. */
  export interface InlineQueryResultArticle {
    /** Type of the result, must be _article_ */
    type: 'article'
    /** Unique identifier for this result, 1-64 Bytes */
    id: string
    /** Title of the result */
    title: string
    /** Content of the message to be sent */
    input_message_content: Types.InputMessageContent
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** URL of the result */
    url?: string | undefined
    /** Short description of the result */
    description?: string | undefined
    /** Url of the thumbnail for the result */
    thumbnail_url?: string | undefined
    /** Thumbnail width */
    thumbnail_width?: number | undefined
    /** Thumbnail height */
    thumbnail_height?: number | undefined
  }

  /** Represents a link to a photo. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the photo. */
  export interface InlineQueryResultPhoto {
    /** Type of the result, must be _photo_ */
    type: 'photo'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL of the photo. Photo must be in **JPEG** format. Photo size must not exceed 5MB. */
    photo_url: string
    /** URL of the thumbnail for the photo */
    thumbnail_url: string
    /** Width of the photo */
    photo_width?: number | undefined
    /** Height of the photo */
    photo_height?: number | undefined
    /** Title for the result */
    title?: string | undefined
    /** Short description of the result */
    description?: string | undefined
    /** Caption of the photo to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the photo */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the animation. */
  export interface InlineQueryResultGif {
    /** Type of the result, must be _gif_ */
    type: 'gif'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL for the GIF file */
    gif_url: string
    /** Width of the GIF */
    gif_width?: number | undefined
    /** Height of the GIF */
    gif_height?: number | undefined
    /** Duration of the GIF in seconds */
    gif_duration?: number | undefined
    /** URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result */
    thumbnail_url: string
    /** MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”. */
    thumbnail_mime_type?: 'image/jpeg' | 'image/gif' | 'video/mp4' | undefined
    /** Title for the result */
    title?: string | undefined
    /** Caption of the GIF file to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the GIF animation */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the animation. */
  export interface InlineQueryResultMpeg4Gif {
    /** Type of the result, must be _mpeg4\_gif_ */
    type: 'mpeg4_gif'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL for the MPEG4 file */
    mpeg4_url: string
    /** Video width */
    mpeg4_width?: number | undefined
    /** Video height */
    mpeg4_height?: number | undefined
    /** Video duration in seconds */
    mpeg4_duration?: number | undefined
    /** URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result */
    thumbnail_url: string
    /** MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”. */
    thumbnail_mime_type?: 'image/jpeg' | 'image/gif' | 'video/mp4' | undefined
    /** Title for the result */
    title?: string | undefined
    /** Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the video animation */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /**
   * Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the video.
   *
   * > If an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using _input\_message\_content_.
   */
  export interface InlineQueryResultVideo {
    /** Type of the result, must be _video_ */
    type: 'video'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL for the embedded video player or video file */
    video_url: string
    /** MIME type of the content of the video URL, “text/html” or “video/mp4” */
    mime_type: 'text/html' | 'video/mp4'
    /** URL of the thumbnail (JPEG only) for the video */
    thumbnail_url: string
    /** Title for the result */
    title: string
    /** Caption of the video to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Video width */
    video_width?: number | undefined
    /** Video height */
    video_height?: number | undefined
    /** Video duration in seconds */
    video_duration?: number | undefined
    /** Short description of the result */
    description?: string | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the video. This field is **required** if InlineQueryResultVideo is used to send an HTML page as a result (e.g., a YouTube video). */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the audio. */
  export interface InlineQueryResultAudio {
    /** Type of the result, must be _audio_ */
    type: 'audio'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL for the audio file */
    audio_url: string
    /** Title */
    title: string
    /** Caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Performer */
    performer?: string | undefined
    /** Audio duration in seconds */
    audio_duration?: number | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the audio */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the voice message. */
  export interface InlineQueryResultVoice {
    /** Type of the result, must be _voice_ */
    type: 'voice'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid URL for the voice recording */
    voice_url: string
    /** Recording title */
    title: string
    /** Caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Recording duration in seconds */
    voice_duration?: number | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the voice recording */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method. */
  export interface InlineQueryResultDocument {
    /** Type of the result, must be _document_ */
    type: 'document'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** Title for the result */
    title: string
    /** Caption of the document to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** A valid URL for the file */
    document_url: string
    /** MIME type of the content of the file, either “application/pdf” or “application/zip” */
    mime_type: 'application/pdf' | 'application/zip'
    /** Short description of the result */
    description?: string | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the file */
    input_message_content?: Types.InputMessageContent | undefined
    /** URL of the thumbnail (JPEG only) for the file */
    thumbnail_url?: string | undefined
    /** Thumbnail width */
    thumbnail_width?: number | undefined
    /** Thumbnail height */
    thumbnail_height?: number | undefined
  }

  /** Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the location. */
  export interface InlineQueryResultLocation {
    /** Type of the result, must be _location_ */
    type: 'location'
    /** Unique identifier for this result, 1-64 Bytes */
    id: string
    /** Location latitude in degrees */
    latitude: number
    /** Location longitude in degrees */
    longitude: number
    /** Location title */
    title: string
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
    /** Period in seconds during which the location can be updated, must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely */
    live_period?: number | undefined
    /** For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified. */
    heading?: number | undefined
    /** For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified. */
    proximity_alert_radius?: number | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the location */
    input_message_content?: Types.InputMessageContent | undefined
    /** Url of the thumbnail for the result */
    thumbnail_url?: string | undefined
    /** Thumbnail width */
    thumbnail_width?: number | undefined
    /** Thumbnail height */
    thumbnail_height?: number | undefined
  }

  /** Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the venue. */
  export interface InlineQueryResultVenue {
    /** Type of the result, must be _venue_ */
    type: 'venue'
    /** Unique identifier for this result, 1-64 Bytes */
    id: string
    /** Latitude of the venue location in degrees */
    latitude: number
    /** Longitude of the venue location in degrees */
    longitude: number
    /** Title of the venue */
    title: string
    /** Address of the venue */
    address: string
    /** Foursquare identifier of the venue if known */
    foursquare_id?: string | undefined
    /** Foursquare type of the venue, if known. (For example, “arts\_entertainment/default”, “arts\_entertainment/aquarium” or “food/icecream”.) */
    foursquare_type?: string | undefined
    /** Google Places identifier of the venue */
    google_place_id?: string | undefined
    /** Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).) */
    google_place_type?: string | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the venue */
    input_message_content?: Types.InputMessageContent | undefined
    /** Url of the thumbnail for the result */
    thumbnail_url?: string | undefined
    /** Thumbnail width */
    thumbnail_width?: number | undefined
    /** Thumbnail height */
    thumbnail_height?: number | undefined
  }

  /** Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the contact. */
  export interface InlineQueryResultContact {
    /** Type of the result, must be _contact_ */
    type: 'contact'
    /** Unique identifier for this result, 1-64 Bytes */
    id: string
    /** Contact's phone number */
    phone_number: string
    /** Contact's first name */
    first_name: string
    /** Contact's last name */
    last_name?: string | undefined
    /** Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes */
    vcard?: string | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the contact */
    input_message_content?: Types.InputMessageContent | undefined
    /** Url of the thumbnail for the result */
    thumbnail_url?: string | undefined
    /** Thumbnail width */
    thumbnail_width?: number | undefined
    /** Thumbnail height */
    thumbnail_height?: number | undefined
  }

  /** Represents a [Game](https://core.telegram.org/bots/api#game). */
  export interface InlineQueryResultGame {
    /** Type of the result, must be _game_ */
    type: 'game'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** Short name of the game */
    game_short_name: string
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }

  /** Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the photo. */
  export interface InlineQueryResultCachedPhoto {
    /** Type of the result, must be _photo_ */
    type: 'photo'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier of the photo */
    photo_file_id: string
    /** Title for the result */
    title?: string | undefined
    /** Short description of the result */
    description?: string | undefined
    /** Caption of the photo to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the photo */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the animation. */
  export interface InlineQueryResultCachedGif {
    /** Type of the result, must be _gif_ */
    type: 'gif'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier for the GIF file */
    gif_file_id: string
    /** Title for the result */
    title?: string | undefined
    /** Caption of the GIF file to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the GIF animation */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the animation. */
  export interface InlineQueryResultCachedMpeg4Gif {
    /** Type of the result, must be _mpeg4\_gif_ */
    type: 'mpeg4_gif'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier for the MPEG4 file */
    mpeg4_file_id: string
    /** Title for the result */
    title?: string | undefined
    /** Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the video animation */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the sticker. */
  export interface InlineQueryResultCachedSticker {
    /** Type of the result, must be _sticker_ */
    type: 'sticker'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier of the sticker */
    sticker_file_id: string
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the sticker */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the file. */
  export interface InlineQueryResultCachedDocument {
    /** Type of the result, must be _document_ */
    type: 'document'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** Title for the result */
    title: string
    /** A valid file identifier for the file */
    document_file_id: string
    /** Short description of the result */
    description?: string | undefined
    /** Caption of the document to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the file */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the video. */
  export interface InlineQueryResultCachedVideo {
    /** Type of the result, must be _video_ */
    type: 'video'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier for the video file */
    video_file_id: string
    /** Title for the result */
    title: string
    /** Short description of the result */
    description?: string | undefined
    /** Caption of the video to be sent, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the video */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the voice message. */
  export interface InlineQueryResultCachedVoice {
    /** Type of the result, must be _voice_ */
    type: 'voice'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier for the voice message */
    voice_file_id: string
    /** Voice message title */
    title: string
    /** Caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the voice message */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /** Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use _input\_message\_content_ to send a message with the specified content instead of the audio. */
  export interface InlineQueryResultCachedAudio {
    /** Type of the result, must be _audio_ */
    type: 'audio'
    /** Unique identifier for this result, 1-64 bytes */
    id: string
    /** A valid file identifier for the audio file */
    audio_file_id: string
    /** Caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** [Inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) attached to the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
    /** Content of the message to be sent instead of the audio */
    input_message_content?: Types.InputMessageContent | undefined
  }

  /**
   * This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following types:
   *
   * -   [InputTextMessageContent](https://core.telegram.org/bots/api#inputtextmessagecontent)
   * -   [InputRichMessageContent](https://core.telegram.org/bots/api#inputrichmessagecontent)
   * -   [InputLocationMessageContent](https://core.telegram.org/bots/api#inputlocationmessagecontent)
   * -   [InputVenueMessageContent](https://core.telegram.org/bots/api#inputvenuemessagecontent)
   * -   [InputContactMessageContent](https://core.telegram.org/bots/api#inputcontactmessagecontent)
   * -   [InputInvoiceMessageContent](https://core.telegram.org/bots/api#inputinvoicemessagecontent)
   * -   [InputWidgetMessageContent](https://core.telegram.org/bots/api#inputwidgetmessagecontent)
   * -   [InputSharedWidgetMessageContent](https://core.telegram.org/bots/api#inputsharedwidgetmessagecontent)
   */
  export type InputMessageContent = Types.InputTextMessageContent | Types.InputRichMessageContent | Types.InputLocationMessageContent | Types.InputVenueMessageContent | Types.InputContactMessageContent | Types.InputInvoiceMessageContent | Types.InputWidgetMessageContent | Types.InputSharedWidgetMessageContent

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a text message to be sent as the result of an inline query. */
  export interface InputTextMessageContent {
    /** Text of the message to be sent, 1-4096 characters */
    message_text: string
    /** Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in message text, which can be specified instead of _parse\_mode_ */
    entities?: Array<Types.MessageEntity> | undefined
    /** Link preview generation options for the message */
    link_preview_options?: Types.LinkPreviewOptions | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a rich message to be sent as the result of an inline query. */
  export interface InputRichMessageContent {
    /** The message to be sent. Only previously uploaded files may be used in the message. */
    rich_message: Types.InputRichMessage
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a location message to be sent as the result of an inline query. */
  export interface InputLocationMessageContent {
    /** Latitude of the location in degrees */
    latitude: number
    /** Longitude of the location in degrees */
    longitude: number
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
    /** Period in seconds during which the location can be updated, must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely */
    live_period?: number | undefined
    /** For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified. */
    heading?: number | undefined
    /** For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified. */
    proximity_alert_radius?: number | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a venue message to be sent as the result of an inline query. */
  export interface InputVenueMessageContent {
    /** Latitude of the venue in degrees */
    latitude: number
    /** Longitude of the venue in degrees */
    longitude: number
    /** Name of the venue */
    title: string
    /** Address of the venue */
    address: string
    /** Foursquare identifier of the venue, if known */
    foursquare_id?: string | undefined
    /** Foursquare type of the venue, if known. (For example, “arts\_entertainment/default”, “arts\_entertainment/aquarium” or “food/icecream”.) */
    foursquare_type?: string | undefined
    /** Google Places identifier of the venue */
    google_place_id?: string | undefined
    /** Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).) */
    google_place_type?: string | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a contact message to be sent as the result of an inline query. */
  export interface InputContactMessageContent {
    /** Contact's phone number */
    phone_number: string
    /** Contact's first name */
    first_name: string
    /** Contact's last name */
    last_name?: string | undefined
    /** Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes */
    vcard?: string | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of an invoice message to be sent as the result of an inline query. */
  export interface InputInvoiceMessageContent {
    /** Product name, 1-32 characters */
    title: string
    /** Product description, 1-255 characters */
    description: string
    /** Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes. */
    payload: string
    /** Payment provider token, obtained via [@BotFather](https://t.me/botfather). Pass an empty string for payments in [Telegram Stars](https://t.me/BotNews/90). */
    provider_token?: string | undefined
    /** Three-letter ISO 4217 currency code, see [more on currencies](https://core.telegram.org/bots/payments#supported-currencies). Pass “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90). */
    currency: string
    /** Price breakdown, an array of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in [Telegram Stars](https://t.me/BotNews/90). */
    prices: Array<Types.LabeledPrice>
    /** The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in [Telegram Stars](https://t.me/BotNews/90). */
    max_tip_amount?: number | undefined
    /** An array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max\_tip\_amount_. */
    suggested_tip_amounts?: Array<number> | undefined
    /** An object for data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider. */
    provider_data?: string | undefined
    /** URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. */
    photo_url?: string | undefined
    /** Photo size in bytes */
    photo_size?: number | undefined
    /** Photo width */
    photo_width?: number | undefined
    /** Photo height */
    photo_height?: number | undefined
    /** Pass _True_ if you require the user's full name to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_name?: boolean | undefined
    /** Pass _True_ if you require the user's phone number to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_phone_number?: boolean | undefined
    /** Pass _True_ if you require the user's email address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_email?: boolean | undefined
    /** Pass _True_ if you require the user's shipping address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_shipping_address?: boolean | undefined
    /** Pass _True_ if the user's phone number should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_phone_number_to_provider?: boolean | undefined
    /** Pass _True_ if the user's email address should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_email_to_provider?: boolean | undefined
    /** Pass _True_ if the final price depends on the shipping method. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    is_flexible?: boolean | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a message with an [HTML widget](https://core.telegram.org/bots/widgets) to be sent as the result of an inline query. Currently, widgets can't be sent in response to inline queries in the production environment. */
  export interface InputWidgetMessageContent {
    /** HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level. */
    html: string
    /** Width of the widget in logical pixels; omit if the widget must occupy the whole width of the message bubble. The width is clamped by the app to the range from 200 to the maximum width of the message bubble. */
    width?: number | undefined
    /** Height of the widget in logical pixels; omit if the height of the widget isn't fixed. The height is clamped by the app to the range 50-600. */
    height?: number | undefined
    /** Public data of the widget, 0-1024 bytes, which will be available wherever the widget is shown. If the widget is shared, then all messages with it will have the same public data. */
    public_data?: string | undefined
    /** Data of the widget, which is specific to the message, 0-1024 bytes */
    chat_data?: string | undefined
    /** Widget caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the widget */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ to allow the widget to send queries to the bot */
    allow_queries?: boolean | undefined
    /** Pass _True_ to create a shared widget. Each message sent from the result creates a separate shared widget, whose identifier is received by the bot only in the field _widget\_id_ of queries from the widget. To send an existing shared widget in response to an inline query, use [InputSharedWidgetMessageContent](https://core.telegram.org/bots/api#inputsharedwidgetmessagecontent) instead. */
    is_shared?: boolean | undefined
  }

  /** Represents the [content](https://core.telegram.org/bots/api#inputmessagecontent) of a message with a shared widget to be sent as the result of an inline query. Currently, widgets can't be sent in response to inline queries in the production environment. */
  export interface InputSharedWidgetMessageContent {
    /** Unique identifier of the shared widget created by the bot */
    widget_id: string
    /** Data of the widget, which is specific to the message, 0-1024 bytes */
    chat_data?: string | undefined
    /** Widget caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** List of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the widget */
    show_caption_above_media?: boolean | undefined
  }

  /**
   * Represents a [result](https://core.telegram.org/bots/api#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.
   *
   * **Note:** It is necessary to enable [inline feedback](https://core.telegram.org/bots/inline#collecting-feedback) via [@BotFather](https://t.me/botfather) or using the parameter _inline\_feedback\_share\_denominator_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings) in order to receive these objects in updates.
   */
  export interface ChosenInlineResult {
    /** The unique identifier for the result that was chosen */
    result_id: string
    /** The user that chose the result */
    from: Types.User
    /** Sender location, only for bots that enabled user location requests via [@BotFather](https://t.me/botfather) or using the parameter _needs\_inline\_query\_location_ of the method [setMySettings](https://core.telegram.org/bots/api#setmysettings) */
    location?: Types.Location | undefined
    /** Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api#inlinekeyboardmarkup) attached to the message. Will also be received in [callback queries](https://core.telegram.org/bots/api#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api#updating-messages) the message. */
    inline_message_id?: string | undefined
    /** The query that was used to obtain the result */
    query: string
  }

  /** This object represents a portion of the price for goods or services. */
  export interface LabeledPrice {
    /** Portion label */
    label: string
    /** Price of the product in the _smallest units_ of the [currency](https://core.telegram.org/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). */
    amount: number
  }

  /** This object contains basic information about an invoice. */
  export interface Invoice {
    /** Product name */
    title: string
    /** Product description */
    description: string
    /** Unique bot deep-linking parameter that can be used to generate this invoice */
    start_parameter: string
    /** Three-letter ISO 4217 [currency](https://core.telegram.org/bots/payments#supported-currencies) code, or “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90) */
    currency: string
    /** Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). */
    total_amount: number
  }

  /** This object represents a shipping address. */
  export interface ShippingAddress {
    /** Two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code */
    country_code: string
    /** State, if applicable */
    state: string
    /** City */
    city: string
    /** First line for the address */
    street_line1: string
    /** Second line for the address */
    street_line2: string
    /** Address post code */
    post_code: string
  }

  /** This object represents information about an order. */
  export interface OrderInfo {
    /** User name */
    name?: string | undefined
    /** User's phone number */
    phone_number?: string | undefined
    /** User email */
    email?: string | undefined
    /** User shipping address */
    shipping_address?: Types.ShippingAddress | undefined
  }

  /** This object represents one shipping option. */
  export interface ShippingOption {
    /** Shipping option identifier */
    id: string
    /** Option title */
    title: string
    /** List of price portions */
    prices: Array<Types.LabeledPrice>
  }

  /** This object contains basic information about a successful payment. Note that if the buyer initiates a chargeback with the relevant payment provider following this transaction, the funds may be debited from your balance. This is outside of Telegram's control. */
  export interface SuccessfulPayment {
    /** Three-letter ISO 4217 [currency](https://core.telegram.org/bots/payments#supported-currencies) code, or “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90) */
    currency: string
    /** Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). */
    total_amount: number
    /** Bot-specified invoice payload */
    invoice_payload: string
    /** Expiration date of the subscription, in Unix time; for recurring payments only */
    subscription_expiration_date?: number | undefined
    /** _True_, if the payment is a recurring payment for a subscription */
    is_recurring?: true | undefined
    /** _True_, if the payment is the first payment for a subscription */
    is_first_recurring?: true | undefined
    /** Identifier of the shipping option chosen by the user */
    shipping_option_id?: string | undefined
    /** Order information provided by the user */
    order_info?: Types.OrderInfo | undefined
    /** Telegram payment identifier */
    telegram_payment_charge_id: string
    /** Provider payment identifier */
    provider_payment_charge_id: string
  }

  /** This object contains basic information about a refunded payment. */
  export interface RefundedPayment {
    /** Three-letter ISO 4217 [currency](https://core.telegram.org/bots/payments#supported-currencies) code, or “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90). Currently, always “XTR”. */
    currency: 'XTR'
    /** Total refunded price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). */
    total_amount: number
    /** Bot-specified invoice payload */
    invoice_payload: string
    /** Telegram payment identifier */
    telegram_payment_charge_id: string
    /** Provider payment identifier */
    provider_payment_charge_id?: string | undefined
  }

  /** This object contains information about an incoming shipping query. */
  export interface ShippingQuery {
    /** Unique query identifier */
    id: string
    /** User who sent the query */
    from: Types.User
    /** Bot-specified invoice payload */
    invoice_payload: string
    /** User-specified shipping address */
    shipping_address: Types.ShippingAddress
  }

  /** This object contains information about an incoming pre-checkout query. */
  export interface PreCheckoutQuery {
    /** Unique query identifier */
    id: string
    /** User who sent the query */
    from: Types.User
    /** Three-letter ISO 4217 [currency](https://core.telegram.org/bots/payments#supported-currencies) code, or “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90) */
    currency: string
    /** Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). */
    total_amount: number
    /** Bot-specified invoice payload */
    invoice_payload: string
    /** Identifier of the shipping option chosen by the user */
    shipping_option_id?: string | undefined
    /** Order information provided by the user */
    order_info?: Types.OrderInfo | undefined
  }

  /** This object contains information about a paid media purchase. */
  export interface PaidMediaPurchased {
    /** User who purchased the media */
    from: Types.User
    /** Bot-specified paid media payload */
    paid_media_payload: string
  }

  /**
   * This object describes the state of a revenue withdrawal operation. Currently, it can be one of
   *
   * -   [RevenueWithdrawalStatePending](https://core.telegram.org/bots/api#revenuewithdrawalstatepending)
   * -   [RevenueWithdrawalStateSucceeded](https://core.telegram.org/bots/api#revenuewithdrawalstatesucceeded)
   * -   [RevenueWithdrawalStateFailed](https://core.telegram.org/bots/api#revenuewithdrawalstatefailed)
   */
  export type RevenueWithdrawalState = Types.RevenueWithdrawalStatePending | Types.RevenueWithdrawalStateSucceeded | Types.RevenueWithdrawalStateFailed

  /** The withdrawal is in progress. */
  export interface RevenueWithdrawalStatePending {
    /** Type of the state, always “pending” */
    type: 'pending'
  }

  /** The withdrawal succeeded. */
  export interface RevenueWithdrawalStateSucceeded {
    /** Type of the state, always “succeeded” */
    type: 'succeeded'
    /** Date the withdrawal was completed in Unix time */
    date: number
    /** An HTTPS URL that can be used to see transaction details */
    url: string
  }

  /** The withdrawal failed and the transaction was refunded. */
  export interface RevenueWithdrawalStateFailed {
    /** Type of the state, always “failed” */
    type: 'failed'
  }

  /** Contains information about the affiliate that received a commission via this transaction. */
  export interface AffiliateInfo {
    /** The bot or the user that received an affiliate commission if it was received by a bot or a user */
    affiliate_user?: Types.User | undefined
    /** The chat that received an affiliate commission if it was received by a chat */
    affiliate_chat?: Types.Chat | undefined
    /** The number of Telegram Stars received by the affiliate for each 1000 Telegram Stars received by the bot from referred users */
    commission_per_mille: number
    /** Integer amount of Telegram Stars received by the affiliate from the transaction, rounded to 0; can be negative for refunds */
    amount: number
    /** The number of 1/1000000000 shares of Telegram Stars received by the affiliate; from -999999999 to 999999999; can be negative for refunds */
    nanostar_amount?: number | undefined
  }

  /**
   * This object describes the source of a transaction, or its recipient for outgoing transactions. Currently, it can be one of
   *
   * -   [TransactionPartnerUser](https://core.telegram.org/bots/api#transactionpartneruser)
   * -   [TransactionPartnerChat](https://core.telegram.org/bots/api#transactionpartnerchat)
   * -   [TransactionPartnerAffiliateProgram](https://core.telegram.org/bots/api#transactionpartneraffiliateprogram)
   * -   [TransactionPartnerFragment](https://core.telegram.org/bots/api#transactionpartnerfragment)
   * -   [TransactionPartnerTelegramAds](https://core.telegram.org/bots/api#transactionpartnertelegramads)
   * -   [TransactionPartnerTelegramApi](https://core.telegram.org/bots/api#transactionpartnertelegramapi)
   * -   [TransactionPartnerOther](https://core.telegram.org/bots/api#transactionpartnerother)
   */
  export type TransactionPartner = Types.TransactionPartnerUser | Types.TransactionPartnerChat | Types.TransactionPartnerAffiliateProgram | Types.TransactionPartnerFragment | Types.TransactionPartnerTelegramAds | Types.TransactionPartnerTelegramApi | Types.TransactionPartnerOther

  /** Describes a transaction with a user. */
  export interface TransactionPartnerUser {
    /** Type of the transaction partner, always “user” */
    type: 'user'
    /** Type of the transaction, currently one of “invoice\_payment” for payments via invoices, “paid\_media\_payment” for payments for paid media, “gift\_purchase” for gifts sent by the bot, “premium\_purchase” for Telegram Premium subscriptions gifted by the bot, “business\_account\_transfer” for direct transfers from managed business accounts */
    transaction_type: 'invoice_payment' | 'paid_media_payment' | 'gift_purchase' | 'premium_purchase' | 'business_account_transfer'
    /** Information about the user */
    user: Types.User
    /** Information about the affiliate that received a commission via this transaction. Can be available only for “invoice\_payment” and “paid\_media\_payment” transactions. */
    affiliate?: Types.AffiliateInfo | undefined
    /** Bot-specified invoice payload. Can be available only for “invoice\_payment” transactions. */
    invoice_payload?: string | undefined
    /** The duration of the paid subscription. Can be available only for “invoice\_payment” transactions. */
    subscription_period?: number | undefined
    /** Information about the paid media bought by the user; for “paid\_media\_payment” transactions only */
    paid_media?: Array<Types.PaidMedia> | undefined
    /** Bot-specified paid media payload. Can be available only for “paid\_media\_payment” transactions. */
    paid_media_payload?: string | undefined
    /** The gift sent to the user by the bot; for “gift\_purchase” transactions only */
    gift?: Types.Gift | undefined
    /** Number of months the gifted Telegram Premium subscription will be active for; for “premium\_purchase” transactions only */
    premium_subscription_duration?: number | undefined
  }

  /** Describes a transaction with a chat. */
  export interface TransactionPartnerChat {
    /** Type of the transaction partner, always “chat” */
    type: 'chat'
    /** Information about the chat */
    chat: Types.Chat
    /** The gift sent to the chat by the bot */
    gift?: Types.Gift | undefined
  }

  /** Describes the affiliate program that issued the affiliate commission received via this transaction. */
  export interface TransactionPartnerAffiliateProgram {
    /** Type of the transaction partner, always “affiliate\_program” */
    type: 'affiliate_program'
    /** Information about the bot that sponsored the affiliate program */
    sponsor_user?: Types.User | undefined
    /** The number of Telegram Stars received by the bot for each 1000 Telegram Stars received by the affiliate program sponsor from referred users */
    commission_per_mille: number
  }

  /** Describes a withdrawal transaction with Fragment. */
  export interface TransactionPartnerFragment {
    /** Type of the transaction partner, always “fragment” */
    type: 'fragment'
    /** State of the transaction if the transaction is outgoing */
    withdrawal_state?: Types.RevenueWithdrawalState | undefined
  }

  /** Describes a withdrawal transaction to the Telegram Ads platform. */
  export interface TransactionPartnerTelegramAds {
    /** Type of the transaction partner, always “telegram\_ads” */
    type: 'telegram_ads'
  }

  /** Describes a transaction with payment for [paid broadcasting](https://core.telegram.org/bots/api#paid-broadcasts). */
  export interface TransactionPartnerTelegramApi {
    /** Type of the transaction partner, always “telegram\_api” */
    type: 'telegram_api'
    /** The number of successful requests that exceeded regular limits and were therefore billed */
    request_count: number
  }

  /** Describes a transaction with an unknown source or recipient. */
  export interface TransactionPartnerOther {
    /** Type of the transaction partner, always “other” */
    type: 'other'
  }

  /** Describes a Telegram Star transaction. Note that if the buyer initiates a chargeback with the payment provider from whom they acquired Stars (e.g., Apple, Google) following this transaction, the refunded Stars will be deducted from the bot's balance. This is outside of Telegram's control. */
  export interface StarTransaction {
    /** Unique identifier of the transaction. Coincides with the identifier of the original transaction for refund transactions. Coincides with _SuccessfulPayment.telegram\_payment\_charge\_id_ for successful incoming payments from users. */
    id: string
    /** Integer amount of Telegram Stars transferred by the transaction */
    amount: number
    /** The number of 1/1000000000 shares of Telegram Stars transferred by the transaction; from 0 to 999999999 */
    nanostar_amount?: number | undefined
    /** Date the transaction was created in Unix time */
    date: number
    /** Source of an incoming transaction (e.g., a user purchasing goods or services, Fragment refunding a failed withdrawal). Only for incoming transactions. */
    source?: Types.TransactionPartner | undefined
    /** Receiver of an outgoing transaction (e.g., a user for a purchase refund, Fragment for a withdrawal). Only for outgoing transactions. */
    receiver?: Types.TransactionPartner | undefined
  }

  /** Contains a list of Telegram Star transactions. */
  export interface StarTransactions {
    /** The list of transactions */
    transactions: Array<Types.StarTransaction>
  }

  /** Describes Telegram Passport data shared with the bot by the user. */
  export interface PassportData {
    /** Array with information shared with the bot about documents and other Telegram Passport elements */
    data: Array<Types.EncryptedPassportElement>
    /** Encrypted credentials required to decrypt the data */
    credentials: Types.EncryptedCredentials
  }

  /** This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB. */
  export interface PassportFile {
    /** Identifier for this file, which can be used to download or reuse the file */
    file_id: string
    /** Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file. */
    file_unique_id: string
    /** File size in bytes */
    file_size: number
    /** Unix time when the file was uploaded */
    file_date: number
  }

  /** Describes documents or other Telegram Passport elements shared with the bot by the user. */
  export interface EncryptedPassportElement {
    /** Element type. One of “personal\_details”, “passport”, “driver\_license”, “identity\_card”, “internal\_passport”, “address”, “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration”, “temporary\_registration”, “phone\_number”, “email”. */
    type: 'personal_details' | 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'address' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration' | 'phone_number' | 'email'
    /** Base64-encoded encrypted Telegram Passport element data provided by the user; available only for “personal\_details”, “passport”, “driver\_license”, “identity\_card”, “internal\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    data?: string | undefined
    /** User's verified phone number; available only for “phone\_number” type */
    phone_number?: string | undefined
    /** User's verified email address; available only for “email” type */
    email?: string | undefined
    /** Array of encrypted files with documents provided by the user; available only for “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration” and “temporary\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    files?: Array<Types.PassportFile> | undefined
    /** Encrypted file with the front side of the document, provided by the user; available only for “passport”, “driver\_license”, “identity\_card” and “internal\_passport”. The file can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    front_side?: Types.PassportFile | undefined
    /** Encrypted file with the reverse side of the document, provided by the user; available only for “driver\_license” and “identity\_card”. The file can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    reverse_side?: Types.PassportFile | undefined
    /** Encrypted file with the selfie of the user holding a document, provided by the user; available if requested for “passport”, “driver\_license”, “identity\_card” and “internal\_passport”. The file can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    selfie?: Types.PassportFile | undefined
    /** Array of encrypted files with translated versions of documents provided by the user; available if requested for “passport”, “driver\_license”, “identity\_card”, “internal\_passport”, “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration” and “temporary\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api#encryptedcredentials). */
    translation?: Array<Types.PassportFile> | undefined
    /** Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api#passportelementerrorunspecified) */
    hash: string
  }

  /** Describes data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes. */
  export interface EncryptedCredentials {
    /** Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api#encryptedpassportelement) decryption and authentication */
    data: string
    /** Base64-encoded data hash for data authentication */
    hash: string
    /** Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption */
    secret: string
  }

  /**
   * This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:
   *
   * -   [PassportElementErrorDataField](https://core.telegram.org/bots/api#passportelementerrordatafield)
   * -   [PassportElementErrorFrontSide](https://core.telegram.org/bots/api#passportelementerrorfrontside)
   * -   [PassportElementErrorReverseSide](https://core.telegram.org/bots/api#passportelementerrorreverseside)
   * -   [PassportElementErrorSelfie](https://core.telegram.org/bots/api#passportelementerrorselfie)
   * -   [PassportElementErrorFile](https://core.telegram.org/bots/api#passportelementerrorfile)
   * -   [PassportElementErrorFiles](https://core.telegram.org/bots/api#passportelementerrorfiles)
   * -   [PassportElementErrorTranslationFile](https://core.telegram.org/bots/api#passportelementerrortranslationfile)
   * -   [PassportElementErrorTranslationFiles](https://core.telegram.org/bots/api#passportelementerrortranslationfiles)
   * -   [PassportElementErrorUnspecified](https://core.telegram.org/bots/api#passportelementerrorunspecified)
   */
  export type PassportElementError = Types.PassportElementErrorDataField | Types.PassportElementErrorFrontSide | Types.PassportElementErrorReverseSide | Types.PassportElementErrorSelfie | Types.PassportElementErrorFile | Types.PassportElementErrorFiles | Types.PassportElementErrorTranslationFile | Types.PassportElementErrorTranslationFiles | Types.PassportElementErrorUnspecified

  /** Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes. */
  export interface PassportElementErrorDataField {
    /** Error source, must be _data_ */
    source: 'data'
    /** The section of the user's Telegram Passport which has the error, one of “personal\_details”, “passport”, “driver\_license”, “identity\_card”, “internal\_passport”, “address” */
    type: 'personal_details' | 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'address'
    /** Name of the data field which has the error */
    field_name: string
    /** Base64-encoded data hash */
    data_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes. */
  export interface PassportElementErrorFrontSide {
    /** Error source, must be _front\_side_ */
    source: 'front_side'
    /** The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\_license”, “identity\_card”, “internal\_passport” */
    type: 'passport' | 'driver_license' | 'identity_card' | 'internal_passport'
    /** Base64-encoded hash of the file with the front side of the document */
    file_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with the reverse side of a document. The error is considered resolved when the file with the reverse side of the document changes. */
  export interface PassportElementErrorReverseSide {
    /** Error source, must be _reverse\_side_ */
    source: 'reverse_side'
    /** The section of the user's Telegram Passport which has the issue, one of “driver\_license”, “identity\_card” */
    type: 'driver_license' | 'identity_card'
    /** Base64-encoded hash of the file with the reverse side of the document */
    file_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes. */
  export interface PassportElementErrorSelfie {
    /** Error source, must be _selfie_ */
    source: 'selfie'
    /** The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\_license”, “identity\_card”, “internal\_passport” */
    type: 'passport' | 'driver_license' | 'identity_card' | 'internal_passport'
    /** Base64-encoded hash of the file with the selfie */
    file_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes. */
  export interface PassportElementErrorFile {
    /** Error source, must be _file_ */
    source: 'file'
    /** The section of the user's Telegram Passport which has the issue, one of “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration”, “temporary\_registration” */
    type: 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'
    /** Base64-encoded file hash */
    file_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes. */
  export interface PassportElementErrorFiles {
    /** Error source, must be _files_ */
    source: 'files'
    /** The section of the user's Telegram Passport which has the issue, one of “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration”, “temporary\_registration” */
    type: 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'
    /** List of base64-encoded file hashes */
    file_hashes: Array<string>
    /** Error message */
    message: string
  }

  /** Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes. */
  export interface PassportElementErrorTranslationFile {
    /** Error source, must be _translation\_file_ */
    source: 'translation_file'
    /** Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\_license”, “identity\_card”, “internal\_passport”, “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration”, “temporary\_registration” */
    type: 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'
    /** Base64-encoded file hash */
    file_hash: string
    /** Error message */
    message: string
  }

  /** Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation changes. */
  export interface PassportElementErrorTranslationFiles {
    /** Error source, must be _translation\_files_ */
    source: 'translation_files'
    /** Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\_license”, “identity\_card”, “internal\_passport”, “utility\_bill”, “bank\_statement”, “rental\_agreement”, “passport\_registration”, “temporary\_registration” */
    type: 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'
    /** List of base64-encoded file hashes */
    file_hashes: Array<string>
    /** Error message */
    message: string
  }

  /** Represents an issue in an unspecified place. The error is considered resolved when new data is added. */
  export interface PassportElementErrorUnspecified {
    /** Error source, must be _unspecified_ */
    source: 'unspecified'
    /** Type of element of the user's Telegram Passport which has the issue */
    type: string
    /** Base64-encoded element hash */
    element_hash: string
    /** Error message */
    message: string
  }

  /** This object represents a game. Use BotFather to create and edit games; their short names will act as unique identifiers. */
  export interface Game {
    /** Title of the game */
    title: string
    /** Description of the game */
    description: string
    /** Photo that will be displayed in the game message in chats */
    photo: Array<Types.PhotoSize>
    /** Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api#editmessagetext). 0-4096 characters. */
    text?: string | undefined
    /** Special entities that appear in _text_, such as usernames, URLs, bot commands, etc. */
    text_entities?: Array<Types.MessageEntity> | undefined
    /** Animation that will be displayed in the game message in chats. Upload via [BotFather](https://t.me/botfather). */
    animation?: Types.Animation | undefined
  }

  /** A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game. */
  export interface CallbackGame {
  }

  /** This object represents one row of the high scores table for a game. */
  export interface GameHighScore {
    /** Position in high score table for the game */
    position: number
    /** User */
    user: Types.User
    /** Score */
    score: number
  }
}

export interface MethodParams {
  getUpdates: void | {
    /** Identifier of the first update to be returned. Must be greater by one than the highest among the identifiers of previously received updates. By default, updates starting with the earliest unconfirmed update are returned. An update is considered confirmed as soon as [getUpdates](https://core.telegram.org/bots/api#getupdates) is called with an _offset_ higher than its _update\_id_. The negative offset can be specified to retrieve updates starting from _\-offset_ update from the end of the updates queue. All previous updates will be forgotten. */
    offset?: number | undefined
    /** Limits the number of updates to be retrieved. Values between 1-100 are accepted. Defaults to 100. */
    limit?: number | undefined
    /** Timeout in seconds for long polling. Defaults to 0, i.e. usual short polling. Should be positive; short polling should be used for testing purposes only. */
    timeout?: number | undefined
    /**
     * An array of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See [Update](https://core.telegram.org/bots/api#update) for a complete list of available update types. Specify an empty list to receive all update types except _chat\_member_, _message\_reaction_, and _message\_reaction\_count_ (default). If not specified, the previous setting will be used.
     *
     * Please note that this parameter doesn't affect updates created before the call to getUpdates, so unwanted updates may be received for a short period of time.
     */
    allowed_updates?: Array<string> | undefined
  }
  setWebhook: {
    /** HTTPS URL to send updates to. Use an empty string to remove webhook integration. */
    url: string
    /** Upload your public key certificate so that the root certificate in use can be checked. See our [self-signed guide](https://core.telegram.org/bots/self-signed) for details. */
    certificate?: InputFile | undefined
    /** The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS */
    ip_address?: string | undefined
    /** The maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to _40_. Use lower values to limit the load on your bot's server, and higher values to increase your bot's throughput. */
    max_connections?: number | undefined
    /**
     * An array of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See [Update](https://core.telegram.org/bots/api#update) for a complete list of available update types. Specify an empty list to receive all update types except _chat\_member_, _message\_reaction_, and _message\_reaction\_count_ (default). If not specified, the previous setting will be used.
     *
     * Please note that this parameter doesn't affect updates created before the call to setWebhook, so unwanted updates may be received for a short period of time.
     */
    allowed_updates?: Array<string> | undefined
    /** Pass _True_ to drop all pending updates */
    drop_pending_updates?: boolean | undefined
    /** A secret token to be sent in a header “X-Telegram-Bot-Api-Secret-Token” in every webhook request, 1-256 characters. Only characters `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed. The header is useful to ensure that the request comes from a webhook set by you. */
    secret_token?: string | undefined
  }
  deleteWebhook: void | {
    /** Pass _True_ to drop all pending updates */
    drop_pending_updates?: boolean | undefined
  }
  getWebhookInfo: void | Record<string, never>
  getMe: void | Record<string, never>
  logOut: void | Record<string, never>
  close: void | Record<string, never>
  sendMessage: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Text of the message to be sent, 1-4096 characters after entities parsing */
    text: string
    /** Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in message text, which can be specified instead of _parse\_mode_ */
    entities?: Array<Types.MessageEntity> | undefined
    /** Link preview generation options for the message */
    link_preview_options?: Types.LinkPreviewOptions | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  forwardMessage: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be forwarded; required if the message is forwarded to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`) */
    from_chat_id: number | string
    /** New start timestamp for the forwarded video in the message */
    video_start_timestamp?: number | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the forwarded message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; only available when forwarding to private chats */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Message identifier in the chat specified in _from\_chat\_id_ */
    message_id: number
  }
  forwardMessages: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the messages will be forwarded; required if the messages are forwarded to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`) */
    from_chat_id: number | string
    /** An array of 1-100 identifiers of messages in the chat _from\_chat\_id_ to forward. The identifiers must be specified in a strictly increasing order. */
    message_ids: Array<number>
    /** Sends the messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the forwarded messages from forwarding and saving */
    protect_content?: boolean | undefined
  }
  copyMessage: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`) */
    from_chat_id: number | string
    /** Message identifier in the chat specified in _from\_chat\_id_ */
    message_id: number
    /** New start timestamp for the copied video in the message */
    video_start_timestamp?: number | undefined
    /** New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept. */
    caption?: string | undefined
    /** Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the new caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media. Ignored if a new caption isn't specified. */
    show_caption_above_media?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; only available when copying to private chats */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  copyMessages: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`) */
    from_chat_id: number | string
    /** An array of 1-100 identifiers of messages in the chat _from\_chat\_id_ to copy. The identifiers must be specified in a strictly increasing order. */
    message_ids: Array<number>
    /** Sends the messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent messages from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to copy the messages without their captions */
    remove_caption?: boolean | undefined
  }
  sendPhoto: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Photo to send. Pass a file\_id as String to send a photo that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a photo from the Internet, or upload a new photo using multipart/form-data. The photo must be at most 10 MB in size. The photo's width and height must not exceed 10000 in total. Width and height ratio must be at most 20. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    photo: InputFile | string
    /** Photo caption (may also be used when resending photos by _file\_id_), 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the photo needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendLivePhoto: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Live photo video to send. The video must be no longer than 10 seconds and must not exceed 10 MB in size. Pass a file\_id as String to send a video that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    live_photo: InputFile | string
    /** The static photo to send. Pass a file\_id as String to send a photo that exists on the Telegram servers (recommended) or upload a new photo using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending live photos by a URL is currently unsupported. */
    photo: InputFile | string
    /** Live photo caption (may also be used when resending live photos by _file\_id_), 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the live photo caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the live photo needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendAudio: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Audio file to send. Pass a file\_id as String to send an audio file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an audio file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    audio: InputFile | string
    /** Audio caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Duration of the audio in seconds */
    duration?: number | undefined
    /** Performer */
    performer?: string | undefined
    /** Track name */
    title?: string | undefined
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: InputFile | string | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendDocument: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** File to send. Pass a file\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    document: InputFile | string
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: InputFile | string | undefined
    /** Document caption (may also be used when resending documents by _file\_id_), 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Disables automatic server-side content type detection for files uploaded using multipart/form-data */
    disable_content_type_detection?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendVideo: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Video to send. Pass a file\_id as String to send a video that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a video from the Internet, or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    video: InputFile | string
    /** Duration of sent video in seconds */
    duration?: number | undefined
    /** Video width */
    width?: number | undefined
    /** Video height */
    height?: number | undefined
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: InputFile | string | undefined
    /** Cover for the video in the message. Pass a file\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\_attach\_name>” to upload a new one using multipart/form-data under <file\_attach\_name> name. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    cover?: InputFile | string | undefined
    /** Start timestamp for the video in the message */
    start_timestamp?: number | undefined
    /** Video caption (may also be used when resending videos by _file\_id_), 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the video needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
    /** Pass _True_ if the uploaded video is suitable for streaming */
    supports_streaming?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendAnimation: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Animation to send. Pass a file\_id as String to send an animation that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an animation from the Internet, or upload a new animation using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    animation: InputFile | string
    /** Duration of sent animation in seconds */
    duration?: number | undefined
    /** Animation width */
    width?: number | undefined
    /** Animation height */
    height?: number | undefined
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: InputFile | string | undefined
    /** Animation caption (may also be used when resending animations by _file\_id_), 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ if the animation needs to be covered with a spoiler animation */
    has_spoiler?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendVoice: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Audio file to send. Pass a file\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    voice: InputFile | string
    /** Voice message caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Duration of the voice message in seconds */
    duration?: number | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendVideoNote: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Video note to send. Pass a file\_id as String to send a video note that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Sending video notes by a URL is currently unsupported. */
    video_note: InputFile | string
    /** Duration of sent video in seconds */
    duration?: number | undefined
    /** Video width and height, i.e. diameter of the video message */
    length?: number | undefined
    /** Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://<file\_attach\_name>” if the thumbnail was uploaded using multipart/form-data under <file\_attach\_name>. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    thumbnail?: InputFile | string | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendWidget: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level. */
    html: string
    /** Width of the widget in logical pixels; omit if the widget must occupy the whole width of the message bubble. The width is clamped by the app to the range from 200 to the maximum width of the message bubble. */
    width?: number | undefined
    /** Height of the widget in logical pixels; omit if the height of the widget isn't fixed. The height is clamped by the app to the range 50-600. */
    height?: number | undefined
    /** Public data of the widget, 0-1024 bytes, which will be available wherever the widget is shown. If the widget is shared, then all messages with it will have the same public data. */
    public_data?: string | undefined
    /** Data of the widget, which is specific to the message, 0-1024 bytes */
    chat_data?: string | undefined
    /** Widget caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the widget */
    show_caption_above_media?: boolean | undefined
    /** Pass _True_ to allow the widget to send queries to the bot */
    allow_queries?: boolean | undefined
    /** Pass _True_ to create a shared widget, which can be sent again using the method [sendSharedWidget](https://core.telegram.org/bots/api#sendsharedwidget) */
    is_shared?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendSharedWidget: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Unique identifier of the shared widget */
    widget_id: string
    /** Data of the widget, which is specific to the message, 0-1024 bytes */
    chat_data?: string | undefined
    /** Widget caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the widget caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the widget */
    show_caption_above_media?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendPaidMedia: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. If the chat is a channel, all Telegram Star proceeds from this media will be credited to the chat's balance. Otherwise, they will be credited to the bot's balance. */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** The number of Telegram Stars that must be paid to buy access to the media; 1-25000 */
    star_count: number
    /** An array describing the media to be sent; up to 10 items */
    media: Array<Types.InputPaidMedia>
    /** Bot-defined paid media payload, 0-128 bytes. This will not be displayed to the user; use it for your internal processes. */
    payload?: string | undefined
    /** Media caption, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the media caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media */
    show_caption_above_media?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendMediaGroup: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An array describing messages to be sent, must include 2-10 items */
    media: Array<Types.InputMediaAudio | Types.InputMediaDocument | Types.InputMediaLivePhoto | Types.InputMediaPhoto | Types.InputMediaVideo>
    /** Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent messages from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
  }
  sendLocation: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Latitude of the location */
    latitude: number
    /** Longitude of the location */
    longitude: number
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
    /** Period in seconds during which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations)), must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely. Must be 0 for ephemeral messages. */
    live_period?: number | undefined
    /** For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified. */
    heading?: number | undefined
    /** For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified. */
    proximity_alert_radius?: number | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendVenue: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Latitude of the venue */
    latitude: number
    /** Longitude of the venue */
    longitude: number
    /** Name of the venue */
    title: string
    /** Address of the venue */
    address: string
    /** Foursquare identifier of the venue */
    foursquare_id?: string | undefined
    /** Foursquare type of the venue, if known. (For example, “arts\_entertainment/default”, “arts\_entertainment/aquarium” or “food/icecream”.) */
    foursquare_type?: string | undefined
    /** Google Places identifier of the venue */
    google_place_id?: string | undefined
    /** Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).) */
    google_place_type?: string | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendContact: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Contact's phone number */
    phone_number: string
    /** Contact's first name */
    first_name: string
    /** Contact's last name */
    last_name?: string | undefined
    /** Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes */
    vcard?: string | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendPoll: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Polls can't be sent to channel direct messages chats. */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Poll question, 1-300 characters */
    question: string
    /** Mode for parsing entities in the question. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Currently, only custom emoji entities are allowed. */
    question_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the poll question. It can be specified instead of _question\_parse\_mode_. */
    question_entities?: Array<Types.MessageEntity> | undefined
    /** An array of 1-12 answer options */
    options: Array<Types.InputPollOption>
    /** _True_, if the poll needs to be anonymous, defaults to _True_ */
    is_anonymous?: boolean | undefined
    /** Poll type, “quiz” or “regular”, defaults to “regular” */
    type?: 'quiz' | 'regular' | undefined
    /** Pass _True_ if the poll allows multiple answers, defaults to _False_ */
    allows_multiple_answers?: boolean | undefined
    /** Pass _True_ if the poll allows changing the chosen answer options, defaults to _False_ for quizzes and to _True_ for regular polls */
    allows_revoting?: boolean | undefined
    /** Pass _True_ if the poll options must be shown in random order */
    shuffle_options?: boolean | undefined
    /** Pass _True_ if answer options can be added to the poll after creation; not supported for anonymous polls and quizzes */
    allow_adding_options?: boolean | undefined
    /** Pass _True_ if poll results must be shown only after the poll closes */
    hide_results_until_closes?: boolean | undefined
    /** Pass _True_ if voting is limited to users who have been members of the chat where the poll is being sent for more than 24 hours; for channel chats only */
    members_only?: boolean | undefined
    /** An array of 0-12 two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes indicating the countries from which users can vote in the poll; for channel chats only. Use “FT” as a country code to allow users with anonymous numbers to vote. If omitted or empty, then users from any country can participate in the poll. */
    country_codes?: Array<string> | undefined
    /** An array of monotonically increasing 0-based identifiers of the correct answer options, required for polls in quiz mode */
    correct_option_ids?: Array<number> | undefined
    /** Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing */
    explanation?: string | undefined
    /** Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    explanation_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the poll explanation. It can be specified instead of _explanation\_parse\_mode_. */
    explanation_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the quiz explanation */
    explanation_media?: Types.InputPollMedia | undefined
    /** Amount of time in seconds the poll will be active after creation, 5-2628000. Can't be used together with _close\_date_. */
    open_period?: number | undefined
    /** Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 2628000 seconds in the future. Can't be used together with _open\_period_. */
    close_date?: number | undefined
    /** Pass _True_ if the poll needs to be immediately closed. This can be useful for poll preview. */
    is_closed?: boolean | undefined
    /** Description of the poll to be sent, 0-1024 characters after entities parsing */
    description?: string | undefined
    /** Mode for parsing entities in the poll description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    description_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the poll description, which can be specified instead of _description\_parse\_mode_ */
    description_entities?: Array<Types.MessageEntity> | undefined
    /** Media added to the poll description */
    media?: Types.InputPollMedia | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendChecklist: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id: string
    /** Unique identifier for the target chat or username of the target bot in the format `@username` */
    chat_id: number | string
    /** An object for the checklist to send */
    checklist: Types.InputChecklist
    /** Sends the message silently. Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message */
    message_effect_id?: string | undefined
    /** An object for description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  sendDice: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Emoji on which the dice throw animation is based. Currently, must be one of “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”, “![🎯](//telegram.org/img/emoji/40/F09F8EAF.png)”, “![🏀](//telegram.org/img/emoji/40/F09F8F80.png)”, “![⚽](//telegram.org/img/emoji/40/E29ABD.png)”, “![🎳](//telegram.org/img/emoji/40/F09F8EB3.png)”, or “![🎰](//telegram.org/img/emoji/40/F09F8EB0.png)”. Dice can have values 1-6 for “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”, “![🎯](//telegram.org/img/emoji/40/F09F8EAF.png)” and “![🎳](//telegram.org/img/emoji/40/F09F8EB3.png)”, values 1-5 for “![🏀](//telegram.org/img/emoji/40/F09F8F80.png)” and “![⚽](//telegram.org/img/emoji/40/E29ABD.png)”, and values 1-64 for “![🎰](//telegram.org/img/emoji/40/F09F8EB0.png)”. Defaults to “![🎲](//telegram.org/img/emoji/40/F09F8EB2.png)”. */
    emoji?: '🎲' | '🎯' | '🏀' | '⚽' | '🎳' | '🎰' | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendMessageDraft: {
    /** Unique identifier for the target private chat */
    chat_id: number
    /** Unique identifier for the target message thread */
    message_thread_id?: number | undefined
    /** Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation. */
    draft_id: number
    /** Text of the message to be sent, 0-4096 characters after entities parsing. Pass an empty text to show a “Thinking…” placeholder. */
    text?: string | undefined
    /** Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in message text, which can be specified instead of _parse\_mode_ */
    entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ to show the user a button to stop further drafts. The bot will receive an [Update](https://core.telegram.org/bots/api#update) “stopped\_message\_generation” if the user presses the button. */
    can_stop?: boolean | undefined
    /** Pass _True_ to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message. */
    keep_on_stop?: boolean | undefined
  }
  sendChatAction: {
    /** Unique identifier of the business connection on behalf of which the action will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot or supergroup in the format `@username`. Channel chats and channel direct messages chats aren't supported. */
    chat_id: number | string
    /** Unique identifier for the target message thread or topic of a forum; for supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Type of action to broadcast. Choose one, depending on what the user is about to receive: _typing_ for [text messages](https://core.telegram.org/bots/api#sendmessage), _upload\_photo_ for [photos](https://core.telegram.org/bots/api#sendphoto), _record\_video_ or _upload\_video_ for [videos](https://core.telegram.org/bots/api#sendvideo), _record\_voice_ or _upload\_voice_ for [voice notes](https://core.telegram.org/bots/api#sendvoice), _upload\_document_ for [general files](https://core.telegram.org/bots/api#senddocument), _choose\_sticker_ for [stickers](https://core.telegram.org/bots/api#sendsticker), _find\_location_ for [location data](https://core.telegram.org/bots/api#sendlocation), _record\_video\_note_ or _upload\_video\_note_ for [video notes](https://core.telegram.org/bots/api#sendvideonote). */
    action: 'typing' | 'upload_photo' | 'record_video' | 'upload_video' | 'record_voice' | 'upload_voice' | 'upload_document' | 'choose_sticker' | 'find_location' | 'record_video_note' | 'upload_video_note'
  }
  setMessageReaction: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Identifier of the target message. If the message belongs to a media group, the reaction is set to the first non-deleted message in the group instead. */
    message_id: number
    /** An array of reaction types to set on the message. Currently, as non-premium users, bots can set up to one reaction per message. A custom emoji reaction can be used if it is either already present on the message or explicitly allowed by chat administrators. Paid reactions can't be used by bots. */
    reaction?: Array<Types.ReactionType> | undefined
    /** Pass _True_ to set the reaction with a big animation */
    is_big?: boolean | undefined
  }
  getUserProfilePhotos: {
    /** Unique identifier of the target user */
    user_id: number
    /** Sequential number of the first photo to be returned. By default, all photos are returned. */
    offset?: number | undefined
    /** Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100. */
    limit?: number | undefined
  }
  getUserProfileAudios: {
    /** Unique identifier of the target user */
    user_id: number
    /** Sequential number of the first audio to be returned. By default, all audios are returned. */
    offset?: number | undefined
    /** Limits the number of audios to be retrieved. Values between 1-100 are accepted. Defaults to 100. */
    limit?: number | undefined
  }
  setUserEmojiStatus: {
    /** Unique identifier of the target user */
    user_id: number
    /** Custom emoji identifier of the emoji status to set. Pass an empty string to remove the status. */
    emoji_status_custom_emoji_id?: string | undefined
    /** Expiration date of the emoji status, if any */
    emoji_status_expiration_date?: number | undefined
  }
  getFile: {
    /** File identifier to get information about */
    file_id: string
  }
  banChatMember: {
    /** Unique identifier for the target group or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** Date when the user will be unbanned; Unix time. If the user is banned for more than 366 days or less than 30 seconds from the current time, they are considered to be banned forever. Applied for supergroups and channels only. */
    until_date?: number | undefined
    /** Pass _True_ to delete all messages from the chat for the user that is being removed. If _False_, the user will be able to see messages in the group that were sent before the user was removed. Always _True_ for supergroups and channels. */
    revoke_messages?: boolean | undefined
  }
  unbanChatMember: {
    /** Unique identifier for the target group or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** Do nothing if the user is not banned */
    only_if_banned?: boolean | undefined
  }
  restrictChatMember: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** An object for new user permissions */
    permissions: Types.ChatPermissions
    /** Pass _True_ if chat permissions are set independently. Otherwise, the _can\_send\_other\_messages_ and _can\_add\_web\_page\_previews_ permissions will imply the _can\_send\_messages_, _can\_send\_audios_, _can\_send\_documents_, _can\_send\_photos_, _can\_send\_videos_, _can\_send\_video\_notes_, and _can\_send\_voice\_notes_ permissions; the _can\_send\_polls_ permission will imply the _can\_send\_messages_ permission. */
    use_independent_chat_permissions?: boolean | undefined
    /** Date when restrictions will be lifted for the user; Unix time. If the user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever. */
    until_date?: number | undefined
  }
  promoteChatMember: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** Pass _True_ if the administrator's presence in the chat is hidden */
    is_anonymous?: boolean | undefined
    /** Pass _True_ if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege. */
    can_manage_chat?: boolean | undefined
    /** Pass _True_ if the administrator can delete messages of other users */
    can_delete_messages?: boolean | undefined
    /** Pass _True_ if the administrator can manage video chats */
    can_manage_video_chats?: boolean | undefined
    /** Pass _True_ if the administrator can restrict, ban or unban chat members, or access supergroup statistics. For backward compatibility, defaults to _True_ for promotions of channel administrators. */
    can_restrict_members?: boolean | undefined
    /** Pass _True_ if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by him) */
    can_promote_members?: boolean | undefined
    /** Pass _True_ if the administrator can change the chat title, photo and other settings */
    can_change_info?: boolean | undefined
    /** Pass _True_ if the administrator can invite new users to the chat */
    can_invite_users?: boolean | undefined
    /** Pass _True_ if the administrator can post stories to the chat */
    can_post_stories?: boolean | undefined
    /** Pass _True_ if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive */
    can_edit_stories?: boolean | undefined
    /** Pass _True_ if the administrator can delete stories posted by other users */
    can_delete_stories?: boolean | undefined
    /** Pass _True_ if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only */
    can_post_messages?: boolean | undefined
    /** Pass _True_ if the administrator can edit messages of other users and can pin messages; for channels only */
    can_edit_messages?: boolean | undefined
    /** Pass _True_ if the administrator can pin messages; for supergroups only */
    can_pin_messages?: boolean | undefined
    /** Pass _True_ if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only */
    can_manage_topics?: boolean | undefined
    /** Pass _True_ if the administrator can manage direct messages within the channel and decline suggested posts; for channels only */
    can_manage_direct_messages?: boolean | undefined
    /** Pass _True_ if the administrator can edit the tags of regular members; for groups and supergroups only */
    can_manage_tags?: boolean | undefined
    /** Pass _True_ if the administrator can manage chat welcome messages or directly send them in the case of bots */
    can_send_welcome_messages?: boolean | undefined
  }
  setChatAdministratorCustomTitle: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** New custom title for the administrator; 0-16 characters, emoji are not allowed */
    custom_title: string
  }
  setChatMemberTag: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
    /** New tag for the member; 0-16 characters, emoji are not allowed */
    tag?: string | undefined
  }
  banChatSenderChat: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target sender chat */
    sender_chat_id: number
  }
  unbanChatSenderChat: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target sender chat */
    sender_chat_id: number
  }
  setChatPermissions: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** An object for new default chat permissions */
    permissions: Types.ChatPermissions
    /** Pass _True_ if chat permissions are set independently. Otherwise, the _can\_send\_other\_messages_ and _can\_add\_web\_page\_previews_ permissions will imply the _can\_send\_messages_, _can\_send\_audios_, _can\_send\_documents_, _can\_send\_photos_, _can\_send\_videos_, _can\_send\_video\_notes_, and _can\_send\_voice\_notes_ permissions; the _can\_send\_polls_ permission will imply the _can\_send\_messages_ permission. */
    use_independent_chat_permissions?: boolean | undefined
  }
  exportChatInviteLink: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
  }
  createChatInviteLink: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Invite link name; 0-32 characters */
    name?: string | undefined
    /** Point in time (Unix timestamp) when the link will expire */
    expire_date?: number | undefined
    /** The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999 */
    member_limit?: number | undefined
    /** _True_, if users joining the chat via the link need to be approved by chat administrators. If _True_, _member\_limit_ can't be specified. */
    creates_join_request?: boolean | undefined
  }
  editChatInviteLink: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** The invite link to edit */
    invite_link: string
    /** Invite link name; 0-32 characters */
    name?: string | undefined
    /** Point in time (Unix timestamp) when the link will expire */
    expire_date?: number | undefined
    /** The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999 */
    member_limit?: number | undefined
    /** _True_, if users joining the chat via the link need to be approved by chat administrators. If _True_, _member\_limit_ can't be specified. */
    creates_join_request?: boolean | undefined
  }
  createChatSubscriptionInviteLink: {
    /** Unique identifier for the target channel chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Invite link name; 0-32 characters */
    name?: string | undefined
    /** The number of seconds the subscription will be active for before the next payment. Currently, it must always be 2592000 (30 days). */
    subscription_period: 2592000
    /** The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat; 1-10000 */
    subscription_price: number
  }
  editChatSubscriptionInviteLink: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** The invite link to edit */
    invite_link: string
    /** Invite link name; 0-32 characters */
    name?: string | undefined
  }
  revokeChatInviteLink: {
    /** Unique identifier of the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** The invite link to revoke */
    invite_link: string
  }
  approveChatJoinRequest: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
  }
  declineChatJoinRequest: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
  }
  answerChatJoinRequestQuery: {
    /** Unique identifier of the join request query */
    chat_join_request_query_id: string
    /** Result of the query. Must be either “approve” to allow the user to join the chat, “decline” to disallow the user to join the chat, or “queue” to leave the decision to other administrators. */
    result: 'approve' | 'decline' | 'queue'
  }
  sendChatJoinRequestWebApp: {
    /** Unique identifier of the join request query */
    chat_join_request_query_id: string
    /** An HTTPS URL of a Web App to be opened with additional data as specified in [Initializing Web Apps](https://core.telegram.org/bots/webapps#initializing-mini-apps) */
    web_app_url: string
  }
  setChatPhoto: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** New chat photo, uploaded using multipart/form-data */
    photo: InputFile
  }
  deleteChatPhoto: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
  }
  setChatTitle: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** New chat title, 1-128 characters */
    title: string
  }
  setChatDescription: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** New chat description, 0-255 characters */
    description?: string | undefined
  }
  pinChatMessage: {
    /** Unique identifier of the business connection on behalf of which the message will be pinned */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Identifier of a message to pin */
    message_id: number
    /** Pass _True_ if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats. */
    disable_notification?: boolean | undefined
  }
  unpinChatMessage: {
    /** Unique identifier of the business connection on behalf of which the message will be unpinned */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Identifier of the message to unpin. Required if _business\_connection\_id_ is specified. If not specified, the most recent pinned message (by sending date) will be unpinned. */
    message_id?: number | undefined
  }
  unpinAllChatMessages: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
  }
  leaveChat: {
    /** Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`. Channel direct messages chats aren't supported; leave the corresponding channel instead. */
    chat_id: number | string
  }
  getChat: {
    /** Unique identifier for the target chat or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
  }
  getChatAdministrators: {
    /** Unique identifier for the target chat or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
    /** Pass _True_ to additionally receive all bots that are administrators of the chat. By default, bots other than the current bot are omitted. */
    return_bots?: boolean | undefined
  }
  getChatMemberCount: {
    /** Unique identifier for the target chat or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
  }
  getChatMember: {
    /** Unique identifier for the target chat or username of the target supergroup or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
  }
  getChatShareThemeBackdrops: void | Record<string, never>
  getUserPersonalChatMessages: {
    /** Unique identifier for the target user */
    user_id: number
    /** The maximum number of messages to return; 1-20 */
    limit: number
  }
  setChatStickerSet: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Name of the sticker set to be set as the group sticker set */
    sticker_set_name: string
  }
  deleteChatStickerSet: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  getForumTopicIconStickers: void | Record<string, never>
  createForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Topic name, 1-128 characters */
    name: string
    /** Color of the topic icon in RGB format. Currently, must be one of 7322096 (0x6FB9F0), 16766590 (0xFFD67E), 13338331 (0xCB86DB), 9367192 (0x8EEE98), 16749490 (0xFF93B2), or 16478047 (0xFB6F5F). */
    icon_color?: 7322096 | 16766590 | 13338331 | 9367192 | 16749490 | 16478047 | undefined
    /** Unique identifier of the custom emoji shown as the topic icon. Use [getForumTopicIconStickers](https://core.telegram.org/bots/api#getforumtopiciconstickers) to get all allowed custom emoji identifiers. */
    icon_custom_emoji_id?: string | undefined
  }
  editForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread of the forum topic */
    message_thread_id: number
    /** New topic name, 0-128 characters. If not specified or empty, the current name of the topic will be kept. */
    name?: string | undefined
    /** New unique identifier of the custom emoji shown as the topic icon. Use [getForumTopicIconStickers](https://core.telegram.org/bots/api#getforumtopiciconstickers) to get all allowed custom emoji identifiers. Pass an empty string to remove the icon. If not specified, the current icon will be kept. */
    icon_custom_emoji_id?: string | undefined
  }
  closeForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread of the forum topic */
    message_thread_id: number
  }
  reopenForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread of the forum topic */
    message_thread_id: number
  }
  deleteForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread of the forum topic */
    message_thread_id: number
  }
  unpinAllForumTopicMessages: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread of the forum topic */
    message_thread_id: number
  }
  editGeneralForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** New topic name, 1-128 characters */
    name: string
  }
  closeGeneralForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  reopenGeneralForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  hideGeneralForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  unhideGeneralForumTopic: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  unpinAllGeneralForumTopicMessages: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
  }
  answerCallbackQuery: {
    /** Unique identifier for the query to be answered */
    callback_query_id: string
    /** Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters. */
    text?: string | undefined
    /** If _True_, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to _False_. */
    show_alert?: boolean | undefined
    /**
     * URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api#game) and accepted the conditions via [@BotFather](https://t.me/botfather), specify the URL that opens your game - note that this will only work if the query comes from a [_callback\_game_](https://core.telegram.org/bots/api#inlinekeyboardbutton) button.
     *
     * Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.
     */
    url?: string | undefined
    /** The maximum amount of time in seconds that the result of the callback query may be cached client-side. Defaults to 0. */
    cache_time?: number | undefined
  }
  answerWidgetQuery: {
    /** Unique identifier for the query to be answered */
    widget_query_id: string
    /** Data to be returned to the widget, 0-1024 bytes */
    data?: string | undefined
  }
  answerGuestQuery: {
    /** Unique identifier for the query to be answered */
    guest_query_id: string
    /** An object describing the message to be sent */
    result: Types.InlineQueryResult
  }
  getUserChatBoosts: {
    /** Unique identifier for the chat or username of the channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier of the target user */
    user_id: number
  }
  getBusinessConnection: {
    /** Unique identifier of the business connection */
    business_connection_id: string
  }
  getManagedBotToken: {
    /** User identifier of the managed bot whose token will be returned */
    user_id: number
  }
  replaceManagedBotToken: {
    /** User identifier of the managed bot whose token will be replaced */
    user_id: number
  }
  getManagedBotAccessSettings: {
    /** User identifier of the managed bot whose access settings will be returned */
    user_id: number
  }
  setManagedBotAccessSettings: {
    /** User identifier of the managed bot whose access settings will be changed */
    user_id: number
    /** Pass _True_ if only selected users can access the bot. The bot's owner can always access it. */
    is_access_restricted: boolean
    /** An array of up to 10 identifiers of users who will have access to the bot in addition to its owner. Ignored if _is\_access\_restricted_ is _False_. */
    added_user_ids?: Array<number> | undefined
  }
  setMySettings: void | {
    /** Pass _True_ to enable [inline mode](https://core.telegram.org/bots/api#inline-mode) for the bot or _False_ to disable it */
    supports_inline_queries?: boolean | undefined
    /** New placeholder for inline queries, which is shown in the input field after the bot's username. Pass an empty string to use the default placeholder. */
    inline_query_placeholder?: string | undefined
    /** Pass _True_ to request the location of the user with every inline query to the bot or _False_ to stop requesting it */
    needs_inline_query_location?: boolean | undefined
    /** Denominator of the share of [chosen inline results](https://core.telegram.org/bots/api#choseninlineresult) received by the bot; the bot receives 1 out of _inline\_feedback\_share\_denominator_ chosen results. Must be one of 1, 10, 100, or 1000. Pass 0 to stop receiving chosen inline results. */
    inline_feedback_share_denominator?: 1 | 10 | 100 | 1000 | 0 | undefined
    /** Pass _True_ to allow adding the bot to groups or _False_ to disallow it */
    can_join_groups?: boolean | undefined
    /** Pass _True_ to disable [privacy mode](https://core.telegram.org/bots/features#privacy-mode) for the bot or _False_ to enable it */
    can_read_all_group_messages?: boolean | undefined
    /** Pass _True_ to allow connecting the bot to user accounts to manage them or _False_ to disallow it */
    can_connect_to_business?: boolean | undefined
    /** Pass _True_ to allow creating other bots that will be controlled by the bot or _False_ to disallow it */
    can_manage_bots?: boolean | undefined
    /** Pass _True_ to allow guest queries to the bot from chats it isn't a member of or _False_ to disallow them */
    supports_guest_queries?: boolean | undefined
    /** Pass _True_ to allow assigning the bot to process join request queries or _False_ to disallow it */
    supports_join_request_queries?: boolean | undefined
    /** Pass _True_ to enable forum topic mode in private chats with the bot or _False_ to disable it */
    has_topics_enabled?: boolean | undefined
    /** Pass _True_ to allow users to create and delete topics in private chats with the bot or _False_ to disallow it */
    allows_users_to_create_topics?: boolean | undefined
    /** Pass _True_ to show topics in private chats with the bot in a sidebar or _False_ to stop showing them in a sidebar */
    has_topic_sidebar?: boolean | undefined
    /** Pass _True_ to allow the bot to communicate with other bots in groups, private chats, and through business accounts or _False_ to disallow it */
    can_communicate_with_bots?: boolean | undefined
    /** Mode in which the bot receives [callback queries](https://core.telegram.org/bots/api#callbackquery) from buttons in messages sent by the bot. Must be one of “default” (the field _message_ is always used and contains an [InaccessibleMessage](https://core.telegram.org/bots/api#inaccessiblemessage) if the message is inaccessible to the bot), “auto” (the field _inline\_message\_id_ is used instead of the field _message_ if the message is inaccessible to the bot; the field _message_ can still contain an inaccessible message if the message has just been deleted), or “inline” (the field _inline\_message\_id_ is always used instead of the field _message_). */
    callback_query_mode?: 'default' | 'auto' | 'inline' | undefined
  }
  setMyCommands: {
    /** An array of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified. */
    commands: Array<Types.BotCommand>
    /** An object, describing scope of users for which the commands are relevant. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault). */
    scope?: Types.BotCommandScope | undefined
    /** A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands. */
    language_code?: string | undefined
  }
  deleteMyCommands: void | {
    /** An object, describing scope of users for which the commands are relevant. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault). */
    scope?: Types.BotCommandScope | undefined
    /** A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands. */
    language_code?: string | undefined
  }
  getMyCommands: void | {
    /** An object, describing scope of users. Defaults to [BotCommandScopeDefault](https://core.telegram.org/bots/api#botcommandscopedefault). */
    scope?: Types.BotCommandScope | undefined
    /** A two-letter ISO 639-1 language code or an empty string */
    language_code?: string | undefined
  }
  setMyName: void | {
    /** New bot name; 0-64 characters. Pass an empty string to remove the dedicated name for the given language. */
    name?: string | undefined
    /** A two-letter ISO 639-1 language code. If empty, the name will be shown to all users for whose language there is no dedicated name. */
    language_code?: string | undefined
  }
  getMyName: void | {
    /** A two-letter ISO 639-1 language code or an empty string */
    language_code?: string | undefined
  }
  setMyDescription: void | {
    /** New bot description; 0-512 characters. Pass an empty string to remove the dedicated description for the given language. */
    description?: string | undefined
    /** A two-letter ISO 639-1 language code. If empty, the description will be applied to all users for whose language there is no dedicated description. */
    language_code?: string | undefined
  }
  getMyDescription: void | {
    /** A two-letter ISO 639-1 language code or an empty string */
    language_code?: string | undefined
  }
  setMyShortDescription: void | {
    /** New short description for the bot; 0-120 characters. Pass an empty string to remove the dedicated short description for the given language. */
    short_description?: string | undefined
    /** A two-letter ISO 639-1 language code. If empty, the short description will be applied to all users for whose language there is no dedicated short description. */
    language_code?: string | undefined
  }
  getMyShortDescription: void | {
    /** A two-letter ISO 639-1 language code or an empty string */
    language_code?: string | undefined
  }
  setMyProfilePhoto: {
    /** The new profile photo to set */
    photo: Types.InputProfilePhoto
  }
  removeMyProfilePhoto: void | Record<string, never>
  setChatMenuButton: void | {
    /** Unique identifier for the target private chat. If not specified, the bot's default menu button will be changed. */
    chat_id?: number | undefined
    /** An object for the bot's new menu button. Defaults to [MenuButtonDefault](https://core.telegram.org/bots/api#menubuttondefault). */
    menu_button?: Types.MenuButton | undefined
  }
  getChatMenuButton: void | {
    /** Unique identifier for the target private chat. If not specified, the bot's default menu button will be returned. */
    chat_id?: number | undefined
  }
  setMyDefaultAdministratorRights: void | {
    /** An object describing new default administrator rights. If not specified, the default administrator rights will be cleared. */
    rights?: Types.ChatAdministratorRights | undefined
    /** Pass _True_ to change the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be changed. */
    for_channels?: boolean | undefined
  }
  getMyDefaultAdministratorRights: void | {
    /** Pass _True_ to get the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be returned. */
    for_channels?: boolean | undefined
  }
  getAvailableGifts: void | Record<string, never>
  sendGift: {
    /** Required if _chat\_id_ is not specified. Unique identifier of the target user who will receive the gift. */
    user_id?: number | undefined
    /** Required if _user\_id_ is not specified. Unique identifier for the chat that will receive the gift or username of the channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Identifier of the gift; limited gifts can't be sent to channel chats */
    gift_id: string
    /** Pass _True_ to pay for the gift upgrade from the bot's balance, thereby making the upgrade free for the receiver */
    pay_for_upgrade?: boolean | undefined
    /** Text that will be shown along with the gift; 0-128 characters */
    text?: string | undefined
    /** Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom\_emoji”, and “date\_time” are ignored. */
    text_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the gift text. It can be specified instead of _text\_parse\_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, and “custom\_emoji” are ignored. */
    text_entities?: Array<Types.MessageEntity> | undefined
  }
  giftPremiumSubscription: {
    /** Unique identifier of the target user who will receive a Telegram Premium subscription */
    user_id: number
    /** Number of months the Telegram Premium subscription will be active for the user; must be one of 3, 6, or 12 */
    month_count: 3 | 6 | 12
    /** Number of Telegram Stars to pay for the Telegram Premium subscription; must be 1000 for 3 months, 1500 for 6 months, and 2500 for 12 months */
    star_count: 1000 | 1500 | 2500
    /** Text that will be shown along with the service message about the subscription; 0-128 characters */
    text?: string | undefined
    /** Mode for parsing entities in the text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom\_emoji”, and “date\_time” are ignored. */
    text_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the gift text. It can be specified instead of _text\_parse\_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, and “custom\_emoji” are ignored. */
    text_entities?: Array<Types.MessageEntity> | undefined
  }
  verifyUser: {
    /** Unique identifier of the target user */
    user_id: number
    /** Custom description for the verification; 0-70 characters. Must be empty if the organization isn't allowed to provide a custom verification description. */
    custom_description?: string | undefined
    /** Mode for parsing entities in the custom description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Only “text\_link” entities are supported. */
    custom_description_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the custom description, which can be specified instead of _custom\_description\_parse\_mode_. Only “text\_link” entities are supported. */
    custom_description_entities?: Array<Types.MessageEntity> | undefined
  }
  verifyChat: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Channel direct messages chats can't be verified. */
    chat_id: number | string
    /** Custom description for the verification; 0-70 characters. Must be empty if the organization isn't allowed to provide a custom verification description. */
    custom_description?: string | undefined
    /** Mode for parsing entities in the custom description. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. Only “text\_link” entities are supported. */
    custom_description_parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the custom description, which can be specified instead of _custom\_description\_parse\_mode_. Only “text\_link” entities are supported. */
    custom_description_entities?: Array<Types.MessageEntity> | undefined
  }
  removeUserVerification: {
    /** Unique identifier of the target user */
    user_id: number
  }
  removeChatVerification: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
  }
  readBusinessMessage: {
    /** Unique identifier of the business connection on behalf of which to read the message */
    business_connection_id: string
    /** Unique identifier of the chat in which the message was received. The chat must have been active in the last 24 hours. */
    chat_id: number
    /** Unique identifier of the message to mark as read */
    message_id: number
  }
  deleteBusinessMessages: {
    /** Unique identifier of the business connection on behalf of which to delete the messages */
    business_connection_id: string
    /** An array of 1-100 identifiers of messages to delete. All messages must be from the same chat. See [deleteMessage](https://core.telegram.org/bots/api#deletemessage) for limitations on which messages can be deleted. */
    message_ids: Array<number>
  }
  setBusinessAccountName: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** The new value of the first name for the business account; 1-64 characters */
    first_name: string
    /** The new value of the last name for the business account; 0-64 characters */
    last_name?: string | undefined
  }
  setBusinessAccountUsername: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** The new value of the username for the business account; 0-32 characters */
    username?: string | undefined
  }
  setBusinessAccountBio: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** The new value of the bio for the business account; 0-140 characters */
    bio?: string | undefined
  }
  setBusinessAccountProfilePhoto: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** The new profile photo to set */
    photo: Types.InputProfilePhoto
    /** Pass _True_ to set the public photo, which will be visible even if the main photo is hidden by the business account's privacy settings. An account can have only one public photo. */
    is_public?: boolean | undefined
  }
  removeBusinessAccountProfilePhoto: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Pass _True_ to remove the public photo, which is visible even if the main photo is hidden by the business account's privacy settings. After the main photo is removed, the previous profile photo (if present) becomes the main photo. */
    is_public?: boolean | undefined
  }
  setBusinessAccountGiftSettings: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Pass _True_ if a button for sending a gift to the user or by the business account must always be shown in the input field */
    show_gift_button: boolean
    /** Types of gifts accepted by the business account */
    accepted_gift_types: Types.AcceptedGiftTypes
  }
  getBusinessAccountStarBalance: {
    /** Unique identifier of the business connection */
    business_connection_id: string
  }
  transferBusinessAccountStars: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Number of Telegram Stars to transfer; 1-10000 */
    star_count: number
  }
  getBusinessAccountGifts: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Pass _True_ to exclude gifts that aren't saved to the account's profile page */
    exclude_unsaved?: boolean | undefined
    /** Pass _True_ to exclude gifts that are saved to the account's profile page */
    exclude_saved?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased an unlimited number of times */
    exclude_unlimited?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique */
    exclude_limited_upgradable?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique */
    exclude_limited_non_upgradable?: boolean | undefined
    /** Pass _True_ to exclude unique gifts */
    exclude_unique?: boolean | undefined
    /** Pass _True_ to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram */
    exclude_from_blockchain?: boolean | undefined
    /** Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination. */
    sort_by_price?: boolean | undefined
    /** Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results */
    offset?: string | undefined
    /** The maximum number of gifts to be returned; 1-100. Defaults to 100. */
    limit?: number | undefined
  }
  getUserGifts: {
    /** Unique identifier of the user */
    user_id: number
    /** Pass _True_ to exclude gifts that can be purchased an unlimited number of times */
    exclude_unlimited?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique */
    exclude_limited_upgradable?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique */
    exclude_limited_non_upgradable?: boolean | undefined
    /** Pass _True_ to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram */
    exclude_from_blockchain?: boolean | undefined
    /** Pass _True_ to exclude unique gifts */
    exclude_unique?: boolean | undefined
    /** Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination. */
    sort_by_price?: boolean | undefined
    /** Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results */
    offset?: string | undefined
    /** The maximum number of gifts to be returned; 1-100. Defaults to 100. */
    limit?: number | undefined
  }
  getChatGifts: {
    /** Unique identifier for the target chat or username of the target channel in the format `@username` */
    chat_id: number | string
    /** Pass _True_ to exclude gifts that aren't saved to the chat's profile page. Always _True_, unless the bot has the _can\_post\_messages_ administrator right in the channel. */
    exclude_unsaved?: boolean | undefined
    /** Pass _True_ to exclude gifts that are saved to the chat's profile page. Always _False_, unless the bot has the _can\_post\_messages_ administrator right in the channel. */
    exclude_saved?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased an unlimited number of times */
    exclude_unlimited?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can be upgraded to unique */
    exclude_limited_upgradable?: boolean | undefined
    /** Pass _True_ to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique */
    exclude_limited_non_upgradable?: boolean | undefined
    /** Pass _True_ to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram */
    exclude_from_blockchain?: boolean | undefined
    /** Pass _True_ to exclude unique gifts */
    exclude_unique?: boolean | undefined
    /** Pass _True_ to sort results by gift price instead of send date. Sorting is applied before pagination. */
    sort_by_price?: boolean | undefined
    /** Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results */
    offset?: string | undefined
    /** The maximum number of gifts to be returned; 1-100. Defaults to 100. */
    limit?: number | undefined
  }
  getUniqueGift: {
    /** Unique name of the gift */
    name: string
  }
  convertGiftToStars: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the regular gift that should be converted to Telegram Stars */
    owned_gift_id: string
  }
  upgradeGift: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the regular gift that should be upgraded to a unique one */
    owned_gift_id: string
    /** Pass _True_ to keep the original gift text, sender and receiver in the upgraded gift */
    keep_original_details?: boolean | undefined
    /** The amount of Telegram Stars that will be paid for the upgrade from the business account balance. If `gift.prepaid_upgrade_star_count > 0`, then pass 0; otherwise, the _can\_transfer\_stars_ business bot right is required and `gift.upgrade_star_count` must be passed. */
    star_count?: number | undefined
  }
  transferGift: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the unique gift that should be transferred */
    owned_gift_id: string
    /** Unique identifier of the chat which will own the gift. The chat must have been active in the last 24 hours. */
    new_owner_chat_id: number
    /** The amount of Telegram Stars that will be paid for the transfer from the business account balance. If positive, then the _can\_transfer\_stars_ business bot right is required. */
    star_count?: number | undefined
  }
  deleteBusinessAccountGift: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the regular gift that should be deleted */
    owned_gift_id: string
  }
  postStory: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Content of the story */
    content: Types.InputStoryContent
    /** Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400` */
    active_period: 21600 | 43200 | 86400 | 172800
    /** Caption of the story, 0-2048 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the story caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** An array of clickable areas to be shown on the story */
    areas?: Array<Types.StoryArea> | undefined
    /** Pass _True_ to keep the story accessible after it expires */
    post_to_chat_page?: boolean | undefined
    /** Pass _True_ if the content of the story must be protected from forwarding and screenshotting */
    protect_content?: boolean | undefined
  }
  repostStory: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the chat which posted the story that should be reposted */
    from_chat_id: number
    /** Unique identifier of the story that should be reposted */
    from_story_id: number
    /** Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400` */
    active_period: 21600 | 43200 | 86400 | 172800
    /** Pass _True_ to keep the story accessible after it expires */
    post_to_chat_page?: boolean | undefined
    /** Pass _True_ if the content of the story must be protected from forwarding and screenshotting */
    protect_content?: boolean | undefined
  }
  editStory: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the story to edit */
    story_id: number
    /** Content of the story */
    content: Types.InputStoryContent
    /** Caption of the story, 0-2048 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the story caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** An array of clickable areas to be shown on the story */
    areas?: Array<Types.StoryArea> | undefined
  }
  deleteStory: {
    /** Unique identifier of the business connection */
    business_connection_id: string
    /** Unique identifier of the story to delete */
    story_id: number
  }
  answerWebAppQuery: {
    /** Unique identifier for the query to be answered */
    web_app_query_id: string
    /** An object describing the message to be sent */
    result: Types.InlineQueryResult
  }
  savePreparedInlineMessage: {
    /** Unique identifier of the target user that can use the prepared message */
    user_id: number
    /** An object describing the message to be sent */
    result: Types.InlineQueryResult
    /** Pass _True_ if the message can be sent to private chats with users */
    allow_user_chats?: boolean | undefined
    /** Pass _True_ if the message can be sent to private chats with bots */
    allow_bot_chats?: boolean | undefined
    /** Pass _True_ if the message can be sent to group and supergroup chats */
    allow_group_chats?: boolean | undefined
    /** Pass _True_ if the message can be sent to channel chats */
    allow_channel_chats?: boolean | undefined
  }
  savePreparedKeyboardButton: {
    /** Unique identifier of the target user that can use the button */
    user_id: number
    /** An object describing the button to be saved. The button must be of the type _request\_users_, _request\_chat_, or _request\_managed\_bot_. */
    button: Types.KeyboardButton
  }
  editMessageText: void | {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message to edit. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** New text of the message, 1-4096 characters after entity parsing; required if _rich\_message_ isn't specified */
    text?: string | undefined
    /** Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in message text, which can be specified instead of _parse\_mode_ */
    entities?: Array<Types.MessageEntity> | undefined
    /** Link preview generation options for the message */
    link_preview_options?: Types.LinkPreviewOptions | undefined
    /** New rich content of the message; required if _text_ isn't specified. Direct upload of new files and explicit upload of files by a URL aren't supported when an inline message is edited. */
    rich_message?: Types.InputRichMessage | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editMessageCaption: void | {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message to edit. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** New caption of the message, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media. Supported only for animation, live photo, paid media, photo, video and widget messages. */
    show_caption_above_media?: boolean | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editMessageMedia: {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message to edit. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** An object for the new media content of the message */
    media: Types.InputMedia
    /** An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editMessageLiveLocation: {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message to edit. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** Latitude of new location */
    latitude: number
    /** Longitude of new location */
    longitude: number
    /** New period in seconds during which the location can be updated, starting from the message send date. If 0x7FFFFFFF is specified, then the location can be updated forever. Otherwise, the new value must not exceed the current _live\_period_ by more than a day, and the live location expiration date must remain within the next 90 days. If not specified, then _live\_period_ remains unchanged. */
    live_period?: number | undefined
    /** The radius of uncertainty for the location, measured in meters; 0-1500 */
    horizontal_accuracy?: number | undefined
    /** Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified. */
    heading?: number | undefined
    /** The maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified. */
    proximity_alert_radius?: number | undefined
    /** An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  stopMessageLiveLocation: void | {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message with live location to stop. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** An object for a new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editMessageChecklist: {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id: string
    /** Unique identifier for the target chat or username of the target bot in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message */
    message_id: number
    /** An object for the new checklist */
    checklist: Types.InputChecklist
    /** An object for the new [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) for the message */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editMessageWidgetData: void | {
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target supergroup in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message with the widget. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data. If omitted, then the public data isn't changed. */
    public_data?: string | undefined
    /** New data of the widget, which is specific to the message, 0-1024 bytes; pass an empty string to remove the data. If omitted, then the data isn't changed. */
    chat_data?: string | undefined
  }
  editSharedWidgetData: {
    /** Unique identifier of the shared widget */
    widget_id: string
    /** New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data */
    public_data: string
    /** The maximum amount of time in seconds that the public data of the widget may be cached client-side; 5-3600. If omitted, then the current value is kept, which is 30 by default. */
    cache_time?: number | undefined
  }
  editMessageReplyMarkup: void | {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. */
    chat_id?: number | string | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the message to edit. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  stopPoll: {
    /** Unique identifier of the business connection on behalf of which the message to be edited was sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Identifier of the original message with the poll */
    message_id: number
    /** An object for a new message [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editEphemeralMessageText: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user who received the message */
    receiver_user_id: number
    /** Identifier of the ephemeral message to edit */
    ephemeral_message_id: number
    /** New text of the message, 1-4096 characters after entity parsing; required if _rich\_message_ isn't specified */
    text?: string | undefined
    /** Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in message text, which can be specified instead of _parse\_mode_ */
    entities?: Array<Types.MessageEntity> | undefined
    /** New rich content of the message; required if _text_ isn't specified */
    rich_message?: Types.InputRichMessage | undefined
    /** Link preview generation options for the message */
    link_preview_options?: Types.LinkPreviewOptions | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editEphemeralMessageMedia: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user who received the message */
    receiver_user_id: number
    /** Identifier of the ephemeral message to edit */
    ephemeral_message_id: number
    /** An object for the new media content of the message */
    media: Types.InputMedia
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editEphemeralMessageCaption: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user who received the message */
    receiver_user_id: number
    /** Identifier of the ephemeral message to edit */
    ephemeral_message_id: number
    /** New caption of the message, 0-1024 characters after entities parsing */
    caption?: string | undefined
    /** Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api#formatting-options) for more details. */
    parse_mode?: 'HTML' | 'MarkdownV2' | 'Markdown' | undefined
    /** An array of special entities that appear in the caption, which can be specified instead of _parse\_mode_ */
    caption_entities?: Array<Types.MessageEntity> | undefined
    /** Pass _True_ if the caption must be shown above the message media. Supported only for animation, live photo, photo and video messages. */
    show_caption_above_media?: boolean | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  editEphemeralMessageReplyMarkup: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user who received the message */
    receiver_user_id: number
    /** Identifier of the ephemeral message to edit */
    ephemeral_message_id: number
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards) */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  approveSuggestedPost: {
    /** Unique identifier for the target direct messages chat */
    chat_id: number
    /** Identifier of a suggested post message to approve */
    message_id: number
    /** Point in time (Unix timestamp) when the post is expected to be published; omit if the date has already been specified when the suggested post was created. If specified, then the date must not be more than 2678400 seconds (30 days) in the future. */
    send_date?: number | undefined
  }
  declineSuggestedPost: {
    /** Unique identifier for the target direct messages chat */
    chat_id: number
    /** Identifier of a suggested post message to decline */
    message_id: number
    /** Comment for the creator of the suggested post; 0-128 characters */
    comment?: string | undefined
  }
  deleteMessage: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Identifier of the message to delete */
    message_id: number
  }
  deleteMessages: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** An array of 1-100 identifiers of messages to delete. See [deleteMessage](https://core.telegram.org/bots/api#deletemessage) for limitations on which messages can be deleted. */
    message_ids: Array<number>
  }
  deleteEphemeralMessage: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user who received the message */
    receiver_user_id: number
    /** Identifier of the ephemeral message to delete */
    ephemeral_message_id: number
  }
  deleteMessageReaction: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the target message */
    message_id: number
    /** Identifier of the user whose reaction will be removed, if the reaction was added by a user */
    user_id?: number | undefined
    /** Identifier of the chat whose reaction will be removed, if the reaction was added by a chat */
    actor_chat_id?: number | undefined
  }
  deleteAllMessageReactions: {
    /** Unique identifier for the target chat or username of the target supergroup in the format `@username` */
    chat_id: number | string
    /** Identifier of the user whose reactions will be removed, if the reactions were added by a user */
    user_id?: number | undefined
    /** Identifier of the chat whose reactions will be removed, if the reactions were added by a chat */
    actor_chat_id?: number | undefined
  }
  sendSticker: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** Sticker to send. Pass a file\_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a .WEBP sticker from the Internet, or upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Video and animated stickers can't be sent via an HTTP URL. */
    sticker: InputFile | string
    /** Emoji associated with the sticker; only for just uploaded stickers */
    emoji?: string | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  getStickerSet: {
    /** Name of the sticker set */
    name: string
  }
  getCustomEmojiStickers: {
    /** An array of custom emoji identifiers. At most 200 custom emoji identifiers can be specified. */
    custom_emoji_ids: Array<string>
  }
  uploadStickerFile: {
    /** User identifier of sticker file owner */
    user_id: number
    /** A file with the sticker in .WEBP, .PNG, .TGS, or .WEBM format. See [](https://core.telegram.org/stickers)[https://core.telegram.org/stickers](https://core.telegram.org/stickers) for technical requirements. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files) */
    sticker: InputFile
    /** Format of the sticker, must be one of “static”, “animated”, “video” */
    sticker_format: 'static' | 'animated' | 'video'
  }
  createNewStickerSet: {
    /** User identifier of created sticker set owner */
    user_id: number
    /** Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., _animals_). Can contain only English letters, digits and underscores. Must begin with a letter, can't contain consecutive underscores and must end in `"_by_<bot_username>"`. `<bot_username>` is case insensitive. 1-64 characters. */
    name: string
    /** Sticker set title, 1-64 characters */
    title: string
    /** An array of 1-50 initial stickers to be added to the sticker set */
    stickers: Array<Types.InputSticker>
    /** Type of stickers in the set, pass “regular”, “mask”, or “custom\_emoji”. By default, a regular sticker set is created. */
    sticker_type?: 'regular' | 'mask' | 'custom_emoji' | undefined
    /** Pass _True_ if stickers in the sticker set must be repainted to the color of text when used in messages, the accent color if used as emoji status, white on chat photos, or another appropriate color based on context; for custom emoji sticker sets only */
    needs_repainting?: boolean | undefined
  }
  addStickerToSet: {
    /** User identifier of sticker set owner */
    user_id: number
    /** Sticker set name */
    name: string
    /** An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set isn't changed. */
    sticker: Types.InputSticker
  }
  setStickerPositionInSet: {
    /** File identifier of the sticker */
    sticker: string
    /** New sticker position in the set, zero-based */
    position: number
  }
  deleteStickerFromSet: {
    /** File identifier of the sticker */
    sticker: string
  }
  replaceStickerInSet: {
    /** User identifier of the sticker set owner */
    user_id: number
    /** Sticker set name */
    name: string
    /** File identifier of the replaced sticker */
    old_sticker: string
    /** An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set remains unchanged. */
    sticker: Types.InputSticker
  }
  setStickerEmojiList: {
    /** File identifier of the sticker */
    sticker: string
    /** An array of 1-20 emoji associated with the sticker */
    emoji_list: Array<string>
  }
  setStickerKeywords: {
    /** File identifier of the sticker */
    sticker: string
    /** An array of 0-20 search keywords for the sticker with a total length of up to 64 characters */
    keywords?: Array<string> | undefined
  }
  setStickerMaskPosition: {
    /** File identifier of the sticker */
    sticker: string
    /** An object with the position where the mask should be placed on faces. Omit the parameter to remove the mask position. */
    mask_position?: Types.MaskPosition | undefined
  }
  setStickerSetTitle: {
    /** Sticker set name */
    name: string
    /** Sticker set title, 1-64 characters */
    title: string
  }
  setStickerSetThumbnail: {
    /** Sticker set name */
    name: string
    /** User identifier of the sticker set owner */
    user_id: number
    /** A **.WEBP** or **.PNG** image with the thumbnail, must be up to 128 kilobytes in size and have a width and height of exactly 100px, or a **.TGS** animation with a thumbnail up to 32 kilobytes in size (see [](https://core.telegram.org/stickers#animation-requirements)[https://core.telegram.org/stickers#animation-requirements](https://core.telegram.org/stickers#animation-requirements) for animated sticker technical requirements), or a **.WEBM** video with the thumbnail up to 32 kilobytes in size; see [](https://core.telegram.org/stickers#video-requirements)[https://core.telegram.org/stickers#video-requirements](https://core.telegram.org/stickers#video-requirements) for video sticker technical requirements. Pass a _file\_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More information on Sending Files »](https://core.telegram.org/bots/api#sending-files). Animated and video sticker set thumbnails can't be uploaded via HTTP URL. If omitted, then the thumbnail is dropped and the first sticker is used as the thumbnail. */
    thumbnail?: InputFile | string | undefined
    /** Format of the thumbnail, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, or “video” for a **.WEBM** video */
    format: 'static' | 'animated' | 'video'
  }
  setCustomEmojiStickerSetThumbnail: {
    /** Sticker set name */
    name: string
    /** Custom emoji identifier of a sticker from the sticker set; pass an empty string to drop the thumbnail and use the first sticker as the thumbnail */
    custom_emoji_id?: string | undefined
  }
  deleteStickerSet: {
    /** Sticker set name */
    name: string
  }
  sendRichMessage: {
    /** Unique identifier of the business connection on behalf of which the message will be sent. The bot can send rich messages on behalf of a business account only if the corresponding user can send rich messages. */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query */
    chat_id?: number | string | undefined
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** An object containing the parameters of the ephemeral message to send */
    ephemeral_message_parameters?: Types.EphemeralMessageParameters | undefined
    /** The message to be sent */
    rich_message: Types.InputRichMessage
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** Additional interface options. An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards), [custom reply keyboard](https://core.telegram.org/bots/features#keyboards), instructions to remove a reply keyboard or to force a reply from the user. */
    reply_markup?: Types.InlineKeyboardMarkup | Types.ReplyKeyboardMarkup | Types.ReplyKeyboardRemove | Types.ForceReply | undefined
  }
  sendRichMessageDraft: {
    /** Unique identifier for the target private chat */
    chat_id: number
    /** Unique identifier for the target message thread */
    message_thread_id?: number | undefined
    /** Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation. */
    draft_id: number
    /** The partial message to be streamed. Direct upload of new files and explicit upload of files by a URL aren't supported. */
    rich_message: Types.InputRichMessage
    /** Pass _True_ to show the user a button to stop further drafts. The bot will receive an [Update](https://core.telegram.org/bots/api#update) “stopped\_message\_generation” if the user presses the button. */
    can_stop?: boolean | undefined
    /** Pass _True_ to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message. */
    keep_on_stop?: boolean | undefined
  }
  answerInlineQuery: {
    /** Unique identifier for the answered query */
    inline_query_id: string
    /** An array of results for the inline query */
    results: Array<Types.InlineQueryResult>
    /** The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300. */
    cache_time?: number | undefined
    /** Pass _True_ if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query. */
    is_personal?: boolean | undefined
    /** Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes. */
    next_offset?: string | undefined
    /** An object describing a button to be shown above inline query results */
    button?: Types.InlineQueryResultsButton | undefined
  }
  sendInvoice: {
    /** Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username` */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat */
    direct_messages_topic_id?: number | undefined
    /** Product name, 1-32 characters */
    title: string
    /** Product description, 1-255 characters */
    description: string
    /** Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes. */
    payload: string
    /** Payment provider token, obtained via [@BotFather](https://t.me/botfather). Pass an empty string for payments in [Telegram Stars](https://t.me/BotNews/90). */
    provider_token?: string | undefined
    /** Three-letter ISO 4217 currency code, see [more on currencies](https://core.telegram.org/bots/payments#supported-currencies). Pass “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90). */
    currency: string
    /** Price breakdown, an array of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in [Telegram Stars](https://t.me/BotNews/90). */
    prices: Array<Types.LabeledPrice>
    /** The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in [Telegram Stars](https://t.me/BotNews/90). */
    max_tip_amount?: number | undefined
    /** An array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max\_tip\_amount_. */
    suggested_tip_amounts?: Array<number> | undefined
    /** Unique deep-linking parameter. If left empty, **forwarded copies** of the sent message will have a _Pay_ button, allowing multiple users to pay directly from the forwarded message, using the same invoice. If non-empty, forwarded copies of the sent message will have a _URL_ button with a deep link to the bot (instead of a _Pay_ button), with the value used as the start parameter. */
    start_parameter?: string | undefined
    /** JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider. */
    provider_data?: string | undefined
    /** URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for. */
    photo_url?: string | undefined
    /** Photo size in bytes */
    photo_size?: number | undefined
    /** Photo width */
    photo_width?: number | undefined
    /** Photo height */
    photo_height?: number | undefined
    /** Pass _True_ if you require the user's full name to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_name?: boolean | undefined
    /** Pass _True_ if you require the user's phone number to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_phone_number?: boolean | undefined
    /** Pass _True_ if you require the user's email address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_email?: boolean | undefined
    /** Pass _True_ if you require the user's shipping address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_shipping_address?: boolean | undefined
    /** Pass _True_ if the user's phone number should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_phone_number_to_provider?: boolean | undefined
    /** Pass _True_ if the user's email address should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_email_to_provider?: boolean | undefined
    /** Pass _True_ if the final price depends on the shipping method. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    is_flexible?: boolean | undefined
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined. */
    suggested_post_parameters?: Types.SuggestedPostParameters | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards). If empty, one 'Pay `total price`' button will be shown. If not empty, the first button must be a Pay button. */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  createInvoiceLink: {
    /** Unique identifier of the business connection on behalf of which the link will be created. For payments in [Telegram Stars](https://t.me/BotNews/90) only. */
    business_connection_id?: string | undefined
    /** Product name, 1-32 characters */
    title: string
    /** Product description, 1-255 characters */
    description: string
    /** Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes. */
    payload: string
    /** Payment provider token, obtained via [@BotFather](https://t.me/botfather). Pass an empty string for payments in [Telegram Stars](https://t.me/BotNews/90). */
    provider_token?: string | undefined
    /** Three-letter ISO 4217 currency code, see [more on currencies](https://core.telegram.org/bots/payments#supported-currencies). Pass “XTR” for payments in [Telegram Stars](https://t.me/BotNews/90). */
    currency: string
    /** Price breakdown, an array of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in [Telegram Stars](https://t.me/BotNews/90). */
    prices: Array<Types.LabeledPrice>
    /** The number of seconds the subscription will be active for before the next payment. The currency must be set to “XTR” (Telegram Stars) if the parameter is used. Currently, it must always be 2592000 (30 days) if specified. Any number of subscriptions can be active for a given bot at the same time, including multiple concurrent subscriptions from the same user. Subscription price must not exceed 10000 Telegram Stars. */
    subscription_period?: 2592000 | undefined
    /** The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json); it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in [Telegram Stars](https://t.me/BotNews/90). */
    max_tip_amount?: number | undefined
    /** An array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max\_tip\_amount_. */
    suggested_tip_amounts?: Array<number> | undefined
    /** JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider. */
    provider_data?: string | undefined
    /** URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. */
    photo_url?: string | undefined
    /** Photo size in bytes */
    photo_size?: number | undefined
    /** Photo width */
    photo_width?: number | undefined
    /** Photo height */
    photo_height?: number | undefined
    /** Pass _True_ if you require the user's full name to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_name?: boolean | undefined
    /** Pass _True_ if you require the user's phone number to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_phone_number?: boolean | undefined
    /** Pass _True_ if you require the user's email address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_email?: boolean | undefined
    /** Pass _True_ if you require the user's shipping address to complete the order. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    need_shipping_address?: boolean | undefined
    /** Pass _True_ if the user's phone number should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_phone_number_to_provider?: boolean | undefined
    /** Pass _True_ if the user's email address should be sent to the provider. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    send_email_to_provider?: boolean | undefined
    /** Pass _True_ if the final price depends on the shipping method. Ignored for payments in [Telegram Stars](https://t.me/BotNews/90). */
    is_flexible?: boolean | undefined
  }
  answerShippingQuery: {
    /** Unique identifier for the query to be answered */
    shipping_query_id: string
    /** Pass _True_ if delivery to the specified address is possible and _False_ if there are any problems (for example, if delivery to the specified address is not possible) */
    ok: boolean
    /** Required if _ok_ is _True_. An array of available shipping options. */
    shipping_options?: Array<Types.ShippingOption> | undefined
    /** Required if _ok_ is _False_. Error message in human-readable form that explains why it is impossible to complete the order (e.g. “Sorry, delivery to your desired address is unavailable”). Telegram will display this message to the user. */
    error_message?: string | undefined
  }
  answerPreCheckoutQuery: {
    /** Unique identifier for the query to be answered */
    pre_checkout_query_id: string
    /** Specify _True_ if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use _False_ if there are any problems. */
    ok: boolean
    /** Required if _ok_ is _False_. Error message in human-readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user. */
    error_message?: string | undefined
  }
  getMyStarBalance: void | Record<string, never>
  getStarTransactions: void | {
    /** Number of transactions to skip in the response */
    offset?: number | undefined
    /** The maximum number of transactions to be retrieved. Values between 1-100 are accepted. Defaults to 100. */
    limit?: number | undefined
  }
  refundStarPayment: {
    /** Identifier of the user whose payment will be refunded */
    user_id: number
    /** Telegram payment identifier */
    telegram_payment_charge_id: string
  }
  editUserStarSubscription: {
    /** Identifier of the user whose subscription will be edited */
    user_id: number
    /** Telegram payment identifier for the subscription */
    telegram_payment_charge_id: string
    /** Pass _True_ to cancel extension of the user subscription; the subscription must be active up to the end of the current subscription period. Pass _False_ to allow the user to re-enable a subscription that was previously canceled by the bot. */
    is_canceled: boolean
  }
  setPassportDataErrors: {
    /** User identifier */
    user_id: number
    /** An array describing the errors */
    errors: Array<Types.PassportElementError>
  }
  sendGame: {
    /** Unique identifier of the business connection on behalf of which the message will be sent */
    business_connection_id?: string | undefined
    /** Unique identifier for the target chat or username of the target bot in the format `@username`. Games can't be sent to channel direct messages chats and channel chats. */
    chat_id: number | string
    /** Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only */
    message_thread_id?: number | undefined
    /** Short name of the game, serves as the unique identifier for the game. Set up your games via [@BotFather](https://t.me/botfather). */
    game_short_name: string
    /** Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound. */
    disable_notification?: boolean | undefined
    /** Protects the contents of the sent message from forwarding and saving */
    protect_content?: boolean | undefined
    /** Pass _True_ to allow up to 1000 messages per second, ignoring [broadcasting limits](https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once) for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance. */
    allow_paid_broadcast?: boolean | undefined
    /** Unique identifier of the message effect to be added to the message; for private chats only */
    message_effect_id?: string | undefined
    /** Description of the message to reply to */
    reply_parameters?: Types.ReplyParameters | undefined
    /** An object for an [inline keyboard](https://core.telegram.org/bots/features#inline-keyboards). If empty, one 'Play game\_title' button will be shown. If not empty, the first button must launch the game. */
    reply_markup?: Types.InlineKeyboardMarkup | undefined
  }
  setGameScore: {
    /** User identifier */
    user_id: number
    /** New score, must be non-negative */
    score: number
    /** Pass _True_ if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters. */
    force?: boolean | undefined
    /** Pass _True_ if the game message should not be automatically edited to include the current scoreboard */
    disable_edit_message?: boolean | undefined
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat. */
    chat_id?: number | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the sent message. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
  }
  getGameHighScores: {
    /** Target user id */
    user_id: number
    /** Required if _inline\_message\_id_ is not specified. Unique identifier for the target chat. */
    chat_id?: number | undefined
    /** Required if _inline\_message\_id_ is not specified. Identifier of the sent message. */
    message_id?: number | undefined
    /** Required if _chat\_id_ and _message\_id_ are not specified. Identifier of the inline message. */
    inline_message_id?: string | undefined
  }
}

export interface MethodResults {
  getUpdates: Array<Types.Update>
  setWebhook: true
  deleteWebhook: true
  getWebhookInfo: Types.WebhookInfo
  getMe: Types.BotFullInfo
  logOut: true
  close: true
  sendMessage: Types.Message
  forwardMessage: Types.Message
  forwardMessages: Array<Types.MessageId>
  copyMessage: Types.MessageId
  copyMessages: Array<Types.MessageId>
  sendPhoto: Types.Message
  sendLivePhoto: Types.Message
  sendAudio: Types.Message
  sendDocument: Types.Message
  sendVideo: Types.Message
  sendAnimation: Types.Message
  sendVoice: Types.Message
  sendVideoNote: Types.Message
  sendWidget: Types.Message
  sendSharedWidget: Types.Message
  sendPaidMedia: Types.Message
  sendMediaGroup: Array<Types.Message>
  sendLocation: Types.Message
  sendVenue: Types.Message
  sendContact: Types.Message
  sendPoll: Types.Message
  sendChecklist: Types.Message
  sendDice: Types.Message
  sendMessageDraft: true
  sendChatAction: true
  setMessageReaction: true
  getUserProfilePhotos: Types.UserProfilePhotos
  getUserProfileAudios: Types.UserProfileAudios
  setUserEmojiStatus: true
  getFile: Types.File
  banChatMember: true
  unbanChatMember: true
  restrictChatMember: true
  promoteChatMember: true
  setChatAdministratorCustomTitle: true
  setChatMemberTag: true
  banChatSenderChat: true
  unbanChatSenderChat: true
  setChatPermissions: true
  exportChatInviteLink: string
  createChatInviteLink: Types.ChatInviteLink
  editChatInviteLink: Types.ChatInviteLink
  createChatSubscriptionInviteLink: Types.ChatInviteLink
  editChatSubscriptionInviteLink: Types.ChatInviteLink
  revokeChatInviteLink: Types.ChatInviteLink
  approveChatJoinRequest: true
  declineChatJoinRequest: true
  answerChatJoinRequestQuery: true
  sendChatJoinRequestWebApp: true
  setChatPhoto: true
  deleteChatPhoto: true
  setChatTitle: true
  setChatDescription: true
  pinChatMessage: true
  unpinChatMessage: true
  unpinAllChatMessages: true
  leaveChat: true
  getChat: Types.ChatFullInfo
  getChatAdministrators: Array<Types.ChatMember>
  getChatMemberCount: number
  getChatMember: Types.ChatMember
  getChatShareThemeBackdrops: Types.ChatShareThemeBackdrops
  getUserPersonalChatMessages: Array<Types.Message>
  setChatStickerSet: true
  deleteChatStickerSet: true
  getForumTopicIconStickers: Array<Types.Sticker>
  createForumTopic: Types.ForumTopic
  editForumTopic: true
  closeForumTopic: true
  reopenForumTopic: true
  deleteForumTopic: true
  unpinAllForumTopicMessages: true
  editGeneralForumTopic: true
  closeGeneralForumTopic: true
  reopenGeneralForumTopic: true
  hideGeneralForumTopic: true
  unhideGeneralForumTopic: true
  unpinAllGeneralForumTopicMessages: true
  answerCallbackQuery: true
  answerWidgetQuery: true
  answerGuestQuery: Types.SentGuestMessage
  getUserChatBoosts: Types.UserChatBoosts
  getBusinessConnection: Types.BusinessConnection
  getManagedBotToken: string
  replaceManagedBotToken: string
  getManagedBotAccessSettings: Types.BotAccessSettings
  setManagedBotAccessSettings: true
  setMySettings: true
  setMyCommands: true
  deleteMyCommands: true
  getMyCommands: Array<Types.BotCommand>
  setMyName: true
  getMyName: Types.BotName
  setMyDescription: true
  getMyDescription: Types.BotDescription
  setMyShortDescription: true
  getMyShortDescription: Types.BotShortDescription
  setMyProfilePhoto: true
  removeMyProfilePhoto: true
  setChatMenuButton: true
  getChatMenuButton: Types.MenuButton
  setMyDefaultAdministratorRights: true
  getMyDefaultAdministratorRights: Types.ChatAdministratorRights
  getAvailableGifts: Types.Gifts
  sendGift: true
  giftPremiumSubscription: true
  verifyUser: true
  verifyChat: true
  removeUserVerification: true
  removeChatVerification: true
  readBusinessMessage: true
  deleteBusinessMessages: true
  setBusinessAccountName: true
  setBusinessAccountUsername: true
  setBusinessAccountBio: true
  setBusinessAccountProfilePhoto: true
  removeBusinessAccountProfilePhoto: true
  setBusinessAccountGiftSettings: true
  getBusinessAccountStarBalance: Types.StarAmount
  transferBusinessAccountStars: true
  getBusinessAccountGifts: Types.OwnedGifts
  getUserGifts: Types.OwnedGifts
  getChatGifts: Types.OwnedGifts
  getUniqueGift: Types.UniqueGift
  convertGiftToStars: true
  upgradeGift: true
  transferGift: true
  deleteBusinessAccountGift: true
  postStory: Types.Story
  repostStory: Types.Story
  editStory: Types.Story
  deleteStory: true
  answerWebAppQuery: Types.SentWebAppMessage
  savePreparedInlineMessage: Types.PreparedInlineMessage
  savePreparedKeyboardButton: Types.PreparedKeyboardButton
  editMessageText: Types.Message | true
  editMessageCaption: Types.Message | true
  editMessageMedia: Types.Message | true
  editMessageLiveLocation: Types.Message | true
  stopMessageLiveLocation: Types.Message | true
  editMessageChecklist: Types.Message
  editMessageWidgetData: true
  editSharedWidgetData: true
  editMessageReplyMarkup: Types.Message | true
  stopPoll: Types.Poll
  editEphemeralMessageText: true
  editEphemeralMessageMedia: true
  editEphemeralMessageCaption: true
  editEphemeralMessageReplyMarkup: true
  approveSuggestedPost: true
  declineSuggestedPost: true
  deleteMessage: true
  deleteMessages: true
  deleteEphemeralMessage: true
  deleteMessageReaction: true
  deleteAllMessageReactions: true
  sendSticker: Types.Message
  getStickerSet: Types.StickerSet
  getCustomEmojiStickers: Array<Types.Sticker>
  uploadStickerFile: Types.File
  createNewStickerSet: true
  addStickerToSet: true
  setStickerPositionInSet: true
  deleteStickerFromSet: true
  replaceStickerInSet: true
  setStickerEmojiList: true
  setStickerKeywords: true
  setStickerMaskPosition: true
  setStickerSetTitle: true
  setStickerSetThumbnail: true
  setCustomEmojiStickerSetThumbnail: true
  deleteStickerSet: true
  sendRichMessage: Types.Message
  sendRichMessageDraft: true
  answerInlineQuery: true
  sendInvoice: Types.Message
  createInvoiceLink: string
  answerShippingQuery: true
  answerPreCheckoutQuery: true
  getMyStarBalance: Types.StarAmount
  getStarTransactions: Types.StarTransactions
  refundStarPayment: true
  editUserStarSubscription: true
  setPassportDataErrors: true
  sendGame: Types.Message
  setGameScore: Types.Message | true
  getGameHighScores: Array<Types.GameHighScore>
}
