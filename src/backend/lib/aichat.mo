import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Common "../types/common";
import AiChatTypes "../types/aichat";

module {
  public type AiMessage = AiChatTypes.AiMessage;

  public func getConversation(
    conversations : Map.Map<Common.UserId, List.List<AiMessage>>,
    caller : Common.UserId,
  ) : [AiMessage] {
    switch (conversations.get(caller)) {
      case (?msgs) { msgs.toArray() };
      case null { [] };
    };
  };

  public func addMessage(
    conversations : Map.Map<Common.UserId, List.List<AiMessage>>,
    caller : Common.UserId,
    role : AiChatTypes.AiRole,
    content : Text,
  ) {
    let msgs = switch (conversations.get(caller)) {
      case (?existing) { existing };
      case null {
        let newList = List.empty<AiMessage>();
        conversations.add(caller, newList);
        newList;
      };
    };
    msgs.add({ role; content; createdAt = Time.now() });
  };

  public func clearConversation(
    conversations : Map.Map<Common.UserId, List.List<AiMessage>>,
    caller : Common.UserId,
  ) {
    conversations.remove(caller);
  };

  // Build the OpenAI JSON payload from the full conversation history
  public func buildOpenAiPayload(messages : [AiMessage]) : Text {
    var parts : [Text] = [];
    for (msg in messages.values()) {
      let roleStr = switch (msg.role) {
        case (#user) { "user" };
        case (#assistant) { "assistant" };
      };
      let escaped = escapeJson(msg.content);
      parts := parts.concat(["{\"role\":\"" # roleStr # "\",\"content\":\"" # escaped # "\"}"]);
    };
    let messagesJson = parts.values().join(",");
    "{\"model\":\"gpt-4o-mini\",\"messages\":[" # messagesJson # "]}";
  };

  // Extract the assistant content text from an OpenAI API JSON response
  public func extractContentFromResponse(jsonResponse : Text) : Text {
    let marker = "\"content\":\"";
    var iter = jsonResponse.split(#text marker);
    ignore iter.next(); // skip the part before first marker
    switch (iter.next()) {
      case null { "Error: no content in response" };
      case (?afterMarker) {
        extractUntilUnescapedQuote(afterMarker);
      };
    };
  };

  // Escape special JSON characters
  private func escapeJson(s : Text) : Text {
    s.replace(#text "\\", "\\\\")
     .replace(#text "\"", "\\\"")
     .replace(#text "\n", "\\n")
     .replace(#text "\t", "\\t");
  };

  // Extract text up to first unescaped double-quote
  private func extractUntilUnescapedQuote(s : Text) : Text {
    var result = "";
    var prevBackslash = false;
    var done = false;
    let quoteChar : Char = '\"';
    let backslashChar : Char = '\\';
    for (c in s.toIter()) {
      if (not done) {
        if (c == backslashChar and not prevBackslash) {
          prevBackslash := true;
          result := result # Text.fromChar(c);
        } else if (c == quoteChar and not prevBackslash) {
          done := true;
        } else {
          prevBackslash := false;
          result := result # Text.fromChar(c);
        };
      };
    };
    result;
  };
};
