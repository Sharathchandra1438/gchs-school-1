import Types "../types";
import AnnouncementsLib "../lib/announcements";
import List "mo:core/List";

mixin (announcements : List.List<Types.Announcement>) {
  public query func listAnnouncements() : async [Types.Announcement] {
    AnnouncementsLib.listAll(announcements);
  };
};
