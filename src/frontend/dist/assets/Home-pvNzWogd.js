import { c as createLucideIcon, u as useNavigate, S as SortOrder, j as jsxRuntimeExports, C as CirclePlus, B as Button, a as Search, b as BookMarked, L as LoadingSpinner } from "./index-BkMKK8f-.js";
import { C as Card, a as CardContent } from "./card-DxqgUUG6.js";
import { P as PublicationTypeIcon } from "./PublicationTypeIcon-BMiWC8tC.js";
import { u as usePublications, B as BookOpen, M as MONTH_NAMES } from "./usePublications-DYp8mBe6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function StatCard({
  icon: Icon,
  label,
  value,
  colorClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex items-center gap-4 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `flex h-11 w-11 items-center justify-center rounded-xl ${colorClass}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label })
    ] })
  ] }) });
}
function Home() {
  const navigate = useNavigate();
  const { data: publications, isLoading } = usePublications(
    {},
    SortOrder.YearDesc
  );
  const recentPublications = (publications == null ? void 0 : publications.slice(0, 6)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in",
      "data-ocid": "home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold font-display text-foreground", children: "Dashboard Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1", children: [
            "Current date:",
            " ",
            (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "bg-primary text-primary-foreground border-0 shadow-lg hover:shadow-xl transition-smooth cursor-pointer group",
              onClick: () => navigate({ to: "/add" }),
              "data-ocid": "home.add_publication.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 group-hover:bg-primary-foreground/30 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-6 w-6 text-primary-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display", children: "Add New Publication" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-sm mt-1", children: "Add faculty and publication details to the database." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "secondary",
                      size: "sm",
                      className: "mt-4 gap-1.5 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30",
                      "data-ocid": "home.add_publication.primary_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                        "Start Entry"
                      ]
                    }
                  )
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "card-elevated cursor-pointer group",
              onClick: () => navigate({ to: "/view" }),
              "data-ocid": "home.view_publications.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-6 w-6 text-secondary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-between items-start", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "View Publications" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Browse, search, and filter all publication records." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "default",
                        size: "sm",
                        className: "mt-4 gap-1.5",
                        "data-ocid": "home.view_publications.primary_button",
                        children: "Browse All"
                      }
                    )
                  ] }),
                  !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold font-display text-primary", children: (publications == null ? void 0 : publications.length) ?? 0 })
                ] })
              ] }) })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground mb-4", children: "Publication Pipeline" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: BookOpen,
                label: "Journals",
                colorClass: "bg-primary/10 text-primary",
                value: (publications == null ? void 0 : publications.filter(
                  (p) => p.publication.publicationType === "Journal"
                ).length) ?? 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: Users,
                label: "Conferences",
                colorClass: "bg-secondary/10 text-secondary",
                value: (publications == null ? void 0 : publications.filter(
                  (p) => p.publication.publicationType === "Conference"
                ).length) ?? 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: BookMarked,
                label: "Books & Chapters",
                colorClass: "bg-accent/10 text-accent",
                value: (publications == null ? void 0 : publications.filter(
                  (p) => ["Book", "BookChapter"].includes(p.publication.publicationType)
                ).length) ?? 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: TrendingUp,
                label: "Total",
                colorClass: "bg-muted text-muted-foreground",
                value: (publications == null ? void 0 : publications.length) ?? 0
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.recent.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "Recent Submissions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => navigate({ to: "/view" }),
                "data-ocid": "home.view_all.link",
                children: "View All →"
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Loading publications…" }) : recentPublications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookMarked, { className: "h-12 w-12 text-muted-foreground mx-auto mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No publications yet. Add your first one!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "mt-4",
                onClick: () => navigate({ to: "/add" }),
                "data-ocid": "home.empty.add_button",
                children: "Add Publication"
              }
            )
          ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: recentPublications.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "card-elevated group",
              "data-ocid": `home.recent.item.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PublicationTypeIcon,
                    {
                      type: item.publication.publicationType,
                      className: "shrink-0 mt-0.5"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate text-sm leading-snug", children: item.publication.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        PublicationTypeIcon,
                        {
                          type: item.publication.publicationType,
                          showLabel: true,
                          className: "shrink-0"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                      "Author: ",
                      item.faculty.name
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.publication.publicationName })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4 pt-3 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    MONTH_NAMES[Number(item.publication.month) - 1],
                    " ",
                    item.publication.year.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "h-7 text-xs",
                      onClick: () => navigate({ to: "/view" }),
                      "data-ocid": `home.recent.view_button.${idx + 1}`,
                      children: "View Details"
                    }
                  )
                ] })
              ] })
            },
            item.publication.id.toString()
          )) })
        ] })
      ]
    }
  );
}
export {
  Home as default
};
