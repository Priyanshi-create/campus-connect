import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import NoticeTypes "../types/notices";

module {
  public type Notice = NoticeTypes.Notice;

  public func postNotice(
    notices : List.List<Notice>,
    caller : Common.UserId,
    title : Text,
    content : Text,
  ) : Nat {
    // Use current size as base id to ensure unique incrementing ids
    let id = notices.size();
    notices.add({
      id;
      title;
      content;
      author = caller;
      createdAt = Time.now();
    });
    id;
  };

  public func getAllNotices(notices : List.List<Notice>) : [Notice] {
    notices.toArray();
  };

  public func deleteNotice(
    notices : List.List<Notice>,
    caller : Common.UserId,
    id : Common.NoticeId,
  ) : Bool {
    let sizeBefore = notices.size();
    let filtered = notices.filter(func(n) { not (n.id == id) });
    if (filtered.size() < sizeBefore) {
      notices.clear();
      notices.append(filtered);
      true;
    } else {
      false;
    };
  };
};
