import Types "../types";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func submit(
    inquiries : List.List<Types.AdmissionInquiry>,
    nextId : Nat,
    fullName : Text,
    email : Text,
    phone : Text,
    classInterested : Text,
    message : Text,
  ) : (Types.AdmissionInquiry, Nat) {
    let inquiry : Types.AdmissionInquiry = {
      id = nextId;
      fullName;
      email;
      phone;
      classInterested;
      message;
      submittedAt = Time.now();
    };
    inquiries.add(inquiry);
    (inquiry, nextId + 1);
  };

  public func listAll(inquiries : List.List<Types.AdmissionInquiry>) : [Types.AdmissionInquiry] {
    inquiries.toArray();
  };
};
