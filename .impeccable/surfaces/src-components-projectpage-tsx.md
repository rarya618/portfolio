---
version: 1
slug: "src-components-projectpage-tsx"
primary_target: "src/components/ProjectPage.tsx"
related_targets: []
---

# Case study page (/project/:slug)

Mode: Experience. Audience: engineers, eng leads and prospective clients reading how a project was built. The work leads; the story backs it.
Constraints: keep the site's world (JetBrains Mono 300/400, lowercase, navy #0D1520 on #E0DDD7, type scale tokens); copy stays as written; prose links internal only. Four case studies today: TrackSense and Checkpad have screens, DevFest Sydney and Tailr are text only.
User's pain points: walls of text, images tacked on beside the text, flat header, weak ending.

## Direction contract

THESIS: a case study is the project's build log. What shipped is entry 00, each step is a numbered entry, decisions close the log. Refuses the side-column image layout and the name-over-paragraph header.
OWN-WORLD: the site's navy and bone mono, no rules or cards. Structure comes from [nn] entry markers, a quiet key: value fact list, and screens shown large in the main column at the step they belong to.
STORY: the visitor sees the shipped screens on the first screen, scans the index to see the arc, reads each entry's opening sentence at lead size to get the turn, and ends on the decisions and a large link to the next case study.
FIRST VIEWPORT: sticky entry index in a narrow left rail; name at display size top of the main column with a one-line pitch under it; key: value facts (role, stack, links) top right; [00] what shipped label, then the shipped screens large, cropped by the fold.
FORM: build log, position 4 of 7 on the grounded list. seed:17cdde0f54a3dd88. Signature interaction: the rail marks the entry being read and jumps to any entry.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
