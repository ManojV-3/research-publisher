import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Types "../types/faculty-publications";

module {
  // ── State types ──────────────────────────────────────────────────────────────
  public type FacultyMap = Map.Map<Nat, Types.Faculty>;
  public type PublicationMap = Map.Map<Nat, Types.Publication>;

  // ── Faculty helpers ──────────────────────────────────────────────────────────

  /// Find an existing faculty by name (case-sensitive), or null if absent.
  public func findFacultyByName(
    faculties : FacultyMap,
    name : Text,
  ) : ?Types.Faculty {
    faculties.entries()
      |> _.find(func((_, f) : (Nat, Types.Faculty)) : Bool { f.name == name })
      |> (switch (_) { case (?(_, f)) ?f; case null null });
  };

  /// Insert a new faculty record; returns the new Faculty.
  public func insertFaculty(
    faculties : FacultyMap,
    nextId : Nat,
    name : Text,
    designation : Types.Designation,
    joiningDate : Text,
  ) : Types.Faculty {
    let f : Types.Faculty = { id = nextId; name; designation; joiningDate };
    faculties.add(nextId, f);
    f;
  };

  // ── Publication helpers ───────────────────────────────────────────────────────

  /// Insert a new publication record; returns the new Publication.
  public func insertPublication(
    publications : PublicationMap,
    nextId : Nat,
    facultyId : Nat,
    req : Types.AddPublicationRequest,
  ) : Types.Publication {
    let p : Types.Publication = {
      id = nextId;
      facultyId;
      publicationType = req.publicationType;
      title = req.title;
      publicationName = req.publicationName;
      issnIsbn = req.issnIsbn;
      month = req.month;
      year = req.year;
      publisherDoi = req.publisherDoi;
    };
    publications.add(nextId, p);
    p;
  };

  /// Update an existing publication record in-place; traps if not found.
  public func updatePublication(
    publications : PublicationMap,
    req : Types.UpdatePublicationRequest,
  ) : () {
    let existing = switch (publications.get(req.publicationId)) {
      case (?p) p;
      case null Runtime.trap("Publication not found: " # req.publicationId.toText());
    };
    let updated : Types.Publication = {
      existing with
      publicationType = req.publicationType;
      title = req.title;
      publicationName = req.publicationName;
      issnIsbn = req.issnIsbn;
      month = req.month;
      year = req.year;
      publisherDoi = req.publisherDoi;
    };
    publications.add(req.publicationId, updated);
  };

  /// Delete a publication by id; traps if not found.
  public func deletePublication(
    publications : PublicationMap,
    publicationId : Nat,
  ) : () {
    if (not publications.containsKey(publicationId)) {
      Runtime.trap("Publication not found: " # publicationId.toText());
    };
    publications.remove(publicationId);
  };

  /// Retrieve a single publication joined with faculty; returns null if not found.
  public func getPublication(
    publications : PublicationMap,
    faculties : FacultyMap,
    publicationId : Nat,
  ) : ?Types.PublicationWithFaculty {
    switch (publications.get(publicationId)) {
      case null null;
      case (?pub) {
        switch (faculties.get(pub.facultyId)) {
          case null null;
          case (?fac) ?{ publication = pub; faculty = fac };
        };
      };
    };
  };

  /// List publications joined with their faculty, applying optional filters and sort.
  public func listPublications(
    publications : PublicationMap,
    faculties : FacultyMap,
    filters : Types.PublicationFilters,
    sortOrder : ?Types.SortOrder,
  ) : [Types.PublicationWithFaculty] {
    // Build joined list, skipping orphaned publications
    let joined = publications.entries()
      |> _.filterMap(func((_, pub) : (Nat, Types.Publication)) : ?Types.PublicationWithFaculty {
        switch (faculties.get(pub.facultyId)) {
          case null null;
          case (?fac) ?{ publication = pub; faculty = fac };
        };
      })
      |> _.toArray();

    // Apply filters
    let filtered = joined.filter(func(pwf : Types.PublicationWithFaculty) : Bool {
      let pub = pwf.publication;
      let fac = pwf.faculty;

      let matchFacultyName = switch (filters.facultyName) {
        case null true;
        case (?n) fac.name.toLower().contains(#text (n.toLower()));
      };
      let matchDesignation = switch (filters.designation) {
        case null true;
        case (?d) fac.designation == d;
      };
      let matchPubType = switch (filters.publicationType) {
        case null true;
        case (?t) pub.publicationType == t;
      };
      let matchYear = switch (filters.year) {
        case null true;
        case (?y) pub.year == y;
      };
      let matchMonth = switch (filters.month) {
        case null true;
        case (?m) pub.month == m;
      };
      let matchJoiningYear = switch (filters.joiningYear) {
        case null true;
        case (?jy) fac.joiningDate.startsWith(#text jy);
      };

      matchFacultyName and matchDesignation and matchPubType and matchYear and matchMonth and matchJoiningYear;
    });

    // Apply sort
    switch (sortOrder) {
      case null filtered;
      case (?#YearDesc) filtered.sort(func(a : Types.PublicationWithFaculty, b : Types.PublicationWithFaculty) : { #less; #equal; #greater } {
        Int.compare(b.publication.year, a.publication.year);
      });
      case (?#YearAsc) filtered.sort(func(a : Types.PublicationWithFaculty, b : Types.PublicationWithFaculty) : { #less; #equal; #greater } {
        Int.compare(a.publication.year, b.publication.year);
      });
      case (?#FacultyNameAZ) filtered.sort(func(a : Types.PublicationWithFaculty, b : Types.PublicationWithFaculty) : { #less; #equal; #greater } {
        Text.compare(a.faculty.name, b.faculty.name);
      });
    };
  };

  /// List all faculty records.
  public func listFaculty(faculties : FacultyMap) : [Types.Faculty] {
    faculties.entries()
      |> _.map(func((_, f) : (Nat, Types.Faculty)) : Types.Faculty { f })
      |> _.toArray();
  };
};
