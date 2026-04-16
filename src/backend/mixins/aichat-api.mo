import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AiChatLib "../lib/aichat";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  conversations : Map.Map<Common.UserId, List.List<AiChatLib.AiMessage>>,
) {
  /// Required transform callback for http outcalls
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  /// Send a message and get back the AI response
  public shared ({ caller }) func sendAiMessage(content : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to use AI chat");
    };
    // Store user message
    AiChatLib.addMessage(conversations, caller, #user, content);
    // Build conversation history for context
    let history = AiChatLib.getConversation(conversations, caller);
    let payload = AiChatLib.buildOpenAiPayload(history);
    // Call OpenAI API
    let url = "https://api.openai.com/v1/chat/completions";
    let headers = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer OPENAI_API_KEY" },
    ];
    let rawResponse = await OutCall.httpPostRequest(url, headers, payload, transform);
    let assistantContent = AiChatLib.extractContentFromResponse(rawResponse);
    // Store assistant response
    AiChatLib.addMessage(conversations, caller, #assistant, assistantContent);
    assistantContent;
  };

  /// Get the current user's conversation history
  public query ({ caller }) func getAiConversation() : async [AiChatLib.AiMessage] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view conversation");
    };
    AiChatLib.getConversation(conversations, caller);
  };

  /// Clear the current user's conversation history
  public shared ({ caller }) func clearAiConversation() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to clear conversation");
    };
    AiChatLib.clearConversation(conversations, caller);
  };
};
