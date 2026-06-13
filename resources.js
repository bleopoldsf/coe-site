const resourceData = {
  "ai-demo-build": {
    title: "Demo Build Acceleration",
    subtitle: "NextGen Demos AI Skills for Agentic Coding Tools",
    description: "A reusable skill library for Salesforce demo assistance — covering demo localisation, BRIX recommendations, story building, end-to-end demo org provisioning, demo construction, data enrichment, metadata generation, layout building, and more.",
    repo: "sfdc-qbranch-emu/nextgen-demos-ai-skills",
    owner: "Stewart Anderson",
    skillCount: 39,
    sections: [
      {
        heading: "Getting Started",
        body: `<p>Once skills are installed, you don't call them like commands — you describe what you're doing in plain language, and your agent (Claude Code or Cursor) loads the matching skill automatically. Each skill carries its own workflow, guardrails, and Salesforce know-how.</p>
        <div class="field-group"><div class="field-label">Quick Install (All 39 Skills)</div><div class="field-value" style="font-family:monospace;font-size:12px;">npx skills add sfdc-qbranch-emu/nextgen-demos-ai-skills --all</div></div>
        <div class="field-group"><div class="field-label">Also install Salesforce Skills</div><div class="field-value" style="font-family:monospace;font-size:12px;">npx skills add forcedotcom/sf-skills --all</div></div>
        <p style="margin-top:12px;font-size:12px;color:#6b7c93;">⚠️ VPN Required: This is an internal repository. Ensure you're connected to the corporate VPN before installation.</p>`
      },
      {
        heading: "Skills by Capability Area",
        body: `<table>
          <tr><th>Area</th><th>Skill Count</th><th>Best For</th></tr>
          <tr><td>📋 Planning</td><td>14 skills</td><td>Ideation, account research, discovery, pitch guidance, readiness review, PoC planning, demo scripts, regional configuration, SE leadership/coaching</td></tr>
          <tr><td>🔨 Building</td><td>15 skills</td><td>Demo org signup, end-to-end org planning, package recommendations, data enrichment, schema and metadata generation, UI layout, Lightning pages and apps</td></tr>
          <tr><td>🚀 Deployment</td><td>1 skill</td><td>Diagnose and auto-fix common Salesforce metadata deploy failures</td></tr>
          <tr><td>📝 Content</td><td>2 skills</td><td>Customer-facing Salesforce help docs, LinkedIn profile and outreach guidance</td></tr>
          <tr><td>🔁 Workflow</td><td>5 skills</td><td>Git commit/push, promoting to GitHub, org switching, dependency verification</td></tr>
          <tr><td>📚 Reference</td><td>2 skills</td><td>Internal terminology/acronym lookup, read-only org audit reports</td></tr>
        </table>`
      },
      {
        heading: "Demo Planning Skills",
        body: `<table>
          <tr><th>Skill</th><th>Description</th><th>Use When</th></tr>
          <tr><td><strong>brainstorming</strong></td><td>Structured ideation for underdefined demo, account, solution, or presentation work</td><td>Exploring options before committing to a plan</td></tr>
          <tr><td><strong>company-research</strong></td><td>Evidence-led company and account research with cited sources and demo implications</td><td>Preparing for discovery or account-specific demos</td></tr>
          <tr><td><strong>discovery-draper</strong></td><td>Discovery preparation using Decision, Reality, Actors, Pain, Evidence, and Risks</td><td>Preparing discovery or summarizing call notes</td></tr>
          <tr><td><strong>demo-localisation</strong></td><td>Regional demo configuration for different locales, currencies, and data conventions</td><td>Adapting demos for UK, EMEA, APAC regions</td></tr>
          <tr><td><strong>demo-story-advisor</strong></td><td>Customer-centric demo narrative structure, script templates, persona journeys</td><td>Creating compelling demo stories and scenarios</td></tr>
          <tr><td><strong>exec-ready-review</strong></td><td>Executive-readiness review and rewrite for briefings and talk tracks</td><td>Making content answer "so what" and "why now"</td></tr>
          <tr><td><strong>grill-me</strong></td><td>Interactive challenge prep with one difficult question at a time</td><td>Preparing for meetings, demos, reviews</td></tr>
          <tr><td><strong>pitch-advisor</strong></td><td>Pitch, presentation, deck, and Demo2Win guidance using Pop-Up Pitch</td><td>Executive briefings, slide reviews</td></tr>
          <tr><td><strong>poc-lifecycle</strong></td><td>Lightweight proof-of-concept lifecycle planning and closeout</td><td>Defining PoC success criteria, scope, risks</td></tr>
          <tr><td><strong>red-team-review</strong></td><td>Adversarial review for plans, demo strategies, PoC scopes</td><td>Finding risks, weak assumptions, objections</td></tr>
          <tr><td><strong>se-leadership-advisor</strong></td><td>SE leadership and coaching: 3+1 Rules, Trusted Advisor, Six Habits</td><td>New SE managers, coaching, performance reviews</td></tr>
          <tr><td><strong>engineering-leadership-advisor</strong></td><td>Leadership for demo-engineering teams: Three Ways, Slowification, Cagan's transformations</td><td>New EMs, sprint diagnosis, DevOps maturity</td></tr>
        </table>`
      },
      {
        heading: "Demo Building Skills",
        body: `<table>
          <tr><th>Skill</th><th>Description</th><th>Use When</th></tr>
          <tr><td><strong>get-demo-org</strong></td><td>QX demo org signup first, STORM fallback, pool-org branch, scratch org creation</td><td>Getting a new SDO/CDO/IDO demo org</td></tr>
          <tr><td><strong>org-builder</strong></td><td>End-to-end demo org provisioning orchestrator — discovery, recommendations, QX signup, project setup, brix, branding, metadata, data enrichment</td><td>Creating or resuming a full demo org build</td></tr>
          <tr><td><strong>brix-advisor</strong></td><td>BRIX package and feature discovery with recommendations</td><td>Analysing what's installed and what to leverage</td></tr>
          <tr><td><strong>demo-build-advisor</strong></td><td>Technical recommendations for building and extending demos</td><td>Deciding what to add or improve in demos</td></tr>
          <tr><td><strong>data-enrichment-customizer</strong></td><td>Org Customizer API for tailoring existing demo records from natural-language brief</td><td>Updating records for locale, customer story</td></tr>
          <tr><td><strong>metadata-generator</strong></td><td>Plans custom objects, fields, and tabs from a natural-language demo brief</td><td>Building a data model from scratch</td></tr>
          <tr><td><strong>layout-generator</strong></td><td>Generates record types, page layouts, and compact layouts per persona</td><td>After schema is built, UI needs to tell a story</td></tr>
          <tr><td><strong>flexipage-generator</strong></td><td>Builds Lightning Record Pages and App Pages with components and visibility rules</td><td>Lightning UI structure, related lists, highlights</td></tr>
          <tr><td><strong>lightning-app-generator</strong></td><td>Builds custom Lightning Apps — branded nav shell with tabs and utility bar</td><td>Demo needs its own app with branding</td></tr>
          <tr><td><strong>quick-action-generator</strong></td><td>Plans quick actions with action layouts and predefined values</td><td>Adding one-click demo-polish buttons</td></tr>
          <tr><td><strong>list-view-generator</strong></td><td>Plans persona-scoped list views</td><td>So the demo doesn't open to Recently Viewed</td></tr>
          <tr><td><strong>validation-rule-generator</strong></td><td>Plans light-touch validation rules that reinforce the demo narrative</td><td>Adding realistic data guardrails</td></tr>
          <tr><td><strong>picklist-generator</strong></td><td>Generates realistic, vertical-appropriate picklist values</td><td>Filling in picklist fields with industry values</td></tr>
          <tr><td><strong>help-text-writer</strong></td><td>Writes concise help text and descriptions for custom fields</td><td>Polishing a demo org with tooltips</td></tr>
        </table>`
      },
      {
        heading: "Usage Examples",
        body: `<div class="field-group"><div class="field-label">🏗️ End-to-End Demo Org Provisioning</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Get me a Simple Demo Org for ACME"<br>
"Build me a demo org for ACME University, Higher Ed UK"<br>
"Set up a demo org for a 30-min day-in-the-life demo"<br>
"Create a fresh demo org and connect it to a SF DX project"<br>
"Build me a demo org for ACME — I'll also need custom schema for loan applications"
</div></div>
<div class="field-group"><div class="field-label">🌍 Demo Localisation</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Set up my demo org for the UK market"<br>
"How do I configure German locale and currency?"<br>
"Change my demo to use Japanese locale"
</div></div>
<div class="field-group"><div class="field-label">📖 Demo Story Building</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Help me create a demo script for executives"<br>
"What's a good flow for a Service Cloud demo?"<br>
"Structure a demo for financial services"
</div></div>
<div class="field-group"><div class="field-label">🧬 Data Enrichment</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Make my demo data specific for manufacturing in the UK"<br>
"Enrich my Accounts and Contacts for a healthcare customer story"<br>
"Update Lauren Bailey and her associated records for UK manufacturing"
</div></div>
<div class="field-group"><div class="field-label">🗄️ Metadata Generation</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Generate metadata for a banking demo tracking loan applications"<br>
"Build me a data model for a claims management demo"<br>
"Spin up custom objects for an insurance demo"
</div></div>
<div class="field-group"><div class="field-label">🎤 Pitch & Presentation</div><div class="field-value" style="font-size:12px;line-height:1.8;">
"Build me a pop-up pitch for this account"<br>
"Create a 10-slide executive briefing"<br>
"Review my slide deck for demo crimes"<br>
"Apply Tell-Show-Tell to this live demo section"
</div></div>`
      },
      {
        heading: "Workflow & Deployment Skills",
        body: `<table>
          <tr><th>Skill</th><th>Description</th></tr>
          <tr><td><strong>git-commit</strong></td><td>Safe commit workflow with explicit staging and message approval</td></tr>
          <tr><td><strong>git-commit-push</strong></td><td>Safe commit-and-push workflow with branch verification</td></tr>
          <tr><td><strong>promote-to-github</strong></td><td>Promotes a local project to a new private sfdc-qbranch-emu GitHub repo</td></tr>
          <tr><td><strong>switching-org</strong></td><td>Switches the active Salesforce org for CLI work (QX-first, sf fallback)</td></tr>
          <tr><td><strong>dependency-checker</strong></td><td>Verifies the NextGen Demos toolchain and offers One-Stop Setup bootstrap</td></tr>
          <tr><td><strong>sfdx-deploy-doctor</strong></td><td>Diagnoses and auto-fixes common sf project deploy start metadata failures</td></tr>
        </table>`
      },
      {
        heading: "Prerequisites",
        body: `<ul>
          <li><strong>Node.js 18+</strong> — required for npx skills add</li>
          <li><strong>Claude Code</strong> (latest version) or <strong>Cursor</strong></li>
          <li><strong>Python 3.10+</strong> — for hooks, validation, and installer tooling</li>
          <li><strong>VPN access</strong> — for internal repository access</li>
          <li><strong>Salesforce CLI v2.x</strong> (sf command) — for org operations</li>
          <li><strong>Authenticated Salesforce Org</strong> — DevHub, Sandbox, or Scratch Org</li>
          <li><strong>Admin access</strong> — for org configuration tasks</li>
        </ul>`
      },
      {
        heading: "Support & Resources",
        body: `<table>
          <tr><th>Channel</th><th>Details</th></tr>
          <tr><td>Internal Slack</td><td>#nextgendemos-dev-external</td></tr>
          <tr><td>Repository</td><td>sfdc-qbranch-emu/nextgen-demos-ai-skills</td></tr>
          <tr><td>Owner</td><td>Stewart Anderson (stewart.anderson@salesforce.com)</td></tr>
          <tr><td>License</td><td>Apache-2.0</td></tr>
          <tr><td>Skills Standard</td><td>MIT Skills Standard</td></tr>
        </table>`
      }
    ]
  },
  "ai-rfp-drafting": {
    title: "RFP Response Drafting",
    subtitle: "AI-Assisted RFP Workflow",
    description: "Leverage Claude and Cursor to accelerate RFP responses — from requirement parsing to draft generation to peer review.",
    sections: [
      {
        heading: "Workflow Overview",
        body: `<table>
          <tr><th>Step</th><th>AI Action</th><th>Human Action</th></tr>
          <tr><td>1. Parse Requirements</td><td>Extract questions, categorize by topic, identify response library matches</td><td>Confirm categorization</td></tr>
          <tr><td>2. Draft Responses</td><td>Generate initial drafts from response library + context</td><td>Review accuracy, add specifics</td></tr>
          <tr><td>3. Compliance Check</td><td>Flag gaps, missing certifications, or hedged language</td><td>Resolve flags, approve language</td></tr>
          <tr><td>4. Peer Review</td><td>Suggest improvements, check consistency across sections</td><td>Final sign-off</td></tr>
        </table>`
      },
      {
        heading: "Prompt Templates",
        body: `<div class="field-group"><div class="field-label">Requirement Parsing</div><div class="field-value" style="font-family:monospace;font-size:11px;">Parse this RFP document. Extract each question or requirement as a row with: ID, category (Security/Platform/AI/Integration/Data), requirement text, and whether we have a standard response in our library.</div></div>
        <div class="field-group"><div class="field-label">Draft Generation</div><div class="field-value" style="font-family:monospace;font-size:11px;">Using our response library and the Salesforce Trust & Compliance documentation, draft a response for requirement [ID]. Tone: confident, specific, no hedging. Include relevant certifications and metrics.</div></div>`
      }
    ]
  },
  "ai-code-review": {
    title: "Code Review & POC Setup",
    subtitle: "AI-Powered Technical Acceleration",
    description: "Use AI coding tools to accelerate POC builds, code reviews, and technical validations in customer environments.",
    sections: [
      {
        heading: "Key Workflows",
        body: `<ul>
          <li><strong>POC Scaffolding:</strong> Generate Apex classes, LWC components, and Flow metadata from requirements</li>
          <li><strong>Code Review:</strong> AI reviews Apex for governor limits, security, and best practices</li>
          <li><strong>Test Generation:</strong> Auto-generate test classes with bulk data scenarios</li>
          <li><strong>Integration Mapping:</strong> Generate integration specs from API documentation</li>
        </ul>`
      }
    ]
  },
  "ai-customer-research": {
    title: "Customer Research & Prep",
    subtitle: "AI-Powered Account Intelligence",
    description: "Accelerate customer research and meeting prep using AI tools to synthesize public data, internal context, and industry insights.",
    sections: [
      {
        heading: "Research Workflow",
        body: `<ul>
          <li><strong>Company Profile:</strong> Industry, size, tech stack, recent news, strategic priorities</li>
          <li><strong>Stakeholder Mapping:</strong> Key personas, LinkedIn profiles, decision-making structure</li>
          <li><strong>Pain Point Hypothesis:</strong> Industry challenges mapped to Salesforce solutions</li>
          <li><strong>Competitive Intelligence:</strong> Current vendor landscape and displacement angles</li>
          <li><strong>Demo Tailoring:</strong> Recommended story, personas, and data for the demo</li>
        </ul>`
      }
    ]
  },
  "ai-content-gen": {
    title: "Content Generation",
    subtitle: "AI-Powered SE Content Creation",
    description: "Generate customer-facing content — executive summaries, follow-up emails, POC proposals, and technical documentation.",
    sections: [
      {
        heading: "Content Types",
        body: `<table>
          <tr><th>Type</th><th>Use Case</th><th>Tool</th></tr>
          <tr><td>Executive Summary</td><td>Post-meeting recap for C-suite</td><td>Claude</td></tr>
          <tr><td>POC Proposal</td><td>Scope, timeline, success criteria doc</td><td>Claude</td></tr>
          <tr><td>Technical Architecture</td><td>Solution diagram + narrative</td><td>Cursor + Claude</td></tr>
          <tr><td>Follow-Up Email</td><td>Personalized next-steps after demo</td><td>Claude</td></tr>
          <tr><td>Business Case</td><td>ROI model and value narrative</td><td>Claude</td></tr>
        </table>`
      }
    ]
  },
  "ai-cursor": {
    title: "Cursor (IDE)",
    subtitle: "AI-First Code Editor for SEs",
    description: "Cursor is our primary AI-powered IDE for demo building, POC development, and code-assisted workflows. Globally required Level 1–2 training.",
    sections: [
      {
        heading: "SE Use Cases",
        body: `<ul>
          <li><strong>Demo Builds:</strong> Generate Apex, LWC, and Flow metadata from natural language</li>
          <li><strong>POC Acceleration:</strong> Scaffold customer-specific solutions in minutes</li>
          <li><strong>Code Review:</strong> AI-powered review for governor limits and security</li>
          <li><strong>Data Scripts:</strong> Generate data loading scripts and enrichment routines</li>
        </ul>`
      },
      {
        heading: "Required Training",
        body: `<table>
          <tr><th>Level</th><th>Content</th><th>Status</th></tr>
          <tr><td>Level 1</td><td>Cursor Fundamentals — setup, basic prompting, file context</td><td>Q2 Globally Required</td></tr>
          <tr><td>Level 2</td><td>Cursor Advanced — multi-file edits, codebase context, MCP servers</td><td>Q2 Globally Required</td></tr>
        </table>`
      }
    ]
  },
  "ai-claude": {
    title: "Claude Code & Desktop",
    subtitle: "Anthropic's AI Assistant for SEs",
    description: "Claude Code (CLI) and Claude Desktop for SE workflows — RFP drafting, research, content generation, and code assistance. 30-user pilot with very positive feedback.",
    sections: [
      {
        heading: "SE Use Cases",
        body: `<ul>
          <li><strong>RFP Response:</strong> Draft responses from requirement parsing and response library</li>
          <li><strong>Customer Research:</strong> Synthesize account intelligence from multiple sources</li>
          <li><strong>Demo Scripts:</strong> Generate talk tracks and discovery questions</li>
          <li><strong>Code Assistance:</strong> CLI-native coding with full project context</li>
          <li><strong>Content Creation:</strong> Executive summaries, follow-ups, proposals</li>
        </ul>`
      },
      {
        heading: "Status",
        body: `<table>
          <tr><th>Product</th><th>Users</th><th>Status</th></tr>
          <tr><td>Claude Desktop</td><td>30 SE pilot</td><td>Very positive feedback, DET preparing rollout</td></tr>
          <tr><td>Claude Code (CLI)</td><td>Power users</td><td>Active, integrated with NextGen Demo Skills</td></tr>
          <tr><td>Claude Cowork</td><td>Under evaluation</td><td>Security concerns persist</td></tr>
        </table>`
      }
    ]
  },
  "ai-meshmesh": {
    title: "MeshMesh",
    subtitle: "AI Demo Data Platform",
    description: "MeshMesh generates realistic, industry-specific demo data for Salesforce orgs. 3-month extension signed, waitlist cleared.",
    sections: [
      {
        heading: "Capabilities",
        body: `<ul>
          <li>Generate industry-specific demo data (healthcare, financial services, manufacturing, etc.)</li>
          <li>Realistic names, addresses, and business data by locale</li>
          <li>Relationship mapping between records</li>
          <li>Bulk data generation for large-scale demos</li>
          <li>Salesforce-native deployment</li>
        </ul>`
      }
    ]
  },
  "ai-setup": {
    title: "One-Command Setup Script",
    subtitle: "NextGen Demos Toolchain Bootstrap",
    description: "Building one-command setup script that configures Claude or Cursor with recommended MCPs, Skills, and toolchain dependencies.",
    sections: [
      {
        heading: "What Gets Installed",
        body: `<ul>
          <li><strong>Salesforce CLI v2.x</strong> — sf command for org operations</li>
          <li><strong>QX CLI</strong> — Demo org signup and management</li>
          <li><strong>39 NextGen Demo Skills</strong> — AI skills for demo planning, building, deploying</li>
          <li><strong>SF Skills</strong> — Salesforce metadata XML generation</li>
          <li><strong>MCP Server Configuration</strong> — Pre-configured connections to internal tools</li>
          <li><strong>GitHub EMU Access</strong> — sfdc-qbranch-emu org access for repos and assets</li>
        </ul>`
      },
      {
        heading: "Installation",
        body: `<div class="field-group"><div class="field-value" style="font-family:monospace;font-size:12px;"># One-Stop Setup (VPN required)<br>curl -sSL https://internal.sfdc.net/nextgen-demos/setup.sh | bash<br><br># Or manual install<br>npx skills add sfdc-qbranch-emu/nextgen-demos-ai-skills --all<br>npx skills add forcedotcom/sf-skills --all</div></div>`
      }
    ]
  },
  "ai-mcp": {
    title: "MCP Server Configuration",
    subtitle: "Model Context Protocol for SE Tools",
    description: "Pre-configured MCP servers that connect your AI coding agent to Salesforce orgs, QX, BRIX catalog, and internal documentation.",
    sections: [
      {
        heading: "Available MCP Servers",
        body: `<table>
          <tr><th>Server</th><th>Purpose</th></tr>
          <tr><td>Salesforce Org</td><td>Query/deploy metadata, inspect records, run SOQL</td></tr>
          <tr><td>QX</td><td>Demo org signup, feature search, pool org access</td></tr>
          <tr><td>BRIX Catalog</td><td>Package discovery, recommendations, installation</td></tr>
          <tr><td>Internal Docs</td><td>Search internal documentation and playbooks</td></tr>
        </table>`
      }
    ]
  },
  "ai-github": {
    title: "GitHub EMU Access",
    subtitle: "sfdc-qbranch-emu Organization",
    description: "Every seller enabled with access to our GitHub EMU account to create repos, reuse assets, and share demo builds across the business.",
    sections: [
      {
        heading: "What You Get",
        body: `<ul>
          <li>Create private repos for demo projects</li>
          <li>Access shared demo assets and templates</li>
          <li>Collaborate across OUs on demo builds</li>
          <li>Version control for customer-specific configurations</li>
          <li>Integration with promote-to-github skill for one-command repo creation</li>
        </ul>`
      }
    ]
  },
  "ai-levels": {
    title: "AI Levels 1–2 (Required)",
    subtitle: "Q2 Globally Required Learning",
    description: "Cursor Levels 1–2 and Claude Levels 1–2 are globally required for all Solutions Engineers in Q2 FY27.",
    sections: [
      {
        heading: "Required Courses",
        body: `<table>
          <tr><th>Course</th><th>Level</th><th>Duration</th><th>Deadline</th></tr>
          <tr><td>Cursor Fundamentals</td><td>Level 1</td><td>45 min</td><td>End of Q2</td></tr>
          <tr><td>Cursor Advanced</td><td>Level 2</td><td>60 min</td><td>End of Q2</td></tr>
          <tr><td>Claude Fundamentals</td><td>Level 1</td><td>30 min</td><td>End of Q2</td></tr>
          <tr><td>Claude for SEs</td><td>Level 2</td><td>45 min</td><td>End of Q2</td></tr>
        </table>`
      },
      {
        heading: "Measurement Evolution",
        body: `<ul>
          <li><strong>Phase 1 (Current):</strong> Course completion tracking</li>
          <li><strong>Phase 2:</strong> Token usage and active adoption metrics</li>
          <li><strong>Phase 3:</strong> NNAOV/CCR uplift correlation</li>
        </ul>`
      }
    ]
  },
  "ai-power-users": {
    title: "Power User Community",
    subtitle: "Solutions AI Tool Power Users",
    description: "Community of Solutions AI Tool Power Users (highest token consumers) who share best practices and provide input and feedback on AI tools path forward.",
    sections: [
      {
        heading: "Community Purpose",
        body: `<ul>
          <li>Share best practices and novel AI workflows</li>
          <li>Provide input and feedback to CoE on tool investments</li>
          <li>Beta test new tools and features before broad rollout</li>
          <li>Peer mentoring for AI adoption laggards</li>
          <li>Monthly "How I AI" showcase contributions</li>
        </ul>`
      },
      {
        heading: "Membership Criteria",
        body: `<ul>
          <li>Top 10% of token consumers across AI tools</li>
          <li>Active in #ai-power-users Slack channel</li>
          <li>Willing to share workflows and mentor others</li>
          <li>Sponsors: Michelle Ng, Courtney Weiner</li>
        </ul>`
      }
    ]
  }
};
