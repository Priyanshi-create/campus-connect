import Common "common";

module {
  public type AiRole = { #user; #assistant };

  public type AiMessage = {
    role : AiRole;
    content : Text;
    createdAt : Common.Timestamp;
  };
};
