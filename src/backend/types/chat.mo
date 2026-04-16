import Common "common";

module {
  public type ChatMessage = {
    id : Common.MessageId;
    author : Common.UserId;
    content : Text;
    createdAt : Common.Timestamp;
  };
};
