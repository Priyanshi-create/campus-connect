import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import NoteTypes "../types/notes";

module {
  public type Note = NoteTypes.Note;

  public func addNote(
    notes : List.List<Note>,
    caller : Common.UserId,
    filename : Text,
    storageId : Text,
  ) : Nat {
    let id = notes.size();
    notes.add({
      id;
      filename;
      storageId;
      uploader = caller;
      uploadedAt = Time.now();
    });
    id;
  };

  public func listNotes(notes : List.List<Note>) : [Note] {
    notes.toArray();
  };

  public func deleteNote(
    notes : List.List<Note>,
    caller : Common.UserId,
    id : Common.NoteId,
  ) : Bool {
    let sizeBefore = notes.size();
    let filtered = notes.filter(func(n) { not (n.id == id and n.uploader == caller) });
    if (filtered.size() < sizeBefore) {
      notes.clear();
      notes.append(filtered);
      true;
    } else {
      false;
    };
  };
};
