import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import NoticeLib "../lib/notices";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notices : List.List<NoticeLib.Notice>,
  nextNoticeId : Nat,
) {
  /// Post a notice — admin/staff only
  public shared ({ caller }) func postNotice(title : Text, content : Text) : async Common.NoticeId {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admin or staff can post notices");
    };
    NoticeLib.postNotice(notices, caller, title, content);
  };

  /// Get all notices (any user)
  public query func getAllNotices() : async [NoticeLib.Notice] {
    NoticeLib.getAllNotices(notices);
  };

  /// Delete own notice — admin/staff only
  public shared ({ caller }) func deleteNotice(id : Common.NoticeId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admin or staff can delete notices");
    };
    NoticeLib.deleteNotice(notices, caller, id);
  };
};
