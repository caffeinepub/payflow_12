import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-D2k6_Fq_.js";
import { B as Badge } from "./types-CtUzKDXX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode);
const STATUS_CONFIG = {
  Completed: {
    label: "Completed",
    variant: "outline",
    className: "text-[oklch(0.45_0.14_250)] border-[oklch(0.75_0.10_250/0.5)] bg-[oklch(0.96_0.04_250/0.6)]"
  },
  Pending: {
    label: "Pending",
    variant: "outline",
    className: "text-[oklch(0.50_0.14_75)] border-[oklch(0.75_0.10_75/0.5)] bg-[oklch(0.97_0.04_75/0.6)]"
  },
  Processing: { label: "Processing", variant: "default", className: "" },
  Failed: {
    label: "Failed",
    variant: "outline",
    className: "text-[oklch(0.48_0.20_25)] border-[oklch(0.70_0.15_25/0.5)] bg-[oklch(0.97_0.04_25/0.6)]"
  }
};
function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status.__kind__] ?? {
    label: status.__kind__,
    variant: "secondary",
    className: ""
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: config.variant, className: config.className, children: config.label });
}
export {
  ArrowUpRight as A,
  StatusBadge as S
};
