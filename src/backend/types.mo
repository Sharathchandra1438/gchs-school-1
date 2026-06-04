module {
  public type AdmissionInquiry = {
    id : Nat;
    fullName : Text;
    email : Text;
    phone : Text;
    classInterested : Text;
    message : Text;
    submittedAt : Int;
  };

  public type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    subject : Text;
    message : Text;
    submittedAt : Int;
  };

  public type Announcement = {
    id : Nat;
    title : Text;
    date : Text;
    excerpt : Text;
  };

  public type SubmitResult = { #ok; #err : Text };
};
