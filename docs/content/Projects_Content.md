# Portfolio Content — Projects Pages

Separate page family from Career (Experience Index / Job Summary). Jobs answer "where did you
work and what did you own?" — Projects answer "what did you build and how does it work?" A
project can be *linked back to* a job (e.g. "built while at Ottepolo Group") without being
*structured as* one.

---

## 1. PROJECT INDEX PAGE (`/projects`)

Header: **BUILD LOG** · `SYS.V.1.0`

Columns: `STATUS | TITLE | PLATFORM | CATEGORY TAG | YEAR | VERSION`

| Status | Title                          | Platform  | Category Tag | Year      | Version |
|--------|--------------------------------|-----------|---------------|-----------|---------|
| LIVE   | QuickBooks Automation Pipeline | Pipedream | AUTOMATION    | 2025–2026 | P.01    |

(Add future projects — e.g. NicaPOS, Supabase schema work, the cyber cafe network build — as
additional rows here, each with its own detail page.)

---

## 2. PROJECT DETAIL PAGE (`/project/:id`) — template

Distinct layout from Job Summary: instead of a Company/Role/Duration sidebar, use a build-spec
sidebar centered on **what it's made of**, plus a body structured as **problem → solution →
architecture** rather than a narrative of responsibilities.

**Body structure:**
1. **Overview** — what the project does and why it exists (1 short paragraph)
2. **How it works** — architecture / pipeline breakdown (numbered steps or workflow cards)
3. **Built with** — sidebar, not prose

**Sidebar fields (project-specific, no job fields like Company/Role Type/Department):**
| Field | Description |
|---|---|
| PLATFORM | Where the automation/app runs (e.g. Pipedream) |
| TECH STACK | Languages, libraries, frameworks used to build the logic |
| API INTEGRATIONS | External services the project connects to |
| CATEGORY | e.g. Automation, Web App, Database Design |
| STATUS | LIVE / ARCHIVED / IN PROGRESS |
| CONTEXT | Optional soft link back to the related job, e.g. "Built while at Ottepolo Group" — kept secondary, not the headline field |

---

## 3. QuickBooks Automation Pipeline — detail content

**Header:** QuickBooks Automation Pipeline
**Sub-label:** `PIPEDREAM · AUTOMATION · LIVE`

**Overview:**

A suite of interconnected Pipedream automations that streamline billing and invoicing by pulling
charge data from multiple sources — ShipHero shipping fees, Zoho cost reports, and manually
uploaded CSVs — and syncing it automatically into QuickBooks Online (QBO) as new or updated
invoices.

**How it works:**

The system triggers through a mix of scheduled jobs, Google Drive file events, and inbound email
attachments. Each workflow parses and groups line items, maps them to the correct QBO products
and services, applies any required surcharge or adjustment logic, and pushes the result to QBO
through its API — closing the loop with automated confirmation emails.

*Core pipeline (3-stage sequential flow):*
1. **Automated Billing Information — Part 1**: authenticates with ShipHero, pulls recent bills
   and charges, filters relevant data, and exports it to CSV in a shared Google Drive folder.
2. **Automated Billing Information — Part 2**: picks up the new CSV, groups charges by customer,
   maps ShipHero fee types to QBO products, calculates weight surcharges, and generates the QBO
   invoice — notifying by email once created.
3. **Automated Zoho Invoice Update**: watches for an inbound email with a Zoho CSV attachment,
   extracts costs, admin time, and additional fees, and appends them as new lines on the matching
   QBO invoice.

*Supplemental workflows (targeted, single-purpose automations):*
- **Invoice Integration** — a standalone version of the Part 2 flow for general invoice
  generation, without the notification step.
- **FBA Charges** — parses Fulfillment by Amazon cost CSVs and appends them directly to QBO.
- **Adjustment Charges** — parses billing-adjustment CSVs and appends the adjustment lines to QBO.

**Sidebar:**
| Field | Value |
|---|---|
| PLATFORM | Pipedream |
| TECH STACK | GraphQL, Node.js, Axios |
| AI TOOLING | Claude (AI-assisted data mapping) |
| API INTEGRATIONS | ShipHero, QuickBooks Online, Google Drive, Gmail, Zoho |
| CATEGORY | Billing Automation / Systems Integration |
| STATUS | LIVE |
| WORKFLOWS | 6 (3 core + 3 supplemental) |
| CONTEXT | Built while at Ottepolo Group |

**References / Related section:** Multi-Source Data Sync, Invoice Automation, API Orchestration
