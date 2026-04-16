import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import NoteLib "../lib/notes";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notes : List.List<NoteLib.Note>,
  nextNoteId : Nat,
) {
  /// Track uploaded file metadata (called after frontend upload completes)
  public shared ({ caller }) func addNote(filename : Text, storageId : Text) : async Common.NoteId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to add notes");
    };
    NoteLib.addNote(notes, caller, filename, storageId);
  };

  /// List all notes (any authenticated user)
  public query func listNotes() : async [NoteLib.Note] {
    NoteLib.listNotes(notes);
  };

  /// Delete own note metadata — caller must be uploader
  public shared ({ caller }) func deleteNote(id : Common.NoteId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to delete notes");
    };
    NoteLib.deleteNote(notes, caller, id);
  };
};
