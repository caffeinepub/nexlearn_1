import List "mo:core/List";
import Map "mo:core/Map";
import Nat32 "mo:core/Nat32";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  module Course {
    public func compareByCategory(course1 : Course, course2 : Course) : Order.Order {
      switch (Text.compare(course1.category, course2.category)) {
        case (#equal) { Text.compare(course1.id, course2.id) };
        case (order) { order };
      };
    };
  };

  module UserProfile {
    public func compare(user1 : UserProfile, user2 : UserProfile) : Order.Order {
      Nat32.compare(user2.xpPoints, user1.xpPoints);
    };
  };

  type EnrollmentProgress = {
    courseId : Text;
    progress : Nat;
    completedLessons : Nat;
  };

  public type Course = {
    id : Text;
    title : Text;
    description : Text;
    instructor : Text;
    category : Text; // Technology, Science, Design, Business, AI
    duration : Text;
    level : Text; // Beginner/Intermediate/Advanced
    enrolledCount : Nat;
    curriculum : [Text];
  };

  public type UserProfile = {
    principal : Principal;
    displayName : Text;
    xpPoints : Nat32;
    completedCourses : Nat;
    badges : [Text];
  };

  let courseStore = Map.empty<Text, Course>();
  let userProfileStore = Map.empty<Principal, UserProfile>();
  let enrollmentStore = Map.empty<Principal, List.List<EnrollmentProgress>>();

  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Admin-only: Create a course
  public shared ({ caller }) func createCourse(course : Course) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create courses");
    };
    var mutableEnrolledCount = course.enrolledCount;
    mutableEnrolledCount := 0;
    courseStore.add(course.id, course);
  };

  // Public: Get all courses
  public query ({ caller }) func getAllCourses() : async [Course] {
    courseStore.values().toArray();
  };

  // Public: Get course by ID
  public query ({ caller }) func getCourseById(courseId : Text) : async ?Course {
    courseStore.get(courseId);
  };

  // Public: Filter courses by category
  public query ({ caller }) func filterCoursesByCategory(category : Text) : async [Course] {
    let filtered = courseStore.values().toArray().filter(
      func(course) {
        course.category == category;
      }
    );
    filtered.sort(Course.compareByCategory);
  };

  // User-only: Enroll in a course
  public shared ({ caller }) func enrollInCourse(courseId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can enroll in courses");
    };

    let course = switch (courseStore.get(courseId)) {
      case (null) { Runtime.trap("Course not found") };
      case (?c) { c };
    };
    let userProfile = await getOrCreateUser(caller);

    // Check if already enrolled
    let enrollments = switch (enrollmentStore.get(caller)) {
      case (null) { List.empty<EnrollmentProgress>() };
      case (?e) { e };
    };
    let alreadyEnrolled = enrollments.any(
      func(e) {
        e.courseId == courseId;
      }
    );
    if (alreadyEnrolled) { Runtime.trap("Already enrolled") };

    enrollments.add({ courseId; progress = 0; completedLessons = 0 });
    enrollmentStore.add(caller, enrollments);
  };

  // User-only: Update lesson progress
  public shared ({ caller }) func updateLessonProgress(courseId : Text, lessonProgress : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update lesson progress");
    };

    let course = switch (courseStore.get(courseId)) {
      case (null) { Runtime.trap("Course not found") };
      case (?c) { c };
    };
    let userProfile = await getOrCreateUser(caller);

    // Check enrollment
    let enrollments = switch (enrollmentStore.get(caller)) {
      case (null) { List.empty<EnrollmentProgress>() };
      case (?e) { e };
    };
    let hasEnrollment = enrollments.any(
      func(e) {
        e.courseId == courseId;
      }
    );
    if (not hasEnrollment) { Runtime.trap("Not enrolled in course") };

    // Update progress
    let newEnrollments = enrollments.map<EnrollmentProgress, EnrollmentProgress>(
      func(progress) {
        if (progress.courseId == courseId) {
          { courseId = courseId; progress = lessonProgress; completedLessons = progress.completedLessons + 1 };
        } else { progress };
      }
    );
    enrollmentStore.add(caller, newEnrollments);
  };

  // User-only: Get my enrollments
  public query ({ caller }) func getMyEnrollments() : async [EnrollmentProgress] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their enrollments");
    };

    let enrollments = switch (enrollmentStore.get(caller)) {
      case (null) { List.empty<EnrollmentProgress>() };
      case (?e) { e };
    };
    enrollments.toArray();
  };

  // Public: Check if enrolled in a course
  public query ({ caller }) func isEnrolledInCourse(courseId : Text) : async Bool {
    let enrollments = switch (enrollmentStore.get(caller)) {
      case (null) { List.empty<EnrollmentProgress>() };
      case (?e) { e };
    };
    enrollments.any(
      func(e) {
        e.courseId == courseId;
      }
    );
  };

  // User-only: Complete a course
  public shared ({ caller }) func completeCourse(courseId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can complete courses");
    };

    let course = switch (courseStore.get(courseId)) {
      case (null) { Runtime.trap("Course not found") };
      case (?c) { c };
    };

    // Check enrollment and progress
    let enrollments = switch (enrollmentStore.get(caller)) {
      case (null) { List.empty<EnrollmentProgress>() };
      case (?e) { e };
    };
    let hasEnrollment = enrollments.any(
      func(e) {
        e.courseId == courseId;
      }
    );
    if (not hasEnrollment) { Runtime.trap("Not enrolled in course") };

    let userProfile = await getOrCreateUser(caller);

    // Reward XP and badge
    let updatedProfile = {
      userProfile with
      xpPoints = userProfile.xpPoints + 50;
      completedCourses = userProfile.completedCourses + 1;
      badges = userProfile.badges.concat(["Completed: " # course.title]);
    };
    userProfileStore.add(caller, updatedProfile);
  };

  // User-only: Update display name
  public shared ({ caller }) func updateDisplayName(newName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update their display name");
    };

    let userProfile = await getOrCreateUser(caller);
    let updatedProfile = { userProfile with displayName = newName };
    userProfileStore.add(caller, updatedProfile);
  };

  // User-only: Get my profile
  public query ({ caller }) func getMyProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their profile");
    };

    userProfileStore.get(caller);
  };

  // Required by frontend: Get caller's user profile
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfileStore.get(caller);
  };

  // Required by frontend: Save caller's user profile
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfileStore.add(caller, profile);
  };

  // Required by frontend: Get another user's profile
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfileStore.get(user);
  };

  // Public: Get leaderboard
  public query ({ caller }) func getLeaderboard() : async [UserProfile] {
    let allProfiles = userProfileStore.values().toArray();
    allProfiles.sort().sliceToArray(0, if (allProfiles.size() < 10) { allProfiles.size() } else { 10 });
  };

  // Internal helper function
  func getOrCreateUser(principal : Principal) : async UserProfile {
    switch (userProfileStore.get(principal)) {
      case (null) {
        let newUser : UserProfile = {
          principal;
          displayName = "New User";
          xpPoints = 0 : Nat32;
          completedCourses = 0;
          badges = Array.empty<Text>();
        };
        userProfileStore.add(principal, newUser);
        newUser;
      };
      case (?user) { user };
    };
  };

  // Admin-only: Initialize with seed data
  public shared ({ caller }) func initialize() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize");
    };

    let seedCourses = [
      {
        id = "tech101";
        title = "Introduction to Technology";
        description = "A beginner's guide to technology";
        instructor = "John Doe";
        category = "Technology";
        duration = "4 weeks";
        level = "Beginner";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "sci202";
        title = "Advanced Science Concepts";
        description = "Explore advanced topics in science";
        instructor = "Jane Smith";
        category = "Science";
        duration = "6 weeks";
        level = "Advanced";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "artistry";
        title = "Digital Art Mastery";
        description = "Learn digital art techniques";
        instructor = "Alex Creative";
        category = "Design";
        duration = "5 weeks";
        level = "Intermediate";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "bizgrowth";
        title = "Business Growth Strategies";
        description = "Boost your business skills";
        instructor = "Sam Entrepreneur";
        category = "Business";
        duration = "8 weeks";
        level = "Intermediate";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "ai101";
        title = "Introduction to AI";
        description = "Understand the basics of AI";
        instructor = "Kelly Tech";
        category = "AI";
        duration = "4 weeks";
        level = "Beginner";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "ai202";
        title = "Advanced AI Applications";
        description = "Explore AI in real-world scenarios";
        instructor = "Chris Innovator";
        category = "AI";
        duration = "8 weeks";
        level = "Advanced";
        enrolledCount = 0;
        curriculum = ["Lesson 1", "Lesson 2"];
      },
      {
        id = "sarthak-webdev";
        title = "Full-Stack Web Development";
        description = "Master modern web development from frontend to backend. Learn React, TypeScript, Node.js, and deploy scalable applications on the Internet Computer.";
        instructor = "Sarthak Arya";
        category = "Technology";
        duration = "10 weeks";
        level = "Intermediate";
        enrolledCount = 0;
        curriculum = [
          "HTML & CSS Fundamentals",
          "JavaScript Essentials",
          "React & TypeScript",
          "Backend with Node.js",
          "Databases & APIs",
          "Internet Computer & Web3",
          "Deployment & DevOps",
          "Capstone Project",
        ];
      },
    ];

    for (course in seedCourses.values()) {
      courseStore.add(course.id, course);
    };
  };
};
