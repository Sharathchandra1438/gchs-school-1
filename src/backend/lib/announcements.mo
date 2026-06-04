import Types "../types";
import List "mo:core/List";

module {
  public func seed(announcements : List.List<Types.Announcement>) {
    announcements.add({
      id = 0;
      title = "Admissions Open for 2024-25 Academic Year";
      date = "2024-03-01";
      excerpt = "Gandhi Centenary High School is now accepting applications for all classes from Pre-Primary to Class X for the upcoming academic year. Apply early to secure your seat.";
    });
    announcements.add({
      id = 1;
      title = "Annual Sports Day – March 15, 2024";
      date = "2024-02-20";
      excerpt = "Join us for our grand Annual Sports Day celebration. Students across all grades will participate in various track and field events, games, and cultural performances.";
    });
    announcements.add({
      id = 2;
      title = "Digital Classroom Initiative Completed";
      date = "2024-01-10";
      excerpt = "We are proud to announce the completion of our digital classroom upgrade. Every classroom is now equipped with smart boards and high-speed internet connectivity.";
    });
  };

  public func listAll(announcements : List.List<Types.Announcement>) : [Types.Announcement] {
    announcements.toArray();
  };
};
