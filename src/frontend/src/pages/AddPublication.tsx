import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, PlusCircle, RotateCcw, Save, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  useAddPublication,
  useUpdatePublication,
} from "../hooks/usePublications";
import {
  DESIGNATION_LABELS,
  Designation,
  MONTH_NAMES,
  PUBLICATION_TYPE_LABELS,
  PublicationType,
} from "../types";
import type {
  AddPublicationRequest,
  PublicationWithFaculty,
  UpdatePublicationRequest,
} from "../types";

type FormValues = {
  facultyName: string;
  joiningDate: string;
  title: string;
  publicationName: string;
  issnIsbn: string;
  year: string;
  publisherDoi: string;
};

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 50 }, (_, i) => String(CURRENT_YEAR - i));

// Read edit state passed via router navigation
function getEditPublication(): PublicationWithFaculty | null {
  try {
    // TanStack Router passes state via window.history.state
    const state = window.history.state as Record<string, unknown> | null;
    const pub = state?.editPublication as PublicationWithFaculty | undefined;
    return pub ?? null;
  } catch {
    return null;
  }
}

export default function AddPublication() {
  const navigate = useNavigate();
  const editPub = getEditPublication();
  const isEditMode = !!editPub;

  const { mutateAsync: addAsync, isPending: isAdding } = useAddPublication();
  const { mutateAsync: updateAsync, isPending: isUpdating } =
    useUpdatePublication();
  const isPending = isAdding || isUpdating;

  const [designation, setDesignation] = useState<Designation | "">(
    isEditMode ? (editPub!.faculty.designation as Designation) : "",
  );
  const [pubType, setPubType] = useState<PublicationType | "">(
    isEditMode ? (editPub!.publication.publicationType as PublicationType) : "",
  );
  const [month, setMonth] = useState<string>(
    isEditMode ? editPub!.publication.month.toString() : "",
  );
  const [year, setYear] = useState<string>(
    isEditMode ? editPub!.publication.year.toString() : "",
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: isEditMode
      ? {
          facultyName: editPub!.faculty.name,
          joiningDate: editPub!.faculty.joiningDate,
          title: editPub!.publication.title,
          publicationName: editPub!.publication.publicationName,
          issnIsbn: editPub!.publication.issnIsbn,
          year: editPub!.publication.year.toString(),
          publisherDoi: editPub!.publication.publisherDoi ?? "",
        }
      : {},
  });

  const handleClear = () => {
    reset();
    setDesignation("");
    setPubType("");
    setMonth("");
    setYear("");
  };

  const onSubmit = async (data: FormValues) => {
    if (!designation || !pubType || !month || !year) return;

    if (isEditMode) {
      const req: UpdatePublicationRequest = {
        publicationId: editPub!.publication.id,
        publicationType: pubType as PublicationType,
        title: data.title,
        publicationName: data.publicationName,
        issnIsbn: data.issnIsbn,
        month: BigInt(month),
        year: BigInt(year),
        publisherDoi: data.publisherDoi || undefined,
      };
      try {
        await updateAsync(req);
        // Delay navigation so the success toast is visible
        setTimeout(() => navigate({ to: "/view" }), 1500);
      } catch {
        // errors handled in hook
      }
    } else {
      const req: AddPublicationRequest = {
        facultyName: data.facultyName,
        designation: designation as Designation,
        joiningDate: data.joiningDate,
        publicationType: pubType as PublicationType,
        title: data.title,
        publicationName: data.publicationName,
        issnIsbn: data.issnIsbn,
        month: BigInt(month),
        year: BigInt(year),
        publisherDoi: data.publisherDoi || undefined,
      };
      try {
        await addAsync(req);
        handleClear();
        // Delay navigation so the success toast is visible
        setTimeout(() => navigate({ to: "/view" }), 1500);
      } catch {
        // errors handled in hook
      }
    }
  };

  return (
    <div
      className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in"
      data-ocid="add_publication.page"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-display text-foreground">
          {isEditMode ? "Edit Publication" : "Add Publication"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {isEditMode
            ? "Update the publication details below."
            : "Enter faculty and publication details below."}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Faculty Section */}
        <Card className="card-elevated">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <User className="h-4 w-4 text-primary" />
              </div>
              Faculty Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="facultyName">
                  Faculty Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="facultyName"
                  placeholder="Dr. Jane Smith"
                  disabled={isEditMode}
                  data-ocid="add_publication.faculty_name.input"
                  {...register("facultyName", {
                    required: "Faculty name is required",
                  })}
                />
                {errors.facultyName && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="add_publication.faculty_name.field_error"
                  >
                    {errors.facultyName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="designation">
                  Designation <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={designation}
                  onValueChange={(v) => setDesignation(v as Designation)}
                  disabled={isEditMode}
                >
                  <SelectTrigger
                    id="designation"
                    data-ocid="add_publication.designation.select"
                  >
                    <SelectValue placeholder="Select designation" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(Designation).map((d) => (
                      <SelectItem key={d} value={d}>
                        {DESIGNATION_LABELS[d]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!designation && (
                  <p
                    className="text-xs text-destructive hidden"
                    data-ocid="add_publication.designation.field_error"
                  >
                    Required
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="joiningDate">
                Joining Date <span className="text-destructive">*</span>
              </Label>
              <Input
                id="joiningDate"
                type="date"
                disabled={isEditMode}
                data-ocid="add_publication.joining_date.input"
                {...register("joiningDate", {
                  required: "Joining date is required",
                })}
              />
              {errors.joiningDate && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="add_publication.joining_date.field_error"
                >
                  {errors.joiningDate.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Publication Section */}
        <Card className="card-elevated">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
                <BookOpen className="h-4 w-4 text-secondary" />
              </div>
              Publication Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pubType">
                Publication Type <span className="text-destructive">*</span>
              </Label>
              <Select
                value={pubType}
                onValueChange={(v) => setPubType(v as PublicationType)}
              >
                <SelectTrigger
                  id="pubType"
                  data-ocid="add_publication.pub_type.select"
                >
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(PublicationType).map((t) => (
                    <SelectItem key={t} value={t}>
                      {PUBLICATION_TYPE_LABELS[t]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Publication title"
                data-ocid="add_publication.title.input"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="add_publication.title.field_error"
                >
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="publicationName">
                {pubType
                  ? `${PUBLICATION_TYPE_LABELS[pubType]} Name`
                  : "Journal / Conference / Book Name"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="publicationName"
                placeholder="e.g. Nature, IEEE CVPR, Springer"
                data-ocid="add_publication.publication_name.input"
                {...register("publicationName", {
                  required: "Publication name is required",
                })}
              />
              {errors.publicationName && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="add_publication.publication_name.field_error"
                >
                  {errors.publicationName.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="issnIsbn">
                  ISSN / ISBN <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="issnIsbn"
                  placeholder="e.g. 1234-5678"
                  data-ocid="add_publication.issn_isbn.input"
                  {...register("issnIsbn", {
                    required: "ISSN/ISBN is required",
                  })}
                />
                {errors.issnIsbn && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="add_publication.issn_isbn.field_error"
                  >
                    {errors.issnIsbn.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="publisherDoi">Publisher / DOI (Optional)</Label>
                <Input
                  id="publisherDoi"
                  placeholder="e.g. 10.1234/example"
                  data-ocid="add_publication.publisher_doi.input"
                  {...register("publisherDoi")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  Month <span className="text-destructive">*</span>
                </Label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger data-ocid="add_publication.month.select">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    {MONTH_NAMES.map((m) => (
                      <SelectItem
                        key={m}
                        value={String(MONTH_NAMES.indexOf(m) + 1)}
                      >
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>
                  Year <span className="text-destructive">*</span>
                </Label>
                <Select value={year} onValueChange={setYear}>
                  <SelectTrigger data-ocid="add_publication.year.select">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {YEARS.map((y) => (
                      <SelectItem key={y} value={y}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end">
          {isEditMode ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/view" })}
              className="gap-2"
              data-ocid="add_publication.cancel_button"
            >
              Cancel
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={handleClear}
              className="gap-2"
              data-ocid="add_publication.clear_button"
            >
              <RotateCcw className="h-4 w-4" />
              Clear
            </Button>
          )}
          <Button
            type="submit"
            disabled={isPending || !designation || !pubType || !month || !year}
            className="gap-2 min-w-[160px]"
            data-ocid="add_publication.submit_button"
          >
            {isEditMode ? (
              <>
                <Save className="h-4 w-4" />
                {isPending ? "Updating…" : "Update Publication"}
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" />
                {isPending ? "Saving…" : "Save Publication"}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
