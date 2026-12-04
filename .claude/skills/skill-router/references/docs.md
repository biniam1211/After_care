# Documents, slides, spreadsheets and diagrams

23 skills. **auto** = Claude can invoke it directly with the Skill tool. **manual** = read `../../<name>/SKILL.md` (relative to this file) and follow it, or tell the user to type `/<name>`.

| Skill | Mode | What it does |
|---|---|---|
| `archify` | manual | Create polished, validated architecture, workflow, sequence, data-flow, and lifecycle/state diagrams as explorable standalone HTML with inline SVG, dark/light themes, optional… |
| `brand-guidelines` | manual | Applies Anthropic's official brand colors and typography to any sort of artifact that may benefit from having Anthropic's look-and-feel. Use it when brand colors or style… |
| `canvas-design` | manual | Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece of art, design, or other… |
| `code-tour` | manual | Create CodeTour `.tour` files — persona-targeted, step-by-step walkthroughs with real file and line anchors. Use for onboarding tours, architecture walkthroughs, PR tours, RCA… |
| `diagram-design` | auto | Create clean branded diagrams as HTML/SVG: architecture, flowcharts, sequence, state machines, ER, timelines, org charts. Use whenever a picture would explain a system or… |
| `doc-coauthoring` | auto | Co-write documents step by step with the user: proposals, specs, guides, decision docs, and long-form docs that need structure and several rounds of revision. |
| `docx` | auto | Create, read, edit, or convert Word documents (.docx/.dotx): reports, letters, memos, templates, tracked changes, find-and-replace. Use whenever a Word file is requested or… |
| `esign-field-placement` | manual | Deterministic method for placing signature, date, and text fields in a web e-signature composer through a browser automation session, using a fixed signature page, numeric… |
| `excalidraw-diagram` | auto | Create Excalidraw diagram JSON files that make visual arguments. Use when the user wants to visualize workflows, architectures, or concepts. |
| `fireworks-tech-graph` | manual | Create precise SVG technical diagrams, export PNG or offline HTML, and animate supported semantic SVGs to GIF. Use for architecture, UML, agent, cloud or workflow diagrams; not… |
| `frontend-slides` | manual | Create stunning, animation-rich HTML presentations from scratch or by converting PowerPoint files. Use when the user wants to build a presentation, convert a PPT/PPTX to web,… |
| `guizang-ppt-skill` | manual | 生成横向翻页网页 PPT（单 HTML 文件），含 WebGL 背景、演讲者视图、观众屏同步、讲稿备注、章节幕封、数据大字报、图片网格等模板。提供两种风格：① "电子杂志 × 电子墨水"（衬线 + 流体背景 + 暖色） ② "瑞士国际主义"（无衬线 + 网格点阵 + IKB/柠檬黄/柠檬绿/安全橙高亮）。当用户需要制作分享 / 演讲 /… |
| `internal-comms` | manual | A set of resources to help me write all kinds of internal communications, using the formats that my company likes to use. Claude should use this skill whenever asked to write… |
| `nutrient-document-processing` | manual | Process, convert, OCR, extract, redact, sign, and fill documents using the Nutrient DWS API. Works with PDFs, DOCX, XLSX, PPTX, HTML, and images. Use when converting, OCRing,… |
| `pdf` | auto | Read, extract, create, merge, split, fill, OCR, watermark, or protect PDF files. Use whenever a .pdf is involved as input or output. |
| `plan-canvas` | manual | Open plans and HTML artifacts in a local browser canvas where the human annotates elements, chats, and approves or requests changes without leaving the page. Use when… |
| `playground` | manual | Creates interactive HTML playgrounds — self-contained single-file explorers that let users configure something visually through controls, see a live preview, and copy out a… |
| `pptx` | auto | Create, read, or edit PowerPoint decks (.pptx/.potx): pitch decks, presentations, slides, speaker notes, templates. Use whenever slides or a deck are requested. |
| `project-artifact` | manual | Generate and publish a project status artifact — an opinionated, tabbed status page for a project too big for one update (overview & success criteria, the workstream sequence,… |
| `theme-factory` | manual | Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that you can… |
| `visa-doc-translate` | manual | Translate visa document images (bank deposit, employment, income, and retirement certificates; HEIC, PNG, or JPG) into English via OCR and produce a bilingual PDF pairing the… |
| `web-artifacts-builder` | manual | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS, shadcn/ui). Use for complex… |
| `xlsx` | auto | Create, read, edit, or fix spreadsheets (.xlsx, .xlsm, .csv, .tsv): formulas, formatting, charts, cleaning messy data, converting tabular files. Use whenever a spreadsheet is… |
