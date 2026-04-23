import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "@tanstack/react-router";
import { ArrowUpDown, Edit, Eye, Filter, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { EmptyState } from "../components/EmptyState";
import { PageLoader } from "../components/LoadingSpinner";
import { PublicationTypeIcon } from "../components/PublicationTypeIcon";
import { useAuth } from "../hooks/useAuth";
import {
  useDeletePublication,
  usePublications,
} from "../hooks/usePublications";
import {
  DESIGNATION_LABELS,
  Designation,
  MONTH_NAMES,
  PUBLICATION_TYPE_LABELS,
  PublicationType,
  SORT_ORDER_LABELS,
  SortOrder,
} from "../types";
import type { PublicationWithFaculty } from "../types";

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 50 }, (_, i) => String(CURRENT_YEAR - i));
const ALL = "__all__";

function PublicationCard({
  item,
  idx,
  onEdit,
  onDelete,
  isAdmin,
}: {
  item: PublicationWithFaculty;
  idx: number;
  onEdit: (item: PublicationWithFaculty) => void;
  onDelete: (item: PublicationWithFaculty) => void;
  isAdmin: boolean;
}) {
  return (
    <Card className="card-elevated" data-ocid={`view.item.${idx + 1}`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3 min-w-0">
            <PublicationTypeIcon
              type={item.publication.publicationType}
              className="shrink-0 mt-0.5"
            />
            <div className="min-w-0">
              <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
                {item.publication.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {item.publication.publicationName}
              </p>
            </div>
          </div>
          <PublicationTypeIcon
            type={item.publication.publicationType}
            showLabel
            className="shrink-0"
          />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground mb-4">
          <span>
            <span className="font-medium text-foreground">Faculty:</span>{" "}
            {item.faculty.name}
          </span>
          <span>
            <span className="font-medium text-foreground">Designation:</span>{" "}
            {DESIGNATION_LABELS[item.faculty.designation]}
          </span>
          <span>
            <span className="font-medium text-foreground">Joining:</span>{" "}
            {item.faculty.joiningDate}
          </span>
          <span>
            <span className="font-medium text-foreground">Date:</span>{" "}
            {MONTH_NAMES[Number(item.publication.month) - 1]}{" "}
            {item.publication.year.toString()}
          </span>
          <span className="col-span-2">
            <span className="font-medium text-foreground">ISSN/ISBN:</span>{" "}
            {item.publication.issnIsbn}
          </span>
          {item.publication.publisherDoi && (
            <span className="col-span-2">
              <span className="font-medium text-foreground">DOI:</span>{" "}
              {item.publication.publisherDoi}
            </span>
          )}
        </div>

        <div className="flex gap-2 pt-3 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1.5 text-xs"
            data-ocid={`view.view_button.${idx + 1}`}
          >
            <Eye className="h-3.5 w-3.5" /> View
          </Button>
          {isAdmin && (
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5 text-xs"
              onClick={() => onEdit(item)}
              data-ocid={`view.edit_button.${idx + 1}`}
            >
              <Edit className="h-3.5 w-3.5" /> Edit
            </Button>
          )}
          {isAdmin && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs text-destructive hover:bg-destructive/10"
              onClick={() => onDelete(item)}
              data-ocid={`view.delete_button.${idx + 1}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ViewPublications() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.YearDesc);
  const [searchName, setSearchName] = useState("");
  const [filterDesignation, setFilterDesignation] = useState(ALL);
  const [filterType, setFilterType] = useState(ALL);
  const [filterYear, setFilterYear] = useState(ALL);
  const [filterMonth, setFilterMonth] = useState(ALL);
  const [deleteTarget, setDeleteTarget] =
    useState<PublicationWithFaculty | null>(null);

  const { data: publications = [], isLoading } = usePublications({}, sortOrder);
  const { mutate: deletePublication, isPending: isDeleting } =
    useDeletePublication();

  const filtered = useMemo(() => {
    return publications.filter((item) => {
      if (
        searchName &&
        !item.faculty.name.toLowerCase().includes(searchName.toLowerCase())
      )
        return false;
      if (
        filterDesignation !== ALL &&
        item.faculty.designation !== filterDesignation
      )
        return false;
      if (filterType !== ALL && item.publication.publicationType !== filterType)
        return false;
      if (filterYear !== ALL && item.publication.year.toString() !== filterYear)
        return false;
      if (
        filterMonth !== ALL &&
        item.publication.month.toString() !== filterMonth
      )
        return false;
      return true;
    });
  }, [
    publications,
    searchName,
    filterDesignation,
    filterType,
    filterYear,
    filterMonth,
  ]);

  const handleDelete = () => {
    if (!deleteTarget) return;
    deletePublication(deleteTarget.publication.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  return (
    <div
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in"
      data-ocid="view_publications.page"
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">
            View Publications
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {filtered.length} record{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/add" })}
          className="gap-2"
          data-ocid="view.add_publication.button"
        >
          + Add Publication
        </Button>
      </div>

      {/* Filters */}
      <Card className="card-elevated">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Filters</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            <div className="relative xl:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by faculty name…"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="pl-9"
                data-ocid="view.search_input"
              />
            </div>
            <Select
              value={filterDesignation}
              onValueChange={setFilterDesignation}
            >
              <SelectTrigger data-ocid="view.designation.select">
                <SelectValue placeholder="All Designations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Designations</SelectItem>
                {Object.values(Designation).map((d) => (
                  <SelectItem key={d} value={d}>
                    {DESIGNATION_LABELS[d]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger data-ocid="view.pub_type.select">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Types</SelectItem>
                {Object.values(PublicationType).map((t) => (
                  <SelectItem key={t} value={t}>
                    {PUBLICATION_TYPE_LABELS[t]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterYear} onValueChange={setFilterYear}>
              <SelectTrigger data-ocid="view.year.select">
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Years</SelectItem>
                {YEARS.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterMonth} onValueChange={setFilterMonth}>
              <SelectTrigger data-ocid="view.month.select">
                <SelectValue placeholder="All Months" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All Months</SelectItem>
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
          <div className="flex items-center gap-2 mt-3">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <Select
              value={sortOrder}
              onValueChange={(v) => setSortOrder(v as SortOrder)}
            >
              <SelectTrigger className="w-[200px]" data-ocid="view.sort.select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.values(SortOrder).map((s) => (
                  <SelectItem key={s} value={s}>
                    {SORT_ORDER_LABELS[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(searchName ||
              filterDesignation !== ALL ||
              filterType !== ALL ||
              filterYear !== ALL ||
              filterMonth !== ALL) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchName("");
                  setFilterDesignation(ALL);
                  setFilterType(ALL);
                  setFilterYear(ALL);
                  setFilterMonth(ALL);
                }}
                data-ocid="view.clear_filters.button"
              >
                Clear filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {isLoading ? (
        <PageLoader />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No publications found"
          description="Try adjusting your filters or add a new publication."
          actionLabel="Add Publication"
          onAction={() => navigate({ to: "/add" })}
        />
      ) : isMobile ? (
        /* Card view for mobile */
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item, idx) => (
            <PublicationCard
              key={item.publication.id.toString()}
              item={item}
              idx={idx}
              isAdmin={isAdmin}
              onEdit={(pub) => {
                window.history.pushState({ editPublication: pub }, "");
                navigate({ to: "/add" });
              }}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      ) : (
        /* Table view for desktop */
        <div
          className="rounded-xl border border-border overflow-hidden shadow-sm"
          data-ocid="view.table"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  {[
                    "Faculty",
                    "Designation",
                    "Joining Date",
                    "Type",
                    "Title",
                    "Publication",
                    "ISSN/ISBN",
                    "Date",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 font-semibold text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {filtered.map((item, idx) => (
                  <tr
                    key={item.publication.id.toString()}
                    className="hover:bg-muted/30 transition-colors"
                    data-ocid={`view.row.${idx + 1}`}
                  >
                    <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                      {item.faculty.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      <Badge variant="outline" className="text-xs">
                        {DESIGNATION_LABELS[item.faculty.designation]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {item.faculty.joiningDate}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <PublicationTypeIcon
                        type={item.publication.publicationType}
                        showLabel
                      />
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <p className="truncate text-foreground font-medium">
                        {item.publication.title}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-[160px]">
                      <p className="truncate">
                        {item.publication.publicationName}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground font-mono text-xs whitespace-nowrap">
                      {item.publication.issnIsbn}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {MONTH_NAMES[Number(item.publication.month) - 1].slice(
                        0,
                        3,
                      )}{" "}
                      {item.publication.year.toString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          data-ocid={`view.view_button.${idx + 1}`}
                          aria-label="View"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        {isAdmin && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => {
                              window.history.pushState(
                                { editPublication: item },
                                "",
                              );
                              navigate({ to: "/add" });
                            }}
                            data-ocid={`view.edit_button.${idx + 1}`}
                            aria-label="Edit"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        {isAdmin && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:bg-destructive/10"
                            onClick={() => setDeleteTarget(item)}
                            data-ocid={`view.delete_button.${idx + 1}`}
                            aria-label="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Publication"
        description={`Are you sure you want to delete "${deleteTarget?.publication.title}"? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting…" : "Delete"}
        onConfirm={handleDelete}
        variant="destructive"
      />
    </div>
  );
}
