module {
  public type Designation = {
    #Professor;
    #AssociateProfessor;
    #AssistantProfessor;
    #Lecturer;
    #Other;
  };

  public type PublicationType = {
    #Journal;
    #Conference;
    #BookChapter;
    #Book;
  };

  public type Faculty = {
    id : Nat;
    name : Text;
    designation : Designation;
    joiningDate : Text; // YYYY-MM-DD
  };

  public type Publication = {
    id : Nat;
    facultyId : Nat;
    publicationType : PublicationType;
    title : Text;
    publicationName : Text;
    issnIsbn : Text;
    month : Nat; // 1-12
    year : Int;
    publisherDoi : ?Text;
  };

  public type PublicationWithFaculty = {
    publication : Publication;
    faculty : Faculty;
  };

  public type PublicationFilters = {
    facultyName : ?Text;
    designation : ?Designation;
    publicationType : ?PublicationType;
    year : ?Int;
    month : ?Nat;
    joiningYear : ?Text;
  };

  public type SortOrder = {
    #YearDesc;
    #YearAsc;
    #FacultyNameAZ;
  };

  public type AddPublicationRequest = {
    facultyName : Text;
    designation : Designation;
    joiningDate : Text;
    publicationType : PublicationType;
    title : Text;
    publicationName : Text;
    issnIsbn : Text;
    month : Nat;
    year : Int;
    publisherDoi : ?Text;
  };

  public type UpdatePublicationRequest = {
    publicationId : Nat;
    publicationType : PublicationType;
    title : Text;
    publicationName : Text;
    issnIsbn : Text;
    month : Nat;
    year : Int;
    publisherDoi : ?Text;
  };
};
