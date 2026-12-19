---
'@dskripchenko/flow': patch
---

Editor: the "Add a transition to…" select in the properties panel names its combobox for screen readers with every supported `@dskripchenko/ui`. Before ui 1.31.2 the `aria-label` stayed on the select's wrapper, so the combobox had no accessible name. The standalone build now bundles ui 1.67.3, which makes `standalone.js` and `standalone.css` larger.
