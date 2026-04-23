export {
  Designation,
  PublicationType,
  SortOrder,
} from "../backend";

export type {
  Faculty,
  Publication,
  PublicationWithFaculty,
  PublicationFilters,
  AddPublicationRequest,
  UpdatePublicationRequest,
} from "../backend";

export const DESIGNATION_LABELS: Record<string, string> = {
  Professor: "Professor",
  AssociateProfessor: "Associate Professor",
  AssistantProfessor: "Assistant Professor",
  Lecturer: "Lecturer",
  Other: "Other",
};

export const PUBLICATION_TYPE_LABELS: Record<string, string> = {
  Journal: "Journal",
  Conference: "Conference",
  BookChapter: "Book Chapter",
  Book: "Book",
};

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const SORT_ORDER_LABELS: Record<string, string> = {
  YearDesc: "Latest Year First",
  YearAsc: "Oldest Year First",
  FacultyNameAZ: "Faculty Name A–Z",
};
