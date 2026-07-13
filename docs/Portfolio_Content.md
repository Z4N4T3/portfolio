# Portfolio Content — Experience Index & Job Summary Pages

Content mapped from `Jurgen_Quintanilla_CV.pdf` into the two page templates provided
(`Experience_index_proto.html` and `Job_Summary_proto.html`). Four work experiences from
the CV → four rows on the Index page, each linking to its own Job Summary page.

---

## 1. EXPERIENCE INDEX PAGE (`/index`)

Header: **CHANGELOG** · `SYS.V.1.0`

Each row = one job. Fields match the mockup's structure: `STATUS TAG | TITLE | COMPANY | CATEGORY TAG | YEARS | VERSION`.

| Status  | Title                                          | Company                     | Category Tag  | Years          | Version |
|---------|-------------------------------------------------|------------------------------|----------------|----------------|---------|
| DISPATCH| Systems Administrator & Integration Specialist  | SG Brands (Temp Contract)   | INTEGRATION    | 2026 (Apr–Jun) | V.04    |
| DISPATCH| IT Operations Specialist                        | Ottepolo Group               | CLOUD_OPS      | 2025–Present   | V.03    |
| EDIT    | IT Support Technician                           | OCLINICALS                   | L1_SUPPORT     | 2023–2024      | V.02    |
| CREATED | Network Care Specialist                         | IBEX S.A. (Toast, Inc.)      | NETWORK_CARE   | 2022–2023      | V.01    |

**Status tag logic:**
- `DISPATCH` — Ottepolo Group is the current/active role (Jul 2025–Present). SG Brands also gets `DISPATCH` since it's the most recently completed engagement.
- `EDIT` — OCLINICALS, a completed role representing an update/iteration in his skillset.
- `CREATED` — IBEX, the origin/first professional entry (genesis record).

Rows should link out to their respective Job Summary page. Order: reverse-chronological (most recent first), matching CV order.

*(Optional footer button "LOAD MORE DATA" can be repurposed as a link to Education/Certifications if you want a 5th "entry" — see note at bottom of this doc.)*

---

## 2. JOB SUMMARY PAGES (`/job/:id`)

Each of the 4 roles gets its own page using the detail-view template: title header, description body, and a metadata sidebar.

---

### 2.1 Systems Administrator & Integration Specialist — SG Brands

**Header:** Systems Administrator & Integration Specialist
**Sub-label:** `SG BRANDS · TEMP CONTRACT · UPDATED — APR 2026`

**Description body:**

Brought on as a short-term technical contractor to support SG Brands' Marketing team, focusing
on reducing manual overhead through process improvements and hands-on technical guidance.

Designed and maintained automated integrations using Zapier and Make (Integromat) to streamline
lead-capture pipelines and keep CRM data synchronized accurately and in real time across systems.

Also handled backend operations across the company's broader tech stack — administering Google
Workspace, provisioning user access, and maintaining platform infrastructure.

**Metadata sidebar:**
| Field | Value |
|---|---|
| COMPANY | SG Brands |
| ROLE TYPE | Temporary Contract |
| LOCATION | Remote |
| DURATION | Apr 2026 – Jun 2026 |
| DEPARTMENT | Marketing / IT Operations |
| KEY TOOLS | Zapier, Make (Integromat), Google Workspace |

**References / Related section:** Automation & Integration, CRM Sync, Workflow Optimization

---

### 2.2 IT Operations Specialist — Ottepolo Group

**Header:** IT Operations Specialist
**Sub-label:** `OTTEPOLO GROUP · FULL-TIME · ACTIVE`

**Description body:**

Manages and monitors IT infrastructure across hybrid cloud environments (Azure and AWS) —
including VPNs, virtual machines, VPCs, database backups, and cloud migrations — keeping
production systems highly available, performant, and secure.

Administers AWS network infrastructure for production, configuring subnets, firewalls, security
groups, and ACLs to enforce segmentation and access control. Also manages QuickBooks Desktop and
Online (user administration, server maintenance, and financial process automation) and supports
Dial/VoIP services to sustain call center performance.

Owns identity and access management across Google Workspace, Zoho Suite, and Slack, and delivers
end-user IT support, tracking and prioritizing tickets through Jira.

**Metadata sidebar:**
| Field | Value |
|---|---|
| COMPANY | Ottepolo Group |
| ROLE TYPE | Full-Time |
| LOCATION | Managua, Nicaragua (Remote Infrastructure Support) |
| DURATION | Jul 2025 – Present |
| DEPARTMENT | IT Operations |
| KEY TOOLS | Azure, AWS, QuickBooks, Jira, Google Workspace, Zoho, Slack |

**References / Related section:** Hybrid Cloud Administration, Network Segmentation (AWS), IAM, VoIP Support

---

### 2.3 IT Support Technician — OCLINICALS

**Header:** IT Support Technician
**Sub-label:** `OCLINICALS · FULL-TIME · NOV 2023 – DEC 2024`

**Description body:**

Provided L1 remote support for Windows-based environments, resolving software, hardware, and
connectivity issues for a fully distributed workforce.

Configured and deployed essential tools — VPNs, CRM systems, and DialPad — for remote staff
across multiple locations, and managed support tickets and user accounts (creation, permission
updates, deactivation) across Windows Active Directory and Google Workspace.

Worked cross-functionally with internal teams to identify and resolve process inefficiencies
through proper tech deployment and support.

**Metadata sidebar:**
| Field | Value |
|---|---|
| COMPANY | OCLINICALS |
| ROLE TYPE | Full-Time |
| LOCATION | Remote (Distributed Workforce) |
| DURATION | Nov 2023 – Dec 2024 |
| DEPARTMENT | IT Support |
| KEY TOOLS | Active Directory, Google Workspace, VPN, DialPad, CRM |

**References / Related section:** Remote Support (L1), Account & Access Management, Tool Deployment

---

### 2.4 Network Care Specialist — IBEX S.A. (Toast, Inc.)

**Header:** Network Care Specialist
**Sub-label:** `IBEX S.A. — TOAST, INC. · FULL-TIME · JUL 2022 – JUL 2023`

**Description body:**

Delivered technical support for POS systems, network devices, and hardware via voice and chat,
minimizing downtime for restaurant operations across North America.

Diagnosed and resolved networking issues using Cisco Meraki, UniFi Networks, and a range of
networking hardware including routers, access points, and switches. Collaborated cross-functionally
to escalate critical incidents and improve support documentation and workflows.

Recognized as **Top Performer – Networking Specialist of the Month (May 2023)** for exceptional
problem-solving and customer satisfaction.

**Metadata sidebar:**
| Field | Value |
|---|---|
| COMPANY | IBEX S.A. (Toast, Inc. account) |
| ROLE TYPE | Full-Time |
| LOCATION | Managua, Nicaragua (Call Center) |
| DURATION | Jul 2022 – Jul 2023 |
| DEPARTMENT | Network / Technical Support |
| KEY TOOLS | Cisco Meraki, UniFi Networks, POS Hardware |
| ACHIEVEMENT | Top Performer – Networking Specialist of the Month (May 2023) |

**References / Related section:** POS Networking, Cisco Meraki/UniFi, Escalation Management

---

## Notes / Suggestions

- **"Apply for Position" button:** doesn't apply to a portfolio — swap for a **"View Résumé (PDF)"** or **"Contact Jurgen"** CTA on each Job Summary page.
- **Header image panel:** repurpose for a role-relevant icon/graphic (cloud, network, POS, automation) instead of the mockup's character illustration.
- **Education entry:** if you want a 5th Index row, add:
  `CREATED | Systems Engineering Degree | Universidad Nacional Politécnica | EDUCATION | 2020–2025 | V.00`
  with its own summary covering the POS system capstone project, peer mentorship, and Computer Lab Assistant work.
- **Skills page (not requested here):** the CV's Skills block (Microsoft, Networking, Cloud, Tools, Certifications) would map well to the sidebar nav's **CATALOGUE** page if you build that next.
