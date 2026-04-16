import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import ChatTypes "../types/chat";

module {
  public type ChatMessage = ChatTypes.ChatMessage;

  public func sendMessage(
    messages : List.List<ChatMessage>,
    caller : Common.UserId,
    content : Text,
  ) : Nat {
    let id = messages.size();
    messages.add({
      id;
      author = caller;
      content;
      createdAt = Time.now();
    });
    id;
  };

  public func getMessages(
    messages : List.List<ChatMessage>,
    limit : Nat,
    beforeId : ?Common.MessageId,
  ) : [ChatMessage] {
    let all = messages.toArray();
    let filtered = switch (beforeId) {
      case null { all };
      case (?bid) {
        all.filter(func(m : ChatMessage) : Bool { m.id < bid });
      };
    };
    // Return last `limit` messages (most recent)
    let total = filtered.size();
    if (total <= limit) {
      filtered;
    } else {
      filtered.sliceToArray(total - limit, total);
    };
  };
};
