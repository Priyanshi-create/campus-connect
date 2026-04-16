import List "mo:core/List";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import NoticeLib "lib/notices";
import ChatLib "lib/chat";
import NoteLib "lib/notes";
import AiChatLib "lib/aichat";
import NoticesApi "mixins/notices-api";
import ChatApi "mixins/chat-api";
import NotesApi "mixins/notes-api";
import AiChatApi "mixins/aichat-api";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Notices state
  let notices = List.empty<NoticeLib.Notice>();
  var nextNoticeId : Nat = 0;
  include NoticesApi(accessControlState, notices, nextNoticeId);

  // Chat state
  let chatMessages = List.empty<ChatLib.ChatMessage>();
  var nextMessageId : Nat = 0;
  include ChatApi(accessControlState, chatMessages, nextMessageId);

  // Notes state
  let notes = List.empty<NoteLib.Note>();
  var nextNoteId : Nat = 0;
  include NotesApi(accessControlState, notes, nextNoteId);

  // AI Chat state
  let conversations = Map.empty<Principal, List.List<AiChatLib.AiMessage>>();
  include AiChatApi(accessControlState, conversations);
};
