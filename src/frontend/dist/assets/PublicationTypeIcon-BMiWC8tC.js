import { c as createLucideIcon, P as PublicationType, j as jsxRuntimeExports, e as cn } from "./index-BkMKK8f-.js";
import { B as BookOpen } from "./usePublications-DYp8mBe6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
      key: "k3hazp"
    }
  ]
];
const Book = createLucideIcon("book", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M2 3h20", key: "91anmk" }],
  ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3", key: "2k9sn8" }],
  ["path", { d: "m7 21 5-5 5 5", key: "bip4we" }]
];
const Presentation = createLucideIcon("presentation", __iconNode);
const CONFIG = {
  [PublicationType.Journal]: {
    icon: FileText,
    label: "Journal",
    colorClass: "text-primary bg-primary/10"
  },
  [PublicationType.Conference]: {
    icon: Presentation,
    label: "Conference",
    colorClass: "text-secondary bg-secondary/10"
  },
  [PublicationType.BookChapter]: {
    icon: BookOpen,
    label: "Book Chapter",
    colorClass: "text-accent bg-accent/10"
  },
  [PublicationType.Book]: {
    icon: Book,
    label: "Book",
    colorClass: "text-chart-3 bg-chart-3/10"
  }
};
function PublicationTypeIcon({
  type,
  className,
  showLabel = false
}) {
  const config = CONFIG[type] ?? CONFIG[PublicationType.Journal];
  const Icon = config.icon;
  if (showLabel) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
          config.colorClass,
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
          config.label
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center justify-center rounded-lg p-2",
        config.colorClass,
        className
      ),
      "aria-label": config.label,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
    }
  );
}
export {
  PublicationTypeIcon as P
};
