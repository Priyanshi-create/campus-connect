import Common "common";

module {
  public type Notice = {
    id : Common.NoticeId;
    title : Text;
    content : Text;
    author : Common.UserId;
    createdAt : Common.Timestamp;
  };
};
