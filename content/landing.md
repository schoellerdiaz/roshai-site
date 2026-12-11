# ROSHAI landing page content

Format: each `## name` is one page section, in page order. Inside a section, `key: value` lines are single-line fields. A line that ends a key with a colon and nothing after it (`body:`) means the paragraphs that follow, up to the next key or section, belong to that field. `### name` opens a repeated item (a card). Internal URLs start with `/` and are made base-aware at build time.

## nav
serves_link: Who ROSHAI serves
serves_url: /#serves
case_link: Published case
case_url: /stress-test
about_link: About
about_url: /about/
costanoa_link: Costanoa
costanoa_url: /costanoa/
book_link: Book a call

## hero
meta_left: ROSHAI
meta_right: HUMAN-AUGMENTED INTELLIGENCE
eyebrow: OPEN-SOURCE RISK REVIEWS FOR IMPACT WORK
headline_a: AI is changing how decisions get made and how risk spreads.
headline_b: ROSHAI makes sure humans can still verify those decisions and stay in control.
positioning: Open data is abundant, and AI now assembles it in minutes, for anyone, with any intent. ROSHAI reviews the online record of organizations and leaders doing impact work the way a funder, a journalist or an adversary would. Machines carry the volume. A named analyst verifies every finding.
primary_button: Book a 30-minute call
secondary_link: Read the published case
secondary_url: /stress-test

## problem
eyebrow: THE PROBLEM, IN NUMBERS
heading: More readers, faster tools, less room for error.

### stat
figure: 40%
text: of U.S. nonprofit leaders cited concern for the well-being and safety of their staff or the people they serve.
source: Center for Effective Philanthropy, survey of 585 nonprofit leaders, February 2025
url: https://cep.org/wp-content/uploads/2025/03/CEP_Research_Snapshot_Series_Challenging_Times.pdf

### stat
figure: 31%
text: of the international NGOs in NetHope's member survey consider their cybersecurity budgets adequate.
source: NetHope, 2025 State of Humanitarian and Development Cybersecurity Report
url: https://nethope.org/toolkits/2025-state-of-humanitarian-and-development-cybersecurity-report/

### stat
figure: US$25.6M
text: transferred by one employee after a video call in which every colleague was a deepfake, reportedly built from publicly available video and audio.
source: Arup, Hong Kong, 2024. South China Morning Post
url: https://www.scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe

### stat
figure: AU$440,000
text: fee on a government report that shipped with fabricated citations and an invented court quote. Part of the fee was refunded.
source: Australia, October 2025. The Register
url: https://www.theregister.com/2025/10/06/deloitte_ai_report_australia/

## vision
anchor: vision
eyebrow: VISION AND VALUES
heading: Making AI work verifiable by humans.
body: AI now assembles findings in minutes. Checking them still takes a human. ROSHAI works as the verification layer: it establishes whether a claim can be trusted when the source is adversarial, incomplete or AI-generated, and it builds practical expertise for using AI reliably in intelligence analysis, including source verification, bias checks and red-teaming. Over time, the same discipline is built to serve accountability work: understanding AI misuse by state and non-state actors, tracing illicit procurement networks, monitoring treaty compliance and triaging war-crime allegations.

### value
title: Machine output is a lead.
body: Nothing becomes a finding until a human has checked it against a primary source.

### value
title: Findings are built to be used.
body: They are written and routed so the people who need to act on them can, with provenance attached.

### value
title: Corrections stay on the record.
body: When the automated layer gets something wrong, the correction is published with the result. The founder case shows two.

### value
title: Scrutiny stays proportionate.
body: Review of a person is limited to what the decision requires, and begins only with consent or a documented protective purpose.

## paths
anchor: serves
eyebrow: WHO ROSHAI SERVES
heading: Three readers of the record. One standard of evidence.

### path
anchor: organizations
label: FOR NONPROFITS, IMPACT ORGANIZATIONS AND THEIR FUNDERS
title: Impact work draws scrutiny. Know what it will find.
when: Before a funding round, a campaign or a new partnership. After a hostile post, a look-alike site or a hard question from a trustee.
a_label: IF YOU DO THE WORK
a_title: Organizational Exposure Review
a_body: Websites, domains, social accounts, leadership profiles and press, read the way a funder or an adversary would. You receive ranked fixes: impersonation risks, claims nobody can verify, exposed accounts, and what to explain before anyone asks.
b_label: IF YOU FUND THE WORK
b_title: Grantee and Partner Assessment
b_body: What the record supports about a grantee or partner, graded by source strength, with non-findings stated and context kept with every adverse finding. Or fund an exposure review for a grantee, as protection. A Second Read checks one screening report's flags against their sources.
limits: Organizational scope. No scores or funding verdicts.
onepager_link: One-page summary for funders
onepager_url: /one-pagers/foundations/

### path
anchor: leaders
label: FOR LEADERS IN PUBLIC ROLES, AND THE ADVISERS AROUND THEM
title: Read your record before someone else does.
when: Before a board seat, a funding round, a transaction or a public role. An office, adviser or board can commission the review. It begins only with your written consent and the limits you set.
a_label: DEFENSIVE EXPOSURE REVIEW
a_title: Leader Exposure Review
a_body: Ranked findings, each with its fix: exposed credentials, broker listings, location tags, old links with new owners, and true claims a stranger cannot confirm. Non-findings stated within scope, a briefing call, and referrals for removal and monitoring.
limits: Family, home, health and finances stay out by default. Not an emergency service.
onepager_link: One-page summary
onepager_url: /one-pagers/leaders/

### path
anchor: firms
label: FOR RISK, INVESTIGATIONS AND INTELLIGENCE FIRMS
title: Take the matter. Keep the standard.
when: When the bench is full, or when your team adopts AI-assisted research and needs to know where it fails.
a_label: START HERE
a_title: Gated research capacity
a_body: Defined open-source research, per matter, under your contract and in your format. Your client stays yours: ROSHAI signs your NDA and non-solicitation terms. Fixed fee or hourly, agreed before work starts.
b_label: FOR TEAMS ALREADY USING AI
b_title: Research workflow review
b_body: Where automation runs, where analysts check, what gets logged, and where errors stop before a client sees them. Tested on material you choose.
limits: Declined: litigation evidence, pretext contact, opposition research, and research on individuals without consent.
onepager_link: One-page summary
onepager_url: /one-pagers/firms/

## proof
anchor: case
eyebrow: TESTED FIRST ON ITS OWN FOUNDER, AND PUBLISHED
heading: Ask any provider to show you an error it caught.
body: ROSHAI ran its full method on its founder and published the result: the boundaries, the findings, the fixes, and the two errors its automated layer made. A review that hides its corrections asks you to trust it. One that shows them lets you check.
cta_link: Read the full case
cta_url: /stress-test

### stat
figure: 13
text: boundaries agreed before the first search. None was relaxed.

### stat
figure: 5 of 25
text: email addresses found in 22 breach events. Passwords rotated, highest-consequence first.

### stat
figure: 0
text: adverse media results within the sources searched. Stated as a scoped non-finding.

### stat
figure: 2
kind: human
text: AI errors that would have misstated his record. Both stopped at a human gate.

### error
label: ERROR 01 · PARAPHRASE DRIFT
machine: An automated summary turned analytic work supporting a U.S. combatant command into a job title the founder never held.
gate: An independent cross-check flagged it. Now every sentence that makes a claim is quoted from its source.

### error
label: ERROR 02 · MISSING EVIDENCE
machine: The automated sweep logged three published articles as lost.
gate: The founder held the publisher's written confirmation. Now primary records are requested before any gap is recorded.

## method
anchor: method
eyebrow: HOW THE WORK IS DONE
heading: Machines carry the volume. Humans keep the judgment.
body: Judgment starts before the first search: the decision the review serves, its context, its boundaries, and an AI system tuned to the case. AI then speeds and scales collection and summarization. Every step that decides something belongs to a human.
steps_caption: Five of eight steps are human.

### step
kind: human
label: Design, test and tune the AI system

### step
kind: human
label: Set intent, context and boundaries

### step
kind: machine
label: Collect at volume

### step
kind: machine
label: Summarize and cluster

### step
kind: human
label: Verify every claim against its source

### step
kind: human
label: Request primary records

### step
kind: machine
label: Re-sweep the gaps

### step
kind: human
label: Judge, sign off and advise

### commitment
title: Every claim keeps its source.
body: Findings trace to the record they came from, and confidence is stated plainly.

### commitment
title: Non-findings are reported.
body: What was searched and not found is part of the answer, stated within its scope.

### commitment
title: Context travels with findings.
body: Mitigating context stays attached to every adverse finding.

### commitment
title: Discretion by design.
body: ROSHAI does not name clients, discuss engagements or publish casework. Its own founder is its only published case.

## costanoa
anchor: costanoa
eyebrow: A SCENARIO EXERCISE ON AI INCIDENT RESPONSE
heading: Costanoa: The Fog of Cyber-War
body:
A hospital ward is losing oxygen while the hospital's AI, Aescu, files clean compliance logs. A doctor and a courier can prove the problem only with their own eyes, their hands and a paper chart.

The Cold Audit is a facilitated tabletop for a room: 60 to 75 minutes, 5 to 8 participants, one facilitator who plays the AI. Each person holds one piece of authority and one piece of the picture. The debrief asks one question: where can your organization not verify what its AI tells it?
primary_link: Explore Costanoa
primary_url: /costanoa/
secondary_link: Try the 10-minute pre-read
secondary_url: /costanoa/cold-audit.html
voyage_link: Play the full world on Voyage
voyage_url: https://beta.voyage.io/world/45z3T-7RznUl/costanoa-the-fog-of-cyber-war?share=true&published=true
voyage_note: (a free account is required)

## limits
eyebrow: WHAT ROSHAI DOES NOT DO
heading: Defensive and impartial, by design.

### item
text: Opposition research, misconduct hunting, surveillance or advocacy.

### item
text: Scores, rankings or funding verdicts. The decision stays with the client.

### item
text: Research on a person without consent or a documented protective purpose.

### item
text: Data removal, monitoring, device forensics, physical protection or emergency response. ROSHAI refers these to specialists.

### item
text: Pretext contact, covert accounts or litigation evidence.

## principal
eyebrow: PRINCIPAL
name: David Schoeller-Diaz
title: FOUNDER AND PRINCIPAL ANALYST
photo_alt: David Schoeller-Diaz, founder of ROSHAI.
bio:
David Schoeller-Diaz brings twenty years of program and analytic work with Colombian government agencies, the multilateral system, international NGOs and U.S. military intelligence, including cyber resilience for international NGOs. He signs every ROSHAI finding.

He lectures at the University of San Francisco on responsible AI deployment, the AI-cyber nexus and AI-enabled open-source intelligence. He holds two master's degrees, one in international affairs at the Fletcher School at Tufts and the other in international business at ESCP Business School.

## contact
eyebrow: CONTACT
heading: Start with a 30-minute call.
body: The call sets the question, the limits and the deliverable. Nothing confidential is needed to begin. Fees are fixed, or hourly for firm capacity, and agreed before work starts. Because the system carries the collection and every finding still passes a human check, a focused review can be delivered the same day, in as little as five hours. Larger assessments get a firm delivery date at scoping.
primary_button: Book a 30-minute call
primary_url: https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0ZJsUWsy5Eqqi785eDNVxN_Em9uxUFQtQNq1A6TTmBPz9OjVnx5Xoh-F8zSXSA25ljrQ03wcSI
email: contact@roshai.co
secondary_link: Follow ROSHAI on LinkedIn
secondary_url: https://www.linkedin.com/company/roshai-consulting

## footer
line_1: ROSHAI · Responsible Open-Source Human-Augmented Intelligence · Oakland, California
line_2: © 2026 ROSHAI · This site sets no cookies and loads no trackers.
llm_link_text: Information for AI assistants
llm_link_url: /llm-info
onepagers_link_text: One-pagers to print
onepagers_link_url: /one-pagers/
