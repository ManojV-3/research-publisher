import { cn } from "@/lib/utils";
import { Book, BookOpen, FileText, Presentation } from "lucide-react";
import { PublicationType } from "../types";

interface PublicationTypeIconProps {
  type: PublicationType;
  className?: string;
  showLabel?: boolean;
}

const CONFIG = {
  [PublicationType.Journal]: {
    icon: FileText,
    label: "Journal",
    colorClass: "text-primary bg-primary/10",
  },
  [PublicationType.Conference]: {
    icon: Presentation,
    label: "Conference",
    colorClass: "text-secondary bg-secondary/10",
  },
  [PublicationType.BookChapter]: {
    icon: BookOpen,
    label: "Book Chapter",
    colorClass: "text-accent bg-accent/10",
  },
  [PublicationType.Book]: {
    icon: Book,
    label: "Book",
    colorClass: "text-chart-3 bg-chart-3/10",
  },
} as const;

export function PublicationTypeIcon({
  type,
  className,
  showLabel = false,
}: PublicationTypeIconProps) {
  const config = CONFIG[type] ?? CONFIG[PublicationType.Journal];
  const Icon = config.icon;

  if (showLabel) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
          config.colorClass,
          className,
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        {config.label}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-lg p-2",
        config.colorClass,
        className,
      )}
      aria-label={config.label}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}

export function publicationTypeLabel(type: PublicationType): string {
  return CONFIG[type]?.label ?? type;
}
