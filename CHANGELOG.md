# Changelog

## 5.0 — 2026-12-18

- Apply the team's final visual style (theme-yc.css, loaded last; no behaviour changes).
- Warm macOS neutrals, SF type, 26px medium headings, black primary buttons, one blue accent (#3f74e6).
- Wide labelled sidebar with active state; title shown as a pill in the window bar.
- Blue gradient wallpaper on lock screen and desktop; frosted agent toolbar, cards and toast.
- My Map nodes become white circles with blue hover/selection; root node in soft blue.
- Dashboard stat tiles, rounded review table, and composer restyled to match.
- Onboarding "Choose applications" becomes a single access list: app icon, short type, and an Always / On demand / Off control per app. Visual Studio Code shows "Files and folders to skip" chips (.env and credential files, .gitignore, scratch/ folders). Access levels and skip rules are saved locally; On demand still counts as selected.
- Capture permissions use the same chip style.
- Agent navigation bar matches the final prototype: brain (Dashboard), chat (conversation), mic (voice note), divider, red record button. The record button starts, pauses and resumes capture and turns into a pulsing square while recording. Clicking the companion now shows or hides the bar (replaces the separate Hide button). Settings stay available from the workspace sidebar.
- Agent bar spacing unified (four equal 44px slots, 8px gaps; divider adds no extra space) and icons optically matched.
- Visual Studio Code window rebuilt in the Dark Modern look: title bar with command center, activity bar, Explorer tree, tabs and breadcrumbs, syntax-highlighted editor with live line numbers and cursor position, Terminal panel with PASS/FAIL badges, and status bar. The task now appears as a VS Code notification with Apply suggested fix and Run tests; Run tests is also in the editor toolbar. Tab inserts two spaces.
- Post-capture follow-up is now a compact agent question card: "Question 1 of 2", a small diff chip showing the change the agent saw (add.js:2 a - b → a + b), one short question, the answer box, Voice with a live waveform, and Next/Done. Removed the extra heading, progress bar, helper text, labels and "Not recording" line; the ticket progress strip hides while the agent is asking. Questions shortened to "Why did this need to change?" and "How did you know the fix worked?". "Reviewing your session…" shows as a small spinner card first.
- Agent area scaled down: smaller type and controls in the question card, 38px agent bar buttons with 19px icons, smaller record dot (13px). All floating cards beside the agent (question, ticket progress, daily note, status) now share one 16px radius, surface, border and shadow.
- Real COBOL ticket in VS Code: PAY-156, PAYB210 abends with S0C7 when IN-PAY-AMT is blank. The editor shows PAYB210.cbl in a payments-batch project with COBOL highlighting; Run test job feeds three records and reports PASS/FAIL, RC=0000 or the S0C7 abend. The suggested fix adds IF IN-PAY-AMT IS NUMERIC with an error-file branch.
- Live agent question: recording starts when VS Code opens and the agent shows it is following PAYB210.cbl. As soon as the IS NUMERIC check appears, it asks why a blank amount goes to the error file instead of being posted as zero; after the expert answers (by text or simulated voice) it confirms the business rule and saves it to PAY-156. The end-of-capture review then skips that question.
- Ticket wording: progress card shows Ticket PAY-156; ticket details, milestones and the knowledge record describe the COBOL fix.
- Cards above the agent bar use the bar's frosted, translucent surface.
- VS Code notification moved bottom-right above the status bar so it no longer covers code.
- Agent bar now spans the same width as the cards above it; four equal columns with the divider centred between mic and record.
- Done screen simplified to a centered check and "Your workspace is ready" (420px card); the app list was removed.
- Onboarding motion: Set up capture opens with a small animated scene (Terminal, VS Code and Chrome slide in, dashed lines flow into the floating agent, its bar's record dot pulses). Steps slide in from the right going forward and from the left going back; rows rise one after another; the done check draws in; radio and segmented controls ease between states. All motion is off with Reduce Motion.
- Onboarding steps 1, 2 and the done screen now use the step 3 card: 560px wide, left-aligned 19px title, one muted intro line, hairline rows with 32px icon tiles, and a shared footer. Step 1 lists three short promises; step 2 is two rows with a radio on the right; the done screen lists each app with its real logo and access level.
- Choose applications follows the reference order: Terminal, Visual Studio Code, Google Chrome (On demand by default), WhatsApp (new, personal, Off by default), then the mainframe tools. Automatic setup and All always skip personal apps.
- VS Code shows its linked project folder as a small button (payments-batch); it opens the folder path and the Never capture chips. This replaces the Private files link.
- Private files for VS Code are collapsed by default: a "Private files (n)" link in the VS Code row opens the "Never capture these" chips; it hides when VS Code is Off.
- Choose applications: card lowered to 600px max height; the Capture permissions panel is replaced by one line under the title ("The agent only sees the apps you allow here. Skipped files stay private."). Screen recording stays on by default.
- Choose applications is now a compact 560px card sized like the reference, with smaller rows and controls. Every app shows its real logo (VS Code, Terminal, Chrome; IBM for IBM Developer for z/OS and IBM Personal Communications; DBeaver, FileZilla, GitHub Desktop), also on the desktop shortcuts. Logos: simple-icons and gilbarbara/logos (CC0).
- One visual language taken from "Choose what it sees": new blue-violet wallpaper; every tab group (Dashboard Today/All, Library scope and filters, app filters) uses the same segmented pill as Always / On demand / Off; Dashboard notes become hairline-separated rows with quiet status text and a grey inset detail panel; stat tiles, setup feature list and app chips use the grey inset; Library cards and setup windows share the white card, hairline and radius. Removed "Demo permissions · No device access".
- Declutter pass guided by the team's Figma (local capture, confirm ≠ share): removed duplicate map tips, the Dashboard's extra Library link, "Today's next step" heading, demo footnotes and disclaimers, "Open chat" / "My Map" shortcuts that repeat the sidebar, the desktop capture badge (the menu bar already shows it), and code-panel helper lines. Dashboard tiles read Captured / To confirm / Shared. "Upload" / "market" wording became Share / Library throughout. Setup welcome now states the consent promise in one line. Chat opens with "How can I help?" as in the final prototype.
- "View today's list" now expands into Today's captures beside the agent instead of jumping to the Dashboard. Content rewritten for a COBOL / mainframe developer (PAY-156 S0C7 in PAYB210, copybook PAYREC, SDSF, RC codes, checkpoint restart); identifiers shown in monospace. The agent's question asks for a business rule only the expert knows. Confirm comes before Share with team; Delete became a quiet Discard; a line states that no record data is captured.
- Fix: the ticket progress strip and daily reminder were not inserted after the agent bar markup changed.
- Opening an app set to Always starts recording automatically (with a short notice); apps set to On demand open without recording until the record button is pressed.

## 4.0 — 2026-11-01

- Refine setup with balanced feature tiles and return to the desktop after setup.
- Restore compact ticket progress and contextual follow-up questions below the agent.
- Save text or simulated voice answers locally; show an unread review-list reminder without opening the workspace automatically.
- Remove redundant recording buttons from the agent and Dashboard.
- Rename the knowledge market to Knowledge Library and improve map guidance and the agent composer.
- Link Review sources and map details to the three-column source/code/knowledge view.
- Add contextual Back to My Map / Back to Dashboard navigation.

## UX revision — 2026-11-01

- Replace password entry with Enter Demo.
- Make Dashboard the primary destination, with today’s records, recording controls, and Knowledge Market access.
- Rename Knowledge to My Map and Pool to Knowledge Market.
- Add structural map editing, task-detail arrows, and guidance to review accuracy before upload.
- Unify workspace size, rounded frame, colors, and expanded-window behavior.
- Simplify onboarding copy and combine note entry modes with saved-record feedback.
- Keep recording controls visible when the agent navigation is collapsed.
- Publish the complete project and GitHub Pages under danlinhuang0428-collab.

## 2.0 — 2026-10-30

- Restore the minimal macOS knowledge map and case expansion visual style.
- Add linked source, code, and knowledge-context detail with ticket metadata.
- Add full-window Chat, local conversation history, and lightweight map interactions.
- Keep Chat navigation available in Pool.
- Add My team, Collaborating teams, and Company Pool scopes.
- Add simulated recording/file permissions and folder selection.
- Save capture drafts without interrupting work for per-session questions.
- Add daily review and batch sharing, stage summary prompts, Cancel, and unread list indicators.
- Keep compact ticket progress across app closure and reload; show Current status / Complete on completion.

## 1.0

Initial desktop knowledge-capture prototype and GitHub Pages publication.

## Version 5.9
- VS Code is now a minimal window: one COBOL function, large type, current-line bar, no sidebar, tabs or status bar.
- Run test job and Apply suggested fix moved into the title bar; test output slides in only after a run.
- Agent pet and nav bar float inside the window on the right.
- Source is now a full PAYB210 (about 40 lines); the editor opens scrolled to the line the agent is watching.

## Version 5.10
- When the test job passes and the business rule is confirmed, the ticket moves to Complete and a report opens: Summary, Why (the expert's answer), Captured timeline, Add a note, then Confirm / Edit / Open Ticket / Share with Team / Delete.
- The agent now sits bottom-right by default and can be dragged by the pet, the progress card or the pill; its position is kept between screens.

## Version 5.11
- The agent now asks as soon as you change any line of code, not only the suggested fix. The end-of-session questions are gone for VS Code.
- The ticket-complete report is green (check, status, timeline) instead of yellow.
- Dashboard is now Tickets: a Jira-style board (To Do, In Progress, Resolved, Done) with the knowledge status of each ticket and a search box. PAY-156 moves across the board as the demo runs. The old notes list sits below as "Captured notes to review".

## 5.12
- My Map cases now open a case page for the code: **Overview** (ticket, rule, touches, keep/avoid, annotated lines beside read-only code) and **Cross-reference** (draggable canvas linking PAYB210, PAYREC, PAYB300, the error file, the bank rule, the nightly job and the test run).

## 5.13
- Removed the round My Map page. "Cases" is now a ticket list; opening a ticket goes straight to Overview + Cross-reference.

## 5.14
- Removed My Map from the sidebar. The PAY-156 card on Tickets opens the Overview + Cross-reference page; back returns to Tickets.

## 5.15
- Case page: code panel is light and on the left; hovering any line explains it. Added NAMING, STRUCTURE and DATA rows and annotations.

## 5.16
- Cross-reference: cleaner cards and curved links; experts can add notes (attached to a card), connect any two cards with a label, rename or delete connections, and undo. Saved in the browser.

## 5.17
- Chat is now the Agent page: ask why code is the way it is, find things, catch up on business updates (COBOL examples, demo answers).

## 5.19
- Sidebar reorganised: Home (the Tickets board) and Agent, then Calendar, Documents and Knowledge Library, then My Tickets. Added simple Calendar and Documents pages (demo data).

## 5.20
- Removed the "Knowledge Capture" title pill from the window title bar.

## 5.21
- Agent replies now appear word by word with a soft fade instead of all at once.
