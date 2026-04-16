import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ChatLib "../lib/chat";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  chatMessages : List.List<ChatLib.ChatMessage>,
  nextMessageId : Nat,
) {
  /// Send a message to the campus-wide chat room
  public shared ({ caller }) func sendChatMessage(content : Text) : async Common.MessageId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to send messages");
    };
    ChatLib.sendMessage(chatMessages, caller, content);
  };

  /// Get paginated messages (last `limit` messages), optionally before a given message id
  public query func getChatMessages(limit : Nat, beforeId : ?Common.MessageId) : async [ChatLib.ChatMessage] {
    ChatLib.getMessages(chatMessages, limit, beforeId);
  };
};
