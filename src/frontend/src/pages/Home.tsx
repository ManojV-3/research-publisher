import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  BookMarked,
  BookOpen,
  PlusCircle,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { PublicationTypeIcon } from "../components/PublicationTypeIcon";
import { usePublications } from "../hooks/usePublications";
import { MONTH_NAMES } from "../types";
import { SortOrder } from "../types";

function StatCard({
  icon: Icon,
  label,
  value,
  colorClass,
}: {
  icon: typeof BookOpen;
  label: string;
  value: string | number;
  colorClass: string;
}) {
  return (
    <Card className="card-elevated">
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-2xl font-bold font-display text-foreground">
            {value}
          </p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { data: publications, isLoading } = usePublications(
    {},
    SortOrder.YearDesc,
  );

  const recentPublications = publications?.slice(0, 6) ?? [];

  return (
    <div
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in"
      data-ocid="home.page"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-display text-foreground">
          Dashboard Overview
        </h1>
        <p className="text-muted-foreground mt-1">
          Current date:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          className="bg-primary text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-smooth cursor-pointer group"
          onClick={() => navigate({ to: "/add" })}
          data-ocid="home.add_publication.card"
        >
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 group-hover:bg-primary-foreground/30 transition-smooth">
                <PlusCircle className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold font-display">
                  Add New Publication
                </h2>
                <p className="text-primary-foreground/80 text-sm mt-1">
                  Add faculty and publication details to the database.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-4 gap-1.5 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30"
                  data-ocid="home.add_publication.primary_button"
                >
                  <PlusCircle className="h-4 w-4" />
                  Start Entry
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="card-elevated cursor-pointer group"
          onClick={() => navigate({ to: "/view" })}
          data-ocid="home.view_publications.card"
        >
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-smooth">
                <Search className="h-6 w-6 text-secondary" />
              </div>
              <div className="flex-1 flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold font-display text-foreground">
                    View Publications
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    Browse, search, and filter all publication records.
                  </p>
                  <Button
                    variant="default"
                    size="sm"
                    className="mt-4 gap-1.5"
                    data-ocid="home.view_publications.primary_button"
                  >
                    Browse All
                  </Button>
                </div>
                {!isLoading && (
                  <span className="text-3xl font-bold font-display text-primary">
                    {publications?.length ?? 0}
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xl font-bold font-display text-foreground mb-4">
          Publication Pipeline
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={BookOpen}
            label="Journals"
            colorClass="bg-primary/10 text-primary"
            value={
              publications?.filter(
                (p) => p.publication.publicationType === "Journal",
              ).length ?? 0
            }
          />
          <StatCard
            icon={Users}
            label="Conferences"
            colorClass="bg-secondary/10 text-secondary"
            value={
              publications?.filter(
                (p) => p.publication.publicationType === "Conference",
              ).length ?? 0
            }
          />
          <StatCard
            icon={BookMarked}
            label="Books & Chapters"
            colorClass="bg-accent/10 text-accent"
            value={
              publications?.filter((p) =>
                ["Book", "BookChapter"].includes(p.publication.publicationType),
              ).length ?? 0
            }
          />
          <StatCard
            icon={TrendingUp}
            label="Total"
            colorClass="bg-muted text-muted-foreground"
            value={publications?.length ?? 0}
          />
        </div>
      </div>

      {/* Recent Submissions */}
      <div data-ocid="home.recent.section">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold font-display text-foreground">
            Recent Submissions
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: "/view" })}
            data-ocid="home.view_all.link"
          >
            View All →
          </Button>
        </div>

        {isLoading ? (
          <LoadingSpinner label="Loading publications…" />
        ) : recentPublications.length === 0 ? (
          <Card className="card-elevated">
            <CardContent className="py-12 text-center">
              <BookMarked className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No publications yet. Add your first one!
              </p>
              <Button
                className="mt-4"
                onClick={() => navigate({ to: "/add" })}
                data-ocid="home.empty.add_button"
              >
                Add Publication
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentPublications.map((item, idx) => (
              <Card
                key={item.publication.id.toString()}
                className="card-elevated group"
                data-ocid={`home.recent.item.${idx + 1}`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <PublicationTypeIcon
                      type={item.publication.publicationType}
                      className="shrink-0 mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-foreground truncate text-sm leading-snug">
                          {item.publication.title}
                        </h3>
                        <PublicationTypeIcon
                          type={item.publication.publicationType}
                          showLabel
                          className="shrink-0"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Author: {item.faculty.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.publication.publicationName}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {MONTH_NAMES[Number(item.publication.month) - 1]}{" "}
                      {item.publication.year.toString()}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => navigate({ to: "/view" })}
                      data-ocid={`home.recent.view_button.${idx + 1}`}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
