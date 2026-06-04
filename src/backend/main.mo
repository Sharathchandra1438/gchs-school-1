import Types "types";
import List "mo:core/List";
import AnnouncementsLib "lib/announcements";
import AdmissionsMixin "mixins/admissions-api";
import ContactMixin "mixins/contact-api";
import AnnouncementsMixin "mixins/announcements-api";

actor {
  let inquiries = List.empty<Types.AdmissionInquiry>();
  let contactMessages = List.empty<Types.ContactMessage>();
  let announcements = List.empty<Types.Announcement>();
  let nextInquiryId = { var value : Nat = 0 };
  let nextContactId = { var value : Nat = 0 };

  AnnouncementsLib.seed(announcements);

  include AdmissionsMixin(inquiries, nextInquiryId);
  include ContactMixin(contactMessages, nextContactId);
  include AnnouncementsMixin(announcements);
};

