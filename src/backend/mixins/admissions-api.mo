import Types "../types";
import AdmissionsLib "../lib/admissions";
import List "mo:core/List";

mixin (
  inquiries : List.List<Types.AdmissionInquiry>,
  nextInquiryId : { var value : Nat },
) {
  public shared func submitAdmissionInquiry(
    fullName : Text,
    email : Text,
    phone : Text,
    classInterested : Text,
    message : Text,
  ) : async Types.SubmitResult {
    if (fullName.size() == 0 or email.size() == 0) {
      return #err("Full name and email are required.");
    };
    let (_, newId) = AdmissionsLib.submit(
      inquiries,
      nextInquiryId.value,
      fullName,
      email,
      phone,
      classInterested,
      message,
    );
    nextInquiryId.value := newId;
    #ok;
  };

  public query func listAdmissionInquiries() : async [Types.AdmissionInquiry] {
    AdmissionsLib.listAll(inquiries);
  };
};
