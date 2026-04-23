import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AddPublicationRequest {
    month: bigint;
    title: string;
    designation: Designation;
    year: bigint;
    joiningDate: string;
    publisherDoi?: string;
    publicationName: string;
    issnIsbn: string;
    publicationType: PublicationType;
    facultyName: string;
}
export interface PublicationWithFaculty {
    faculty: Faculty;
    publication: Publication;
}
export interface Faculty {
    id: bigint;
    name: string;
    designation: Designation;
    joiningDate: string;
}
export interface Publication {
    id: bigint;
    month: bigint;
    title: string;
    facultyId: bigint;
    year: bigint;
    publisherDoi?: string;
    publicationName: string;
    issnIsbn: string;
    publicationType: PublicationType;
}
export interface UpdatePublicationRequest {
    month: bigint;
    title: string;
    year: bigint;
    publisherDoi?: string;
    publicationId: bigint;
    publicationName: string;
    issnIsbn: string;
    publicationType: PublicationType;
}
export interface PublicationFilters {
    month?: bigint;
    designation?: Designation;
    year?: bigint;
    joiningYear?: string;
    publicationType?: PublicationType;
    facultyName?: string;
}
export enum Designation {
    Lecturer = "Lecturer",
    AssistantProfessor = "AssistantProfessor",
    AssociateProfessor = "AssociateProfessor",
    Professor = "Professor",
    Other = "Other"
}
export enum PublicationType {
    Journal = "Journal",
    Book = "Book",
    Conference = "Conference",
    BookChapter = "BookChapter"
}
export enum SortOrder {
    FacultyNameAZ = "FacultyNameAZ",
    YearDesc = "YearDesc",
    YearAsc = "YearAsc"
}
export interface backendInterface {
    addFacultyAndPublication(req: AddPublicationRequest): Promise<bigint>;
    deletePublication(publicationId: bigint): Promise<void>;
    getAdmin(): Promise<Principal | null>;
    getPublication(publicationId: bigint): Promise<PublicationWithFaculty | null>;
    listFaculty(): Promise<Array<Faculty>>;
    listPublications(filters: PublicationFilters, sortOrder: SortOrder | null): Promise<Array<PublicationWithFaculty>>;
    setAdmin(): Promise<void>;
    updatePublication(req: UpdatePublicationRequest): Promise<void>;
}
