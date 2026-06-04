import Types "../types";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func submit(
    messages : List.List<Types.ContactMessage>,
    nextId : Nat,
    name : Text,
    email : Text,
    phone : Text,
    subject : Text,
    message : Text,
  ) : (Types.ContactMessage, Nat) {
    let msg : Types.ContactMessage = {
      id = nextId;
      name;
      email;
      phone;
      subject;
      message;
      submittedAt = Time.now();
    };
    messages.add(msg);
    (msg, nextId + 1);
  };

  public func listAll(messages : List.List<Types.ContactMessage>) : [Types.ContactMessage] {
    messages.toArray();
  };
};
