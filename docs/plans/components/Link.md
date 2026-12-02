---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/cSSYBsYPbhyiag8xCWrgr3/Airbnb-UI-Kit--Community-?node-id=238-2188
scope_nodes: ['238:2223', '238:2225', '238:2227', '238:2253']
facts_complete: false
open_questions: 1
---

# Button: Back to stays link

## 1. Request and evidence

Implement the enabled Secondary Small / Icon Off appearance used by confirmation instance `308:2530`. Evidence: signed-in Figma inspector, kit palette and rendered comparison. Disabled and Loading were inspected but are excluded from this link scope.

## 2. Role and interpretation

The full control is one anchor to `/`, with normal Tab, Enter and browser link behavior. No simulated button role, disabled state, loading state or click-only routing.

## 3. Existing component and scope

Extend the existing `Link` with an opt-in Airbnb button-like variant. It retains the existing native anchor/ref contract and requires a real `href`; ordinary Link defaults stay unchanged. Modify only Link implementation, styles, stories, and required token inputs after approval.

## 4. Nested parts

No visible icon. The enabled link renders one label; the focus wrapper is reproduced with CSS on the same link. Verify the focus wrapper's direct layer identity before final implementation clearance; no kit import is inferred from appearance.

## 5. States and dimensions

| Node | State | Expected rendering |
|---|---|---|
| `238:2223` | Default | Content-driven width, 48 px height, horizontal padding 24 px, vertical padding 16 px, radius 8 px. |
| `238:2225` | Hover | Same fill and dimensions; no added transform. |
| `238:2227` | Pressed | Rendered interior matched Hover exactly; no added transform. |
| `238:2253` | Focus | Use `:focus-visible`. Source screenshot shows light inner ring and dark outer ring surrounding the whole control, with no layout shift. The Figma inspector confirms the Focus variant is 99 x 56 px while the base button is 91 x 48 px, with 4 px padding on all sides and 12 px wrapper radius. This is the focus wrapper geometry; retain normal flow size and create the ring outward without layout shift. |

## 6. Tokens

| Role | Source value | Proposed semantic role |
|---|---|---|
| Surface | Shade 02 `#222222` | `button-return-surface` |
| Label | Shade 01 `#FFFFFF` | `button-return-label` |
| Outer focus ring | Shade 02 `#222222` | `button-return-focus-outer` |
| Inner focus ring | Neutral 04 `#D3D3D3` | `button-return-focus-inner` |

Reuse `--radius-md`, `--radius-lg`, `--border-width-thick` and multiples of `--spacing` where exact. Generate the new roles from source primitives and semantic mappings; do not edit generated CSS or change existing roles. The selected assignment label was verified as Inter Semi Bold at 13 px. Use scoped typography tokens, not a global font change. User-approved font: Inter Semi Bold 13 px, confirmed on the assignment instance. Inter is SIL Open Font License 1.1; official web distribution and license documentation: https://github.com/rsms/inter and https://github.com/rsms/inter/blob/master/LICENSE.txt. Bundle the verified official WOFF2 and preserve its license notice before implementation. Resolve actual line height from the Figma label.

## 7. Assets

No visible icon or image in scope. Use a licensed Inter asset with verified provenance.

## 8. Public API

The Airbnb variant renders an anchor with required `href` and a visible label. Return-page integration is separate from this component plan and follows Storybook sign-off.

## 9. Q&A

Q-01: Review the proposed link-only scope and opt-in API. Source checks remain open for the direct focus-layer identity and resolved typography; approval of scope is not permission to guess those details.

## 10. Verification

Compare all four source states in Storybook, including actual pointer hover/press and keyboard focus. Verify Enter navigates, focus does not change layout, and the original Button matrix and Text story still work. Keep checks separate from student sign-off.
