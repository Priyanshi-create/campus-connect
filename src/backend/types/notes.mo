import Common "common";

module {
  public type Note = {
    id : Common.NoteId;
    filename : Text;
    storageId : Text;
    uploader : Common.UserId;
    uploadedAt : Common.Timestamp;
  };
};
