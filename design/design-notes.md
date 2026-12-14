# BriefReady redesign notes

Read this file before every design task. The Stitch exports in this folder are a VISUAL REFERENCE, not code to paste in.

Reference files (all share one Tailwind config script at the top, which holds every design token):
- home.html
- how_it_works.html
- about.html
- analyse_empty_state.html
- analyse_results_state.html

## Hard rules
1. Change only styling, layout and static page text. Never change app/api/*, lib/*, props, state, event handlers, fetch calls or the text of real error messages.
2. Do not add packages. Use lucide-react for icons if it is already installed; otherwise inline SVG.
3. Do NOT copy from the exports: the Tailwind CDN script, the Google Fonts links, the Material Symbols font, data-* attributes, the inline filter script, or any sample data (the bakery example, "139 / 5,000", fake questions). Real data comes from the existing components.
4. Do not invent statistics, testimonials, logos or user counts.
5. Keep visible focus rings, the skip link, and aria labels.

## Design tokens (from the config script)
- Light: background #F8FAFC, surface #FFFFFF, text #334155, strong #0F172A, muted #475569, outline #E2E8F0, outline-strong #CBD5E1, primary #0F766E, primary-hover #115E59, primary-container / surface-elevated #F0FDFA.
- Dark: bg #0B1220, surface #131C31, text #CBD5E1, heading #FFFFFF, outline #1E293B, accent #14B8A6, accent-hover #2DD4BF, text on accent #0B1220.
- Status on light: confirmed #15803D on #DCFCE7, unclear #B45309 on #FEF3C7, missing #1D4ED8 on #DBEAFE. On dark: #4ADE80 on #0A2E1F, #FBBF24 on #2D1F08, #60A5FA on #0F2347. Error #B91C1C.
- Fonts: "Wix Madefor Display" 600/700 for display, headline and logo; "Lato" 400/700 for body, title and label. Load both with next/font/google.
- Type scale: display-lg 48/56 (mobile 32/40), headline-lg 36/44 (mobile 28/36), headline-md 24/32, title-lg 20/28, title-md 16/24 bold, body-lg 18/28, body-md 16/26, label-lg 16/22 bold, label-sm 13/18.
- Radius: sm 6, default 10, md 12, lg 16, xl 20, 2xl 16. Container max 1152px. Page margin 24px. Card padding 24px. Section padding 64px. Gutters 4/8/16/24/32.
- Custom CSS to port into globals.css: .hero-glow-dark (radial-gradient(ellipse 80% 60% at 50% 0%, rgba(20,184,166,.18), rgba(99,102,241,.12) 45%, transparent 78%)), .card-shadow (0 8px 24px -6px rgba(15,23,42,.06), 0 2px 6px -1px rgba(15,23,42,.04)), .dark-card-shadow (0 12px 32px -10px rgba(2,6,23,.65)).
- Transitions: 120ms ease-out for state changes; hover lift on cards is -translate-y-0.5.
- The design is NOT a dark-mode toggle. Ignore darkMode: 'class'. Dark zones (navbar, hero, banner, CTA, footer) use explicit dark colours.

## Tailwind version
Check package.json.
- v4: put tokens in globals.css under @theme (--color-*, --font-*, --text-* with --text-*--line-height, --spacing-*, --radius-*). If a utility such as max-w-container-max or py-section does not resolve, define --container-container-max or use arbitrary values (max-w-[1152px], py-16).
- v3: extend tailwind.config.
If the project uses shadcn/ui (a components/ui folder), its CSS variables (--background, --primary, --border and so on) collide with the Stitch names background / primary / outline. Set the shadcn variables to the new palette; do not create duplicate tokens with the same names.

## Navigation and routes
- Home = /, Analyse = /analyze (spelled "analyze" in the code, "Analyse" on screen), How it works = /how-it-works, About = /about.
- Replace every href="#..." with next/link. Primary buttons "Try the analyser" go to /analyze. "See the full workflow" and "See how BriefReady enforces it" go to /how-it-works.
- Active link: use usePathname, not a hard-coded aria-current.
- The Stitch navbar has no mobile layout. Add a menu button below the md breakpoint (or wrap the links). Keep any currently hidden links hidden.
- Footer text on every page: "AI results are drafts for human review."

## Icon map (Material name -> lucide-react idea; if an import fails, use the closest available)
check_circle = CircleCheck, help = CircleHelp, manage_search = ScanSearch or SearchCheck, auto_awesome = Sparkles, verified_user = ShieldCheck, content_paste = ClipboardPaste, category = Shapes, format_quote = Quote, description = FileText, visibility = Eye, fact_check = ClipboardCheck, flag = Flag, rule = ListChecks, edit_note = SquarePen, warning_amber = TriangleAlert, info = Info, content_copy = Copy, error_outline = CircleAlert, chat_bubble_outline = MessageSquare, arrow_forward = ArrowRight.
The Missing badge icon is the dashed circle (inline SVG in the exports): circle r=6, stroke-dasharray 2.5 2.5. Keep it.
Status badges always show icon + text.

## Analyse page specifics
- Layout: header row, then a 12-column grid; left 5 columns sticky (lg:sticky lg:top-24) with the Client request card; right 7 columns with results.
- analyse_empty_state.html contains two DEMO cards: "Loading skeleton state" and "Analysis failed". Render the skeleton only while the request is loading, and the error banner only when the existing error state is set, using the existing real message and the existing retry handler.
- analyse_results_state.html: summary chips with counts, filter tabs (All / Confirmed / Unclear / Missing), requirement cards, then Questions for the client, Draft brief and Deliverables checklist, each with a Copy button. Keep the existing filter logic, quote highlighting, copy handlers and editable fields; only restyle.
- The highlighted card (amber border, white background) and the <mark> style (bg #FEF3C7, text #B45309, bold, small padding, rounded) show the "hover or focus a result to highlight its quote" state. Apply them through the existing highlight mechanism.
- The results export swaps the textarea for a plain div to show the highlight. Do not remove the real textarea or its behaviour if the existing code highlights another way.
- Draft brief textarea: give it a taller min-height (about 12rem) so the last lines are not cut off.

## Other pages
- Home: hero preview card is labelled "Sample classification". Keep that label, because it marks the examples as illustrative.
- How it works: keep the amber "Known limitation" callout and the vague-term table (make the table scroll sideways on small screens).
- About: no email addresses. The AI disclosure card text must later list the AI tools actually used (this is a promise in the project proposal).

## Done checklist
- Looks right at 1440px and at 375px width, with no horizontal page scroll.
- One real analysis still works (cards, quotes verified, copy buttons, filters).
- `pnpm build` passes.
- Text contrast stays at WCAG AA (the amber and green badge pairs are already near the limit, so do not lighten them).
