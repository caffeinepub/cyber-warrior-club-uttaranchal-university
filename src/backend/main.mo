import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type UserProfile = {
    name : Text;
    email : ?Text;
    bio : ?Text;
  };

  public type Writeup = {
    id : Text;
    title : Text;
    content : Text;
    pdf : ?Storage.ExternalBlob;
    createdAt : Int;
    author : Text;
    tags : [Text];
  };

  public type Resource = {
    id : Text;
    title : Text;
    url : Text;
    description : Text;
    createdAt : Int;
    category : Text;
  };

  public type Doubt = {
    id : Text;
    question : Text;
    author : Principal;
    createdAt : Int;
    resolved : Bool;
    resolutionNote : ?Text;
  };

  public type Event = {
    id : Text;
    title : Text;
    description : Text;
    date : Int;
    registrationLink : ?Text;
    createdAt : Int;
  };

  public type News = {
    id : Text;
    title : Text;
    content : Text;
    createdAt : Int;
    author : Text;
    category : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let writeups = Map.empty<Text, Writeup>();
  let resources = Map.empty<Text, Resource>();
  let doubts = Map.empty<Text, Doubt>();
  let events = Map.empty<Text, Event>();
  let news = Map.empty<Text, News>();

  ////////////////////////
  // Helper Functions
  ////////////////////////

  func getExternalBlobById(id : Text) : async ?Storage.ExternalBlob {
    // In a real implementation, fetch the blob from storage
    // For now, return null as a placeholder
    null;
  };

  ////////////////////////
  // User Profile Management
  ////////////////////////

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  ////////////////////////
  // Admin Management
  ////////////////////////

  public shared ({ caller }) func addAdmin(user : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign admin roles");
    };
    AccessControl.assignRole(accessControlState, caller, user, #admin);
  };

  ////////////////////////
  // Writeups
  ////////////////////////

  public shared ({ caller }) func createWriteup(
    title : Text,
    content : Text,
    author : Text,
    tags : [Text],
    blobId : ?Text,
  ) : async ?Writeup {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create writeups");
    };

    let writeup : Writeup = {
      id = writeups.size().toText();
      title;
      content;
      pdf =
        switch (blobId) {
        case (?id) { await getExternalBlobById(id) };
        case (null) { null };
        };
      createdAt = Time.now();
      author;
      tags;
    };
    writeups.add(writeup.id, writeup);
    ?writeup;
  };

  public shared ({ caller }) func updateWriteup(
    id : Text,
    title : Text,
    content : Text,
    author : Text,
    tags : [Text],
    blobId : ?Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update writeups");
    };

    switch (writeups.get(id)) {
      case (?existing) {
        let updated : Writeup = {
          id = existing.id;
          title;
          content;
          pdf =
            switch (blobId) {
            case (?newBlobId) { await getExternalBlobById(newBlobId) };
            case (null) { existing.pdf };
            };
          createdAt = existing.createdAt;
          author;
          tags;
        };
        writeups.add(id, updated);
        true;
      };
      case (null) { false };
    };
  };

  public shared ({ caller }) func deleteWriteup(id : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete writeups");
    };

    switch (writeups.get(id)) {
      case (?_) {
        writeups.remove(id);
        true;
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getWriteup(id : Text) : async ?Writeup {
    writeups.get(id);
  };

  public query ({ caller }) func listWriteups(queryText : ?Text, tag : ?Text) : async [Writeup] {
    writeups.values().toArray().filter(
      func(w) {
        let matchesQuery = switch (queryText) {
          case (?q) { w.title.contains(#text q) or w.content.contains(#text q) };
          case (null) { true };
        };
        let matchesTag = switch (tag) {
          case (?t) {
            w.tags.any(
              func(tag) { return Text.equal(tag, t) }
            );
          };
          case (null) { true };
        };
        matchesQuery and matchesTag;
      }
    );
  };

  ////////////////////////
  // Resources
  ////////////////////////

  public shared ({ caller }) func createResource(
    title : Text,
    url : Text,
    description : Text,
    category : Text,
  ) : async Resource {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create resources");
    };

    let resource : Resource = {
      id = resources.size().toText();
      title;
      url;
      description;
      createdAt = Time.now();
      category;
    };
    resources.add(resource.id, resource);
    resource;
  };

  public shared ({ caller }) func updateResource(
    id : Text,
    title : Text,
    url : Text,
    description : Text,
    category : Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update resources");
    };

    switch (resources.get(id)) {
      case (?existing) {
        let updated : Resource = {
          id = existing.id;
          title;
          url;
          description;
          createdAt = existing.createdAt;
          category;
        };
        resources.add(id, updated);
        true;
      };
      case (null) { false };
    };
  };

  public shared ({ caller }) func deleteResource(id : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete resources");
    };

    switch (resources.get(id)) {
      case (?_) {
        resources.remove(id);
        true;
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getResource(id : Text) : async ?Resource {
    resources.get(id);
  };

  public query ({ caller }) func listResources(category : ?Text, queryText : ?Text) : async [Resource] {
    resources.values().toArray().filter(
      func(r) {
        let matchesCategory = switch (category) {
          case (?c) { Text.equal(r.category, c) };
          case (null) { true };
        };
        let matchesQuery = switch (queryText) {
          case (?q) { r.title.contains(#text q) or r.description.contains(#text q) };
          case (null) { true };
        };
        matchesCategory and matchesQuery;
      }
    );
  };

  ////////////////////////
  // Doubts
  ////////////////////////

  public shared ({ caller }) func submitDoubt(
    question : Text
  ) : async Doubt {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only authenticated users can submit doubts");
    };

    let doubt : Doubt = {
      id = doubts.size().toText();
      question;
      author = caller;
      createdAt = Time.now();
      resolved = false;
      resolutionNote = null;
    };
    doubts.add(doubt.id, doubt);
    doubt;
  };

  public query ({ caller }) func getDoubt(id : Text) : async ?Doubt {
    doubts.get(id);
  };

  public query ({ caller }) func listDoubts(resolved : ?Bool, queryText : ?Text) : async [Doubt] {
    doubts.values().toArray().filter(
      func(d) {
        let matchesResolved = switch (resolved) {
          case (?isResolved) { d.resolved == isResolved };
          case (null) { true };
        };
        let matchesQuery = switch (queryText) {
          case (?q) { d.question.contains(#text q) };
          case (null) { true };
        };
        matchesResolved and matchesQuery;
      }
    );
  };

  public shared ({ caller }) func resolveDoubt(
    id : Text,
    resolutionNote : Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can resolve doubts");
    };

    switch (doubts.get(id)) {
      case (?doubt) {
        let updatedDoubt : Doubt = {
          id = doubt.id;
          question = doubt.question;
          author = doubt.author;
          createdAt = doubt.createdAt;
          resolved = true;
          resolutionNote = ?resolutionNote;
        };
        doubts.add(id, updatedDoubt);
        true;
      };
      case (null) { false };
    };
  };

  ////////////////////////
  // Events
  ////////////////////////

  public shared ({ caller }) func createEvent(
    title : Text,
    description : Text,
    date : Int,
    registrationLink : ?Text,
  ) : async Event {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create events");
    };

    let event : Event = {
      id = events.size().toText();
      title;
      description;
      date;
      registrationLink;
      createdAt = Time.now();
    };
    events.add(event.id, event);
    event;
  };

  public shared ({ caller }) func updateEvent(
    id : Text,
    title : Text,
    description : Text,
    date : Int,
    registrationLink : ?Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update events");
    };

    switch (events.get(id)) {
      case (?existing) {
        let updated : Event = {
          id = existing.id;
          title;
          description;
          date;
          registrationLink;
          createdAt = existing.createdAt;
        };
        events.add(id, updated);
        true;
      };
      case (null) { false };
    };
  };

  public shared ({ caller }) func deleteEvent(id : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete events");
    };

    switch (events.get(id)) {
      case (?_) {
        events.remove(id);
        true;
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getEvent(id : Text) : async ?Event {
    events.get(id);
  };

  public query ({ caller }) func listEvents(
    upcoming : ?Bool,
    queryText : ?Text,
  ) : async [Event] {
    let now = Time.now();
    events.values().toArray().filter(
      func(e) {
        let matchesUpcoming = switch (upcoming) {
          case (?isUpcoming) { isUpcoming == (e.date >= now) };
          case (null) { true };
        };
        let matchesQuery = switch (queryText) {
          case (?q) { e.title.contains(#text q) or e.description.contains(#text q) };
          case (null) { true };
        };
        matchesUpcoming and matchesQuery;
      }
    );
  };

  ////////////////////////
  // News
  ////////////////////////

  public shared ({ caller }) func createNews(
    title : Text,
    content : Text,
    author : Text,
    category : Text,
  ) : async News {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create news posts");
    };

    let newsItem : News = {
      id = news.size().toText();
      title;
      content;
      createdAt = Time.now();
      author;
      category;
    };
    news.add(newsItem.id, newsItem);
    newsItem;
  };

  public shared ({ caller }) func updateNews(
    id : Text,
    title : Text,
    content : Text,
    author : Text,
    category : Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update news posts");
    };

    switch (news.get(id)) {
      case (?existing) {
        let updated : News = {
          id = existing.id;
          title;
          content;
          createdAt = existing.createdAt;
          author;
          category;
        };
        news.add(id, updated);
        true;
      };
      case (null) { false };
    };
  };

  public shared ({ caller }) func deleteNews(id : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete news posts");
    };

    switch (news.get(id)) {
      case (?_) {
        news.remove(id);
        true;
      };
      case (null) { false };
    };
  };

  public query ({ caller }) func getNews(id : Text) : async ?News {
    news.get(id);
  };

  public query ({ caller }) func listNews(
    category : ?Text,
    queryText : ?Text,
    startTime : ?Int,
    endTime : ?Int,
  ) : async [News] {
    news.values().toArray().filter(
      func(n) {
        let matchesCategory = switch (category) {
          case (?c) { Text.equal(n.category, c) };
          case (null) { true };
        };
        let matchesQuery = switch (queryText) {
          case (?q) { n.title.contains(#text q) or n.content.contains(#text q) };
          case (null) { true };
        };
        let matchesStartTime = switch (startTime) {
          case (?start) { n.createdAt >= start };
          case (null) { true };
        };
        let matchesEndTime = switch (endTime) {
          case (?end) { n.createdAt <= end };
          case (null) { true };
        };
        matchesCategory and matchesQuery and matchesStartTime and matchesEndTime;
      }
    );
  };

  public query ({ caller }) func searchAllContent(queryText : Text) : async {
    writeups : [Writeup];
    resources : [Resource];
    doubts : [Doubt];
    events : [Event];
    news : [News];
  } {
    let filteredWriteups = writeups.values().toArray().filter(
      func(w) { w.title.contains(#text queryText) or w.content.contains(#text queryText) }
    );

    let filteredResources = resources.values().toArray().filter(
      func(r) { r.title.contains(#text queryText) or r.description.contains(#text queryText) }
    );

    let filteredDoubts = doubts.values().toArray().filter(
      func(d) { d.question.contains(#text queryText) }
    );

    let filteredEvents = events.values().toArray().filter(
      func(e) { e.title.contains(#text queryText) or e.description.contains(#text queryText) }
    );

    let filteredNews = news.values().toArray().filter(
      func(n) { n.title.contains(#text queryText) or n.content.contains(#text queryText) }
    );

    {
      writeups = filteredWriteups;
      resources = filteredResources;
      doubts = filteredDoubts;
      events = filteredEvents;
      news = filteredNews;
    };
  };
};
