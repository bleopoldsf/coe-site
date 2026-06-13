const deliverables = {
  "Exec Council": [
    {
      id: "ec-1",
      title: "Exec Council Agenda Template",
      type: "Template",
      icon: "template",
      description: "Standardized meeting agenda with pre-read section, decision items, and accountability log.",
      content: {
        sections: [
          { heading: "Template Structure", body: `<table><tr><th>Section</th><th>Duration</th><th>Owner</th><th>Format</th></tr><tr><td>Pre-Read Recap</td><td>5 min</td><td>Facilitator</td><td>Verbal check — "any questions on the pre-read?"</td></tr><tr><td>Priority Updates (max 3)</td><td>15 min</td><td>Rotating OU lead</td><td>3 slides max per topic, focus on decisions needed</td></tr><tr><td>Decision Items</td><td>20 min</td><td>Topic owner</td><td>Proposal → Discussion → Vote/Align → Assign DRI</td></tr><tr><td>Cross-OU Blockers</td><td>10 min</td><td>Open floor</td><td>Raise, assign owner, set deadline</td></tr><tr><td>Action Review</td><td>10 min</td><td>CoE Ops</td><td>Review open items from prior sessions</td></tr></table>` },
          { heading: "Pre-Read Requirements", body: `<ul><li>Circulated 72 hours before session (no exceptions)</li><li>Max 3 pages or 5-minute Loom video</li><li>Must include: context, options considered, recommended decision, what's needed from the group</li><li>Format: Quip doc with comment-enabled sections</li></ul>` },
          { heading: "Decision Log Format", body: `<table><tr><th>Field</th><th>Description</th></tr><tr><td>Decision ID</td><td>EC-FY27-001 (auto-increment)</td></tr><tr><td>Date</td><td>Session date</td></tr><tr><td>Decision Statement</td><td>Clear, one-sentence description of what was decided</td></tr><tr><td>Accountability Owner</td><td>Single DRI name</td></tr><tr><td>Execution Deadline</td><td>Specific date (not "Q3")</td></tr><tr><td>Status</td><td>Open / In Progress / Complete / Blocked</td></tr><tr><td>Outcome</td><td>Filled in at completion</td></tr></table>` }
        ]
      }
    },
    {
      id: "ec-2",
      title: "Pre-Read Format & 72-Hour Rule",
      type: "Playbook",
      icon: "playbook",
      description: "Guidelines for creating effective pre-reads that respect exec time and drive faster decisions.",
      content: {
        sections: [
          { heading: "The 72-Hour Rule", body: `<ul><li>All pre-reads distributed exactly 72 hours before session start</li><li>Late submissions are bumped to the next session — no exceptions</li><li>Automated Slack reminder at 96 hours ("your pre-read is due in 24 hours")</li><li>CoE Ops confirms receipt and posts to #exec-council-prep channel</li></ul>` },
          { heading: "Pre-Read Template", body: `<table><tr><th>Section</th><th>Max Length</th><th>Purpose</th></tr><tr><td>Context</td><td>3 sentences</td><td>What the group needs to know to understand this</td></tr><tr><td>Options Considered</td><td>2–4 bullets</td><td>What was evaluated and why alternatives were ruled out</td></tr><tr><td>Recommendation</td><td>1 sentence</td><td>The clear ask: "I recommend we do X"</td></tr><tr><td>What's Needed</td><td>1 sentence</td><td>Decision, feedback, resources, or endorsement</td></tr><tr><td>Supporting Data</td><td>1 chart or table</td><td>Optional — only if it strengthens the case</td></tr></table>` },
          { heading: "Quality Checklist", body: `<ul><li>Can someone understand the context without prior knowledge? (Yes = good)</li><li>Is the recommendation clear and specific? (Not "we should explore")</li><li>Is the ask actionable in a 60-minute session? (If not, scope it down)</li><li>Does it require more than 5 minutes to read? (If yes, cut it)</li></ul>` }
        ]
      }
    },
    {
      id: "ec-3",
      title: "Accountability Scorecard Dashboard",
      type: "Dashboard",
      icon: "dashboard",
      description: "Rolling scorecard tracking decision execution rates, owner accountability, and cadence health.",
      content: {
        sections: [
          { heading: "Dashboard Metrics", body: `<table><tr><th>Metric</th><th>Target</th><th>Source</th><th>Refresh</th></tr><tr><td>Pre-read completion rate</td><td>>85%</td><td>Quip view analytics</td><td>Per session</td></tr><tr><td>Decision-to-execution rate</td><td>>80% within 30 days</td><td>Decision log</td><td>Weekly</td></tr><tr><td>Agenda items resolved vs. tabled</td><td>>70% resolved</td><td>Meeting notes</td><td>Per session</td></tr><tr><td>Average days to close action item</td><td><21 days</td><td>Decision log</td><td>Weekly</td></tr><tr><td>Attendance rate</td><td>>90%</td><td>Calendar accepts</td><td>Per session</td></tr></table>` },
          { heading: "Escalation Triggers", body: `<ul><li>Any action item open >30 days → auto-flag to CoE leadership</li><li>Pre-read completion drops below 70% for 2 consecutive sessions → facilitator raises in opening</li><li>Same decision tabled 2x → escalated to SVP sponsor</li></ul>` }
        ]
      }
    }
  ],
  "Distinguished SEs": [
    {
      id: "dse-1",
      title: "Knowledge Exchange Submission Template",
      type: "Template",
      icon: "template",
      description: "One-page structured format: Situation → Approach → Result → Reusable Insight.",
      content: {
        sections: [
          { heading: "Submission Fields", body: `<table><tr><th>Field</th><th>Max Length</th><th>Guidance</th></tr><tr><td>Title</td><td>10 words</td><td>Action-oriented: "How I closed a $2M deal using..."</td></tr><tr><td>Contributor</td><td>—</td><td>Name, role, OU, region</td></tr><tr><td>Situation</td><td>3 sentences</td><td>Customer context, deal stage, challenge faced</td></tr><tr><td>Approach</td><td>5–7 bullets</td><td>Exactly what you did — steps someone could replicate</td></tr><tr><td>Result</td><td>2 sentences + 1 metric</td><td>Outcome: deal size, time saved, win rate impact</td></tr><tr><td>Reusable Insight</td><td>2 sentences</td><td>The one thing another SE should take from this</td></tr><tr><td>Assets</td><td>Links</td><td>Optional: attach demo, deck, script, or recording</td></tr></table>` },
          { heading: "Example Submission", body: `<div class="field-group"><div class="field-label">Title</div><div class="field-value">How I used Agentforce POC Brix to close a $1.8M Health Cloud deal in 3 weeks</div></div><div class="field-group"><div class="field-label">Situation</div><div class="field-value">Enterprise health payer, 6-month eval cycle, 3 competing vendors. CTO wanted proof-of-concept before budget approval. Traditional POC timeline was 8 weeks.</div></div><div class="field-group"><div class="field-label">Reusable Insight</div><div class="field-value">Pre-built POC Brix cut setup from 3 weeks to 3 days. The real unlock was having the customer's data schema mapped before the first call — ask for it in discovery, not after POC kickoff.</div></div>` }
        ]
      }
    },
    {
      id: "dse-2",
      title: "Nomination Form with OU-Balancing Logic",
      type: "Form",
      icon: "form",
      description: "Lightweight nomination workflow ensuring diverse representation across OUs, regions, and roles.",
      content: {
        sections: [
          { heading: "Nomination Form Fields", body: `<table><tr><th>Field</th><th>Type</th><th>Required</th></tr><tr><td>Nominee Name</td><td>Text</td><td>Yes</td></tr><tr><td>Nominee OU</td><td>Dropdown (ENT/CMRCL/FINS/HLS/MFG/etc.)</td><td>Yes</td></tr><tr><td>Region</td><td>Dropdown (AMER/EMEA/APAC)</td><td>Yes</td></tr><tr><td>Role Type</td><td>Dropdown (SE/Specialist/Architect/Distinguished)</td><td>Yes</td></tr><tr><td>Topic of Expertise</td><td>Text (50 chars)</td><td>Yes</td></tr><tr><td>Why this person?</td><td>Textarea (100 words max)</td><td>Yes</td></tr><tr><td>Nominator Name</td><td>Auto-filled from Slack</td><td>Yes</td></tr></table>` },
          { heading: "OU-Balancing Algorithm", body: `<ul><li>Each quarterly cycle targets: min 1 contributor per major region (AMER, EMEA, APAC)</li><li>No single OU can represent >40% of contributors in a given quarter</li><li>Priority scoring: +2 for under-represented OU, +1 for first-time contributor, +1 for diverse role type vs. last quarter</li><li>If queue has >8 nominations, balancing algorithm auto-ranks by diversity score</li><li>Editorial panel has override authority but must document the reason</li></ul>` },
          { heading: "Automated Workflow", body: `<ul><li>Nomination opens via Slack command: /nominate-exchange</li><li>Auto-routes to editorial panel inbox</li><li>Panel has 5 business days to approve/defer</li><li>Approved nominees get an automated invite with submission deadline + template link</li><li>Reminder at 7 days and 2 days before deadline</li></ul>` }
        ]
      }
    },
    {
      id: "dse-3",
      title: "Editorial Review Rubric & Timeline",
      type: "Rubric",
      icon: "rubric",
      description: "Scoring criteria and editorial calendar for the rotating review panel.",
      content: {
        sections: [
          { heading: "Review Rubric (5-point scale)", body: `<table><tr><th>Criterion</th><th>Weight</th><th>5 (Excellent)</th><th>3 (Acceptable)</th><th>1 (Needs Work)</th></tr><tr><td>Replicability</td><td>30%</td><td>Any SE could follow steps tomorrow</td><td>Most SEs could adapt with effort</td><td>Too specific to one deal/context</td></tr><tr><td>Impact Evidence</td><td>25%</td><td>Clear metric + before/after</td><td>Anecdotal but credible outcome</td><td>No evidence of impact</td></tr><tr><td>Clarity</td><td>20%</td><td>Scannable in 2 minutes</td><td>Readable but verbose</td><td>Confusing or poorly structured</td></tr><tr><td>Novelty</td><td>15%</td><td>Genuinely new approach</td><td>Known approach, new application</td><td>Common knowledge</td></tr><tr><td>Cross-OU Value</td><td>10%</td><td>Useful across 3+ OUs</td><td>Useful for 1–2 OUs</td><td>Single-OU relevance only</td></tr></table>` },
          { heading: "Editorial Timeline (Per Cycle)", body: `<table><tr><th>Week</th><th>Activity</th><th>Owner</th></tr><tr><td>Wk 1–2</td><td>Nomination window open</td><td>CoE Ops</td></tr><tr><td>Wk 3</td><td>Panel reviews and selects 4–6 contributors</td><td>Editorial Panel</td></tr><tr><td>Wk 4–5</td><td>Contributors submit drafts</td><td>Contributors</td></tr><tr><td>Wk 6</td><td>Editorial review + light editing</td><td>Editorial Panel</td></tr><tr><td>Wk 7</td><td>Publish + optional live session</td><td>CoE Ops</td></tr><tr><td>Wk 8</td><td>Engagement metrics collected</td><td>CoE Analytics</td></tr></table>` }
        ]
      }
    },
    {
      id: "dse-4",
      title: "Quarterly Exchange Archive",
      type: "Template",
      icon: "template",
      description: "Searchable archive structure for past exchanges in Quip or community page.",
      content: {
        sections: [
          { heading: "Archive Structure", body: `<table><tr><th>Category</th><th>Tags</th><th>Example</th></tr><tr><td>Deal Tactics</td><td>discovery, POC, negotiation, competitive</td><td>"How I displaced Dynamics in a 3-vendor bake-off"</td></tr><tr><td>Demo Excellence</td><td>golden-demo, customization, storytelling</td><td>"Building an industry-specific Agentforce story in 48 hours"</td></tr><tr><td>AI Workflows</td><td>cursor, claude, automation, productivity</td><td>"My Claude Code workflow that cuts RFP response time by 60%"</td></tr><tr><td>Customer Engagement</td><td>exec-alignment, multi-threading, expansion</td><td>"How I multi-threaded into the C-suite using Data Cloud insights"</td></tr><tr><td>Cross-OU Collaboration</td><td>specialist, handoff, team-selling</td><td>"Partnering with MuleSoft SEs to win a platform deal"</td></tr></table>` },
          { heading: "Search & Discovery Features", body: `<ul><li>Full-text search across all submissions</li><li>Filter by: OU, region, role, topic tag, quarter</li><li>Sort by: most viewed, highest rated, most recent</li><li>"Related Exchanges" auto-suggested based on tags</li><li>Monthly "Top Exchanges" digest in #solutions-community Slack channel</li></ul>` }
        ]
      }
    },
    {
      id: "dse-5",
      title: "Recognition Post Template",
      type: "Template",
      icon: "template",
      description: "Standardized Slack post celebrating contributors in community channels.",
      content: {
        sections: [
          { heading: "Post Template", body: `<div class="field-group"><div class="field-value">🏆 <strong>Solutions Knowledge Exchange — [Quarter] Spotlight</strong><br><br>This quarter's exchange features [Name], [Role] from [OU] ([Region]).<br><br><strong>Topic:</strong> [Title of submission]<br><strong>The Insight:</strong> [1-sentence reusable takeaway]<br><strong>Impact:</strong> [Key metric or outcome]<br><br>📖 Read the full exchange: [link]<br>🎥 Watch the live session: [link]<br><br>Want to be featured next quarter? Nominate someone (or yourself!) → /nominate-exchange<br><br>#solutions-excellence #knowledge-exchange</div></div>` },
          { heading: "Channel Distribution", body: `<ul><li>Primary: #solutions-community (all Solutions)</li><li>Secondary: Contributor's OU channel (e.g., #amer-enterprise-se)</li><li>Monthly digest: #solutions-leaders</li><li>Quarterly roundup: Exec Council pre-read</li></ul>` }
        ]
      }
    }
  ],
  "CMRCL Solutions Leaders": [
    {
      id: "cmrcl-1",
      title: "Bi-Weekly Spotlight Format",
      type: "Template",
      icon: "template",
      description: "Standardized ~500 word spotlight format with visual and OU context.",
      content: {
        sections: [
          { heading: "Spotlight Template", body: `<table><tr><th>Section</th><th>Length</th><th>Purpose</th></tr><tr><td>Headline</td><td>10 words max</td><td>Grab attention — action verb + outcome</td></tr><tr><td>Context Block</td><td>2 sentences</td><td>OU, region, segment, deal size/complexity</td></tr><tr><td>The Win</td><td>~200 words</td><td>What happened, step by step</td></tr><tr><td>The Playbook</td><td>3–5 bullets</td><td>What another CMRCL leader can steal from this</td></tr><tr><td>One Visual</td><td>1 image/chart</td><td>Deal timeline, architecture diagram, or metric chart</td></tr><tr><td>Contributor CTA</td><td>1 sentence</td><td>"DM me if you want the [asset/script/deck]"</td></tr></table>` },
          { heading: "Publishing Cadence", body: `<ul><li>Publish every other Tuesday at 9:00 AM PT / 5:00 PM GMT</li><li>Automated Slack post to #cmrcl-solutions-leaders</li><li>Cross-posted to #solutions-community with "From CMRCL" tag</li><li>Archive updated same day with tags applied</li></ul>` }
        ]
      }
    },
    {
      id: "cmrcl-2",
      title: "Nomination & Submission Queue",
      type: "Form",
      icon: "form",
      description: "Always-on nomination pipeline ensuring 4+ spotlights queued ahead.",
      content: {
        sections: [
          { heading: "Submission Queue Rules", body: `<ul><li>Minimum queue depth: 4 spotlights at all times</li><li>If queue drops below 4, automated prompt goes to OU leads asking for nominations</li><li>Coordinator reviews queue every Monday — drafts assigned to next open slot</li><li>Contributors get 7 business days from assignment to final draft</li><li>If deadline missed without notice, slot goes to next in queue</li></ul>` },
          { heading: "Nomination Criteria", body: `<table><tr><th>Criterion</th><th>Must Have</th></tr><tr><td>Recency</td><td>Win or tactic from the last 90 days</td></tr><tr><td>Replicability</td><td>Another CMRCL SE could apply this within 2 weeks</td></tr><tr><td>Segment fit</td><td>Relevant to commercial segment (mid-market, SMB growth)</td></tr><tr><td>Diversity</td><td>No same contributor twice in a quarter</td></tr></table>` }
        ]
      }
    }
  ],
  "Builder CoE x Solutions CoE": [
    {
      id: "builder-1",
      title: "Joint RACI Matrix",
      type: "Template",
      icon: "template",
      description: "Clear ownership model covering tooling strategy, demo assets, GTM frameworks, and handoffs.",
      content: {
        sections: [
          { heading: "RACI Chart", body: `<table><tr><th>Domain</th><th>Solutions CoE</th><th>Builder CoE</th><th>ProServ</th><th>DET</th></tr><tr><td>Demo Asset Strategy</td><td>R</td><td>C</td><td>I</td><td>A</td></tr><tr><td>POC-to-Deploy Handoff</td><td>A</td><td>R</td><td>C</td><td>I</td></tr><tr><td>GTM Framework Governance</td><td>R</td><td>C</td><td>C</td><td>A</td></tr><tr><td>AI Tooling Strategy</td><td>R</td><td>C</td><td>I</td><td>C</td></tr><tr><td>Customer Journey Mapping</td><td>C</td><td>R</td><td>R</td><td>A</td></tr><tr><td>Shared Asset Library</td><td>R</td><td>R</td><td>C</td><td>I</td></tr></table><p style="margin-top:8px;font-size:12px;color:#6b7c93;">R = Responsible, A = Accountable, C = Consulted, I = Informed</p>` },
          { heading: "Escalation Path", body: `<ul><li>Level 1: Joint DRIs resolve within the bi-weekly sync</li><li>Level 2: CoE Heads (both) align within 5 business days</li><li>Level 3: Escalate to SVP sponsor if no resolution in 10 days</li></ul>` }
        ]
      }
    },
    {
      id: "builder-2",
      title: "Pre-to-Post Sales Handoff Protocol",
      type: "Playbook",
      icon: "playbook",
      description: "Formal trigger points and documentation requirements for clean customer journey transitions.",
      content: {
        sections: [
          { heading: "Handoff Trigger Points", body: `<table><tr><th>Trigger</th><th>From</th><th>To</th><th>Required Artifacts</th></tr><tr><td>POC Approved</td><td>Solutions SE</td><td>Builder CoE</td><td>POC scope doc, customer requirements, success criteria</td></tr><tr><td>Deal Closed-Won</td><td>Solutions SE</td><td>ProServ</td><td>Solution architecture, demo config, customer expectations doc</td></tr><tr><td>Expansion Opportunity</td><td>ProServ/CSM</td><td>Solutions SE</td><td>Current deployment state, expansion use cases, stakeholder map</td></tr><tr><td>Technical Escalation</td><td>ProServ</td><td>Solutions Architect</td><td>Issue summary, attempted solutions, customer impact</td></tr></table>` },
          { heading: "Handoff Checklist", body: `<ul><li>Customer context doc completed and shared in joint Slack channel</li><li>Warm introduction made (3-way email or call)</li><li>All demo assets and configs documented and accessible</li><li>Success criteria explicitly transferred (not assumed)</li><li>30-day check-in scheduled to confirm smooth transition</li></ul>` }
        ]
      }
    }
  ],
  "Product Feedback": [
    {
      id: "pf-1",
      title: "SE Signal Monthly Pulse Survey",
      type: "Form",
      icon: "form",
      description: "3-question Slack-native pulse capturing SE sentiment and topical insights each month.",
      content: {
        sections: [
          { heading: "Survey Structure", body: `<table><tr><th>Question</th><th>Type</th><th>Rotation</th></tr><tr><td>Q1: "On a scale of 1–10, how confident are you in your ability to deliver customer value this month?"</td><td>Scale (1–10)</td><td>Constant (anchor)</td></tr><tr><td>Q2: [Rotating topical question]</td><td>Multiple choice + optional comment</td><td>Changes monthly based on CoE priorities</td></tr><tr><td>Q3: "What's the #1 thing that would make your job easier right now?"</td><td>Open text (50 words max)</td><td>Constant (qualitative signal)</td></tr></table>` },
          { heading: "Example Rotating Questions (Q2)", body: `<ul><li>Month 1: "Which AI tool has had the biggest impact on your productivity?" (Cursor / Claude / Mesh / Replit / None / Other)</li><li>Month 2: "How well does your comp plan reflect the work you actually do?" (1–5 scale)</li><li>Month 3: "What's the biggest gap in your demo toolkit?" (Open text)</li><li>Month 4: "How effective is your OU's onboarding for new hires?" (1–5 scale)</li></ul>` },
          { heading: "Distribution & Privacy", body: `<ul><li>Delivered via Slack DM on the first Monday of each month at 9 AM local</li><li>Completely anonymous — no individual responses visible to management</li><li>Results aggregated by OU and region only (min 5 responses per group to display)</li><li>Closes after 5 business days — reminder sent on Day 3</li></ul>` }
        ]
      }
    },
    {
      id: "pf-2",
      title: "SE Signal Executive Digest",
      type: "Template",
      icon: "template",
      description: "Exec-ready monthly one-pager translating pulse data into actionable themes.",
      content: {
        sections: [
          { heading: "Digest Format", body: `<table><tr><th>Section</th><th>Content</th><th>Length</th></tr><tr><td>Confidence Score</td><td>Global score + delta from last month + regional breakdown</td><td>1 chart</td></tr><tr><td>Top 3 Themes</td><td>Recurring topics from Q3 open-text, categorized</td><td>3 bullets</td></tr><tr><td>Signal vs. Noise</td><td>Which themes are trending vs. one-off complaints</td><td>2 sentences</td></tr><tr><td>Recommended Action</td><td>1 specific action item for leadership based on this month's data</td><td>1 paragraph</td></tr><tr><td>Regional Spotlight</td><td>Any region diverging significantly from global trend</td><td>1 bullet</td></tr></table>` },
          { heading: "Distribution", body: `<ul><li>Published within 7 days of pulse close</li><li>Delivered to: Exec Council pre-read, G4G SteerCo, VP+ Community</li><li>Archived in CoE governance Quip space</li><li>Quarterly trend report rolls up 3 months of digests into patterns</li></ul>` }
        ]
      }
    }
  ],
  "SE Toolkit Usage Dashboard + AI Tools": [
    {
      id: "ai-1",
      title: "AI ROI Metric Taxonomy",
      type: "Dashboard",
      icon: "dashboard",
      description: "Complete metric set mapping AI tool usage to business outcomes with data source definitions.",
      content: {
        sections: [
          { heading: "Metric Definitions", body: `<table><tr><th>Metric</th><th>Definition</th><th>Source</th><th>Target</th></tr><tr><td>AI Active Users / Total HC</td><td>% of SEs with >100 tokens/week consumed</td><td>Tool telemetry + HR data</td><td>>70% by Q4</td></tr><tr><td>NNACV Influenced (AI-active)</td><td>NNACV on deals where SE used AI tools during sales cycle</td><td>CRM + tool activity logs</td><td>15% uplift vs. non-AI</td></tr><tr><td>Deal Velocity Delta</td><td>Avg days from Stage 3→Close for AI-active vs. non-active SEs</td><td>CRM stage timestamps</td><td>10% faster</td></tr><tr><td>POC Cycle Time</td><td>Days from POC kickoff to customer sign-off, by AI tool usage</td><td>POC tracker + tool logs</td><td>20% reduction</td></tr><tr><td>Token Consumption</td><td>Monthly tokens consumed per SE (Cursor, Claude Code)</td><td>Vendor APIs / nightly pipeline</td><td>Trending up QoQ</td></tr><tr><td>Tool-to-JTBD Coverage</td><td>% of SE job tasks with an AI tool mapped to them</td><td>Manual mapping + survey</td><td>>80%</td></tr></table>` },
          { heading: "Dashboard Views", body: `<ul><li><strong>Leadership View (SteerCo):</strong> Global adoption %, NNACV influence, top workflows by ROI</li><li><strong>Manager View:</strong> Team adoption, individual usage bands, workflow suggestions</li><li><strong>SE Self-Service:</strong> My usage trend, my deal impact, tool recommendations</li><li><strong>Leaderboard:</strong> Top AI workflows by outcome correlation (anonymized)</li></ul>` }
        ]
      }
    },
    {
      id: "ai-2",
      title: "Data Pipeline Architecture",
      type: "Template",
      icon: "template",
      description: "Technical spec for the nightly data pipeline connecting tool telemetry to HR and CRM data.",
      content: {
        sections: [
          { heading: "Pipeline Architecture", body: `<table><tr><th>Layer</th><th>Source</th><th>Refresh</th><th>Destination</th></tr><tr><td>Tool Telemetry</td><td>Cursor API, Claude API, MeshMesh logs</td><td>Nightly</td><td>Data Lake (Snowflake)</td></tr><tr><td>HR Data</td><td>Workday (SE headcount, OU, region, role)</td><td>Weekly</td><td>Data Lake</td></tr><tr><td>CRM Activity</td><td>Salesforce (deals, stages, timestamps)</td><td>Nightly</td><td>Data Lake</td></tr><tr><td>Joined View</td><td>Data Lake joins on employee ID</td><td>Nightly (post-ingestion)</td><td>Tableau / CRM Analytics</td></tr></table>` },
          { heading: "Data Governance", body: `<ul><li>PII: Employee names visible to managers only; SteerCo views are aggregated</li><li>Retention: 12-month rolling window for trend analysis</li><li>Access: Role-based (SE sees own data, manager sees team, SteerCo sees global)</li><li>Audit: Monthly data quality check — flag missing sources or stale feeds</li></ul>` }
        ]
      }
    }
  ],
  "Role Evolution": [
    {
      id: "re-1",
      title: "Monthly Pulse Survey Architecture",
      type: "Form",
      icon: "form",
      description: "Ultra-low-friction 3-question survey design with constant anchor + rotating topics.",
      content: {
        sections: [
          { heading: "Survey Design Principles", body: `<ul><li><strong>Friction target:</strong> <90 seconds to complete</li><li><strong>Delivery:</strong> Slack DM (not email — meets SEs where they work)</li><li><strong>Cadence:</strong> First Monday of every month, 9 AM local time</li><li><strong>Anonymity:</strong> Fully anonymous; min 5 responses per group to display segment data</li><li><strong>Close window:</strong> 5 business days, with Day 3 reminder</li></ul>` },
          { heading: "Threshold Policy", body: `<table><tr><th>Condition</th><th>Trigger</th><th>Action</th></tr><tr><td>Overall sentiment drops below 6.0</td><td>Any single month</td><td>Root-cause investigation initiated within 1 week</td></tr><tr><td>Regional score diverges >1.5 from global</td><td>2 consecutive months</td><td>Regional leadership briefed, specific follow-up pulse</td></tr><tr><td>Completion rate drops below 50%</td><td>Any single month</td><td>Distribution method reviewed, OU leads reminded</td></tr></table>` },
          { heading: "Auto-Generated SteerCo Slide", body: `<ul><li>Template auto-populates from survey data (no manual work)</li><li>Shows: global trend line (6-month), regional breakout, top 3 open-text themes</li><li>Color-coded: Green (>7.5), Yellow (6.0–7.5), Red (<6.0)</li><li>Included in monthly Exec Council pre-read automatically</li></ul>` }
        ]
      }
    }
  ],
  "Onboarding Programs": [
    {
      id: "ob-1",
      title: "30/60/90 Day Milestone Framework",
      type: "Playbook",
      icon: "playbook",
      description: "Measurable signals per phase with segment-specific adaptations.",
      content: {
        sections: [
          { heading: "Milestone Map", body: `<table><tr><th>Phase</th><th>Signal 1</th><th>Signal 2</th><th>Signal 3</th></tr><tr><td>Day 30</td><td>First demo delivered (internal or customer)</td><td>Completed product L1–L2 certification</td><td>Shadowed 3+ customer calls with mentor</td></tr><tr><td>Day 60</td><td>First discovery call led independently</td><td>First Agentforce/AI tool workflow adopted</td><td>Contributed to 1 deal (supporting role)</td></tr><tr><td>Day 90</td><td>First deal influenced (primary SE)</td><td>POC or technical validation completed</td><td>Presented at team meeting or knowledge share</td></tr></table>` },
          { heading: "Traffic Light System", body: `<table><tr><th>Status</th><th>Definition</th><th>Manager Action</th></tr><tr><td style="color:#22c55e;">● Green</td><td>On track — all signals for current phase met</td><td>Continue, celebrate progress</td></tr><tr><td style="color:#eab308;">● Yellow</td><td>1 signal missed or delayed >1 week</td><td>1:1 check-in within 48 hours, identify blocker</td></tr><tr><td style="color:#ef4444;">● Red</td><td>2+ signals missed or >2 weeks behind</td><td>Formal intervention plan with HR/Enablement within 5 days</td></tr></table>` },
          { heading: "Segment Adaptations", body: `<ul><li><strong>Enterprise:</strong> Day 90 deal influence may be "contributed to active opp" given longer cycles</li><li><strong>Commercial:</strong> Faster cycles — Day 60 should include first deal influenced</li><li><strong>Specialist:</strong> Day 30 demo is product-specific deep dive, not broad platform</li><li><strong>EMEA/APAC:</strong> Account for regional onboarding logistics (visa, equipment, timezone)</li></ul>` }
        ]
      }
    },
    {
      id: "ob-2",
      title: "Manager Intervention Playbook",
      type: "Playbook",
      icon: "playbook",
      description: "Specific prompts and actions for when new hires hit yellow or red status.",
      content: {
        sections: [
          { heading: "Yellow Intervention Script", body: `<ul><li><strong>Timing:</strong> Within 48 hours of yellow status trigger</li><li><strong>Format:</strong> 30-minute 1:1 (not a group setting)</li><li><strong>Script:</strong> "I noticed [specific signal] hasn't been hit yet. I want to help — what's getting in the way? Is it access, knowledge, confidence, or time?"</li><li><strong>Outcome:</strong> Documented plan with specific next step + check-in in 5 days</li><li><strong>Escalation:</strong> If yellow persists for 2 weeks → escalate to red protocol</li></ul>` },
          { heading: "Red Intervention Protocol", body: `<ul><li><strong>Timing:</strong> Within 5 business days of red status trigger</li><li><strong>Participants:</strong> Manager + HR Business Partner + Enablement lead</li><li><strong>Actions:</strong><ul><li>Root cause assessment: systems access? knowledge gap? cultural fit? manager support?</li><li>30-day remediation plan with weekly check-ins</li><li>Assign a peer buddy (different from initial mentor)</li><li>If still red after remediation period → performance conversation</li></ul></li></ul>` }
        ]
      }
    }
  ],
  "FY28 G4G & Comp Design": [
    {
      id: "g4g-1",
      title: "GIC Listening Panel Selection Criteria",
      type: "Rubric",
      icon: "rubric",
      description: "Framework for selecting SE representatives who provide credible, diverse input to comp design.",
      content: {
        sections: [
          { heading: "Selection Criteria", body: `<table><tr><th>Criterion</th><th>Weight</th><th>Rationale</th></tr><tr><td>Tenure Diversity</td><td>20%</td><td>Mix of <2 year, 2–5 year, and 5+ year SEs</td></tr><tr><td>Segment Coverage</td><td>25%</td><td>Enterprise, Commercial, Specialist all represented</td></tr><tr><td>Regional Balance</td><td>20%</td><td>AMER, EMEA, APAC each have at least 1 rep</td></tr><tr><td>Performance Diversity</td><td>15%</td><td>Not just top performers — include middle-of-pack perspectives</td></tr><tr><td>Candor Track Record</td><td>20%</td><td>Known for constructive, specific feedback (not just complaints)</td></tr></table>` },
          { heading: "Panel Composition", body: `<ul><li>8 SEs total: 3 AMER, 3 EMEA, 2 APAC</li><li>Min 2 per segment (Enterprise, Commercial, Specialist)</li><li>Term: One G4G planning cycle (~6 months)</li><li>Cannot serve consecutive terms (fresh perspectives each cycle)</li><li>Nominated by OU leads, confirmed by CoE</li></ul>` }
        ]
      }
    },
    {
      id: "g4g-2",
      title: "Comp Plan Effectiveness Survey",
      type: "Form",
      icon: "form",
      description: "Quantitative survey measuring current plan effectiveness to feed into FY28 design.",
      content: {
        sections: [
          { heading: "Survey Questions", body: `<table><tr><th>#</th><th>Question</th><th>Scale</th></tr><tr><td>1</td><td>My comp plan motivates me to focus on the right customer outcomes</td><td>1–5 (Strongly Disagree → Strongly Agree)</td></tr><tr><td>2</td><td>I understand how my comp is calculated each quarter</td><td>1–5</td></tr><tr><td>3</td><td>My plan fairly reflects the complexity of my role</td><td>1–5</td></tr><tr><td>4</td><td>The metrics I'm measured on are within my control</td><td>1–5</td></tr><tr><td>5</td><td>If I could change ONE thing about my plan, it would be:</td><td>Open text</td></tr><tr><td>6</td><td>The biggest misalignment between my plan and my actual work is:</td><td>Open text</td></tr></table>` },
          { heading: "Analysis Framework", body: `<ul><li>Results segmented by: region, segment, tenure band, performance tier</li><li>Compare FY27 plan satisfaction to FY26 baseline (if available)</li><li>Identify top 3 themes from open text using AI-assisted categorization</li><li>Synthesize into "SE Comp Reality Check" document for GIC presentation</li></ul>` }
        ]
      }
    }
  ],
  "Dashboards & Analytics": [
    {
      id: "da-1",
      title: "Workstream Intake Template",
      type: "Template",
      icon: "template",
      description: "Standardized intake form for new CoE workstreams with DRI assignment and milestone definition.",
      content: {
        sections: [
          { heading: "Intake Form Fields", body: `<table><tr><th>Field</th><th>Type</th><th>Example</th></tr><tr><td>Workstream Name</td><td>Text</td><td>"AI Tools Governance Framework"</td></tr><tr><td>V2MOM Method</td><td>Dropdown (M1–M5)</td><td>M2: Execute</td></tr><tr><td>Category</td><td>Text</td><td>"Tooling"</td></tr><tr><td>DRI</td><td>Person picker</td><td>Lolla Alyan</td></tr><tr><td>Executive Sponsor</td><td>Person picker</td><td>Michelle Ng</td></tr><tr><td>Start Date</td><td>Date</td><td>2025-07-01</td></tr><tr><td>Target Completion</td><td>Date or "Ongoing"</td><td>2025-12-31</td></tr><tr><td>Key Milestones (3–5)</td><td>Table</td><td>See below</td></tr><tr><td>Success Metrics</td><td>Text (2–3 bullets)</td><td>"Tool backlog cleared within 2 quarters"</td></tr><tr><td>Dependencies</td><td>Multi-select</td><td>"DET approval, Legal review"</td></tr></table>` },
          { heading: "Status Definitions (GYR)", body: `<table><tr><th>Status</th><th>Definition</th><th>Required Action</th></tr><tr><td style="color:#22c55e;">● Green</td><td>On track — next milestone within reach</td><td>None — continue cadence</td></tr><tr><td style="color:#eab308;">● Yellow</td><td>At risk — blocker identified or milestone delayed 1+ week</td><td>DRI documents blocker in weekly update</td></tr><tr><td style="color:#ef4444;">● Red</td><td>Off track — milestone missed or blocked >2 weeks</td><td>Auto-escalates to leadership operating cadence</td></tr></table>` }
        ]
      }
    },
    {
      id: "da-2",
      title: "Governance Dashboard Spec",
      type: "Dashboard",
      icon: "dashboard",
      description: "Single-pane dashboard showing all workstream statuses, milestones, and escalation triggers.",
      content: {
        sections: [
          { heading: "Dashboard Layout", body: `<table><tr><th>Panel</th><th>Content</th><th>Interaction</th></tr><tr><td>Summary Bar</td><td>Total workstreams: X Green, Y Yellow, Z Red</td><td>Click to filter</td></tr><tr><td>V2MOM View</td><td>Workstreams grouped by M1–M5</td><td>Expand/collapse</td></tr><tr><td>Timeline View</td><td>Gantt-style milestone visualization</td><td>Hover for details</td></tr><tr><td>Escalation Queue</td><td>All Yellow/Red items with owner and days in status</td><td>Direct link to action</td></tr><tr><td>Update Currency</td><td>% of workstreams updated in last 7 days</td><td>Highlight stale items</td></tr></table>` },
          { heading: "Automated Workflows", body: `<ul><li>Weekly Slack reminder to DRIs: "Update your workstream status by Friday EOD"</li><li>Auto-flag: Any workstream not updated in 10 days turns Yellow automatically</li><li>Monthly governance slide auto-generated from dashboard data for Exec Council</li><li>Quarterly audit: CoE Ops reviews all workstreams for accuracy and relevance</li></ul>` }
        ]
      }
    }
  ],
  "Best in Class Tools": [
    {
      id: "tools-1",
      title: "AI Tool Evaluation Rubric",
      type: "Rubric",
      icon: "rubric",
      description: "Weighted scoring criteria for evaluating new AI tools: use-case fit, security, integration, cost.",
      content: {
        sections: [
          { heading: "Evaluation Rubric", body: `<table><tr><th>Criterion</th><th>Weight</th><th>5 (Strong)</th><th>1 (Weak)</th></tr><tr><td>SE Use-Case Fit</td><td>30%</td><td>Directly maps to 2+ SE job tasks with clear time savings</td><td>Tangential value, unclear application to SE workflow</td></tr><tr><td>Security & Compliance</td><td>25%</td><td>SOC2, GDPR compliant, no customer data exposure</td><td>Unvetted, stores data externally, compliance gaps</td></tr><tr><td>Stack Integration</td><td>20%</td><td>Works with Slack, Salesforce, existing IDE setup</td><td>Standalone tool, requires separate login/workflow</td></tr><tr><td>Support Model</td><td>15%</td><td>Dedicated account team, SLA for issues, training provided</td><td>Community-only support, no enterprise tier</td></tr><tr><td>Cost / SE</td><td>10%</td><td><$30/user/mo or included in existing license</td><td>>$100/user/mo with unclear ROI</td></tr></table>` },
          { heading: "Outcome Categories", body: `<table><tr><th>Decision</th><th>Definition</th><th>Next Steps</th></tr><tr><td>✅ Adopt</td><td>Score >4.0 — add to official SE toolkit with full support</td><td>Enablement plan, license procurement, Slack announcement</td></tr><tr><td>🧪 Pilot</td><td>Score 3.0–4.0 — limited trial (30–90 days, 20–50 users)</td><td>Define pilot criteria, assign pilot lead, set review date</td></tr><tr><td>❌ Decline</td><td>Score <3.0 — does not meet threshold for SE value</td><td>Documented rationale published to "waiting room" page</td></tr></table>` }
        ]
      }
    },
    {
      id: "tools-2",
      title: "AI Tools Intake Workflow",
      type: "Playbook",
      icon: "playbook",
      description: "End-to-end process from tool request to decision, including review committee cadence.",
      content: {
        sections: [
          { heading: "Intake Process", body: `<table><tr><th>Step</th><th>Owner</th><th>SLA</th><th>Output</th></tr><tr><td>1. Request submitted</td><td>Any SE via Slack /request-tool</td><td>—</td><td>Ticket created in intake queue</td></tr><tr><td>2. Initial screening</td><td>CoE Ops</td><td>3 business days</td><td>Duplicate check, basic feasibility, category assigned</td></tr><tr><td>3. Evaluation</td><td>Review Committee</td><td>Next quarterly cycle</td><td>Rubric scored, recommendation drafted</td></tr><tr><td>4. Decision</td><td>Review Committee</td><td>Within cycle</td><td>Adopt / Pilot / Decline published</td></tr><tr><td>5. Communication</td><td>CoE Ops</td><td>5 business days post-decision</td><td>Requestor notified, toolkit updated, Slack post</td></tr></table>` },
          { heading: "Review Committee", body: `<ul><li>4 members: 2 SE practitioners (rotating), 1 Security/IT rep, 1 CoE lead</li><li>Quarterly cadence: reviews all tools in queue that cycle</li><li>Members rotate every 2 quarters to prevent stale perspectives</li><li>Emergency review path: critical tools can be fast-tracked with SVP approval</li></ul>` },
          { heading: "Waiting Room Page", body: `<ul><li>Public-facing page showing all tools under evaluation</li><li>Fields: Tool name, category, date submitted, current status, expected decision date</li><li>Prevents duplicate requests and gives SEs visibility into the pipeline</li><li>Updated weekly by CoE Ops</li></ul>` }
        ]
      }
    }
  ],
  "SE Experience SteerCo": [
    {
      id: "se-exp-1",
      title: "Content Freshness SLA Policy",
      type: "Playbook",
      icon: "playbook",
      description: "Review windows per asset type with automated triggers and accountability escalation.",
      content: {
        sections: [
          { heading: "SLA by Asset Type", body: `<table><tr><th>Asset Type</th><th>Review Window</th><th>Trigger</th><th>Owner Assignment</th></tr><tr><td>Competitive Intel</td><td>60 days</td><td>Calendar-based</td><td>Competitive team lead</td></tr><tr><td>Demo Scripts</td><td>90 days</td><td>Calendar-based</td><td>GDO team per cloud</td></tr><tr><td>Product Decks</td><td>30 days post-release</td><td>Release-triggered</td><td>PMM or Product GTM</td></tr><tr><td>Process Docs</td><td>Quarterly</td><td>Calendar-based</td><td>CoE Ops</td></tr><tr><td>Training Materials</td><td>Semi-annually</td><td>Calendar-based</td><td>Enablement lead</td></tr><tr><td>Reference Architectures</td><td>90 days</td><td>Calendar + release</td><td>Solutions Architect team</td></tr></table>` },
          { heading: "Automation & Accountability", body: `<ul><li><strong>Auto-notify:</strong> Content owner gets Slack DM when review window opens</li><li><strong>Grace period:</strong> 7 days from notification to complete review</li><li><strong>Stale flag:</strong> After 7 days, asset gets visible "⚠️ Under Review" badge for SEs</li><li><strong>Escalation:</strong> After 14 days overdue, auto-escalated to CoE leadership in weekly digest</li><li><strong>Monthly audit:</strong> Published report showing % of assets current, by owner</li></ul>` }
        ]
      }
    },
    {
      id: "se-exp-2",
      title: "Stale Content Audit Report Template",
      type: "Template",
      icon: "template",
      description: "Monthly report format showing content health across the SE toolkit.",
      content: {
        sections: [
          { heading: "Report Structure", body: `<table><tr><th>Section</th><th>Content</th></tr><tr><td>Summary Score</td><td>% of assets current (target: >90%)</td></tr><tr><td>By Category</td><td>Breakdown: Competitive, Demo, Product, Process, Training</td></tr><tr><td>Overdue Items</td><td>List of assets past SLA with owner name and days overdue</td></tr><tr><td>Owner Scorecard</td><td>Compliance rate by content owner (anonymized for general distribution)</td></tr><tr><td>Trend</td><td>Month-over-month comparison — improving or degrading?</td></tr></table>` },
          { heading: "Distribution", body: `<ul><li>Published first week of each month</li><li>Distributed to: CoE leadership (full detail), content owners (their section only)</li><li>Quarterly rollup included in Exec Council governance review</li><li>Trend data feeds into V2MOM workstream health dashboard</li></ul>` }
        ]
      }
    }
  ]
};
