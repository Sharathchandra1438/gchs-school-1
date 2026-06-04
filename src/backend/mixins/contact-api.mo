import Types "../types";
import ContactLib "../lib/contact";
import List "mo:core/List";

mixin (
  messages : List.List<Types.ContactMessage>,
  nextContactId : { var value : Nat },
) {
  public shared func submitContactMessage(
    name : Text,
    email : Text,
    phone : Text,
    subject : Text,
    message : Text,
  ) : async Types.SubmitResult {
    if (name.size() == 0 or email.size() == 0) {
      return #err("Name and email are required.");
    };
    let (_, newId) = ContactLib.submit(
      messages,
      nextContactId.value,
      name,
      email,
      phone,
      subject,
      message,
    );
    nextContactId.value := newId;
    #ok;
  };

  public query func listContactMessages() : async [Types.ContactMessage] {
    ContactLib.listAll(messages);
  };
};
