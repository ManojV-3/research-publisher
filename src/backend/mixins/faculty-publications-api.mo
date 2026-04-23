import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Types "../types/faculty-publications";
import Lib "../lib/faculty-publications";

mixin (
  faculties : Lib.FacultyMap,
  publications : Lib.PublicationMap,
) {
  var nextFacultyId : Nat = 1;
  var nextPublicationId : Nat = 1;
  var adminPrincipal : ?Principal = null;

  // ── Admin setup ───────────────────────────────────────────────────────────────

  /// Set admin principal. Can only be called once (when no admin is set).
  public shared ({ caller }) func setAdmin() : async () {
    switch (adminPrincipal) {
      case (?_) Runtime.trap("Admin already set");
      case null {
        adminPrincipal := ?caller;
      };
    };
  };

  /// Get current admin principal (for verification).
  public query func getAdmin() : async ?Principal {
    adminPrincipal;
  };

  // ── Writes (admin-only) ───────────────────────────────────────────────────────

  /// Add faculty record (reuse existing by name) and attach a new publication.
  /// Returns the created publication id.
  public shared ({ caller }) func addFacultyAndPublication(
    req : Types.AddPublicationRequest
  ) : async Nat {
    switch (adminPrincipal) {
      case (?admin) {
        if (not Principal.equal(caller, admin)) {
          Runtime.trap("Unauthorized: admin only");
        };
      };
      case null Runtime.trap("Admin not configured");
    };

    // Reuse or create faculty
    let faculty = switch (Lib.findFacultyByName(faculties, req.facultyName)) {
      case (?existing) existing;
      case null {
        let f = Lib.insertFaculty(faculties, nextFacultyId, req.facultyName, req.designation, req.joiningDate);
        nextFacultyId += 1;
        f;
      };
    };

    // Create publication
    let pub = Lib.insertPublication(publications, nextPublicationId, faculty.id, req);
    nextPublicationId += 1;
    pub.id;
  };

  /// Update an existing publication. Admin-only.
  public shared ({ caller }) func updatePublication(
    req : Types.UpdatePublicationRequest
  ) : async () {
    switch (adminPrincipal) {
      case (?admin) {
        if (not Principal.equal(caller, admin)) {
          Runtime.trap("Unauthorized: admin only");
        };
      };
      case null Runtime.trap("Admin not configured");
    };
    Lib.updatePublication(publications, req);
  };

  /// Delete a publication by id. Admin-only.
  public shared ({ caller }) func deletePublication(
    publicationId : Nat
  ) : async () {
    switch (adminPrincipal) {
      case (?admin) {
        if (not Principal.equal(caller, admin)) {
          Runtime.trap("Unauthorized: admin only");
        };
      };
      case null Runtime.trap("Admin not configured");
    };
    Lib.deletePublication(publications, publicationId);
  };

  // ── Queries (public) ──────────────────────────────────────────────────────────

  /// List publications with optional filters and sort.
  public query func listPublications(
    filters : Types.PublicationFilters,
    sortOrder : ?Types.SortOrder,
  ) : async [Types.PublicationWithFaculty] {
    Lib.listPublications(publications, faculties, filters, sortOrder);
  };

  /// Get a single publication (with faculty info) by id.
  public query func getPublication(
    publicationId : Nat
  ) : async ?Types.PublicationWithFaculty {
    Lib.getPublication(publications, faculties, publicationId);
  };

  /// List all faculty records.
  public query func listFaculty() : async [Types.Faculty] {
    Lib.listFaculty(faculties);
  };
};
