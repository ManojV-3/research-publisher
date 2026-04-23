import Map "mo:core/Map";
import FPTypes "types/faculty-publications";
import Lib "lib/faculty-publications";
import FPMixin "mixins/faculty-publications-api";

actor {
  // ── Stable state ──────────────────────────────────────────────────────────────
  let faculties : Lib.FacultyMap = Map.empty<Nat, FPTypes.Faculty>();
  let publications : Lib.PublicationMap = Map.empty<Nat, FPTypes.Publication>();

  // ── Mixin composition ─────────────────────────────────────────────────────────
  include FPMixin(faculties, publications);
};
