import './index.css';

// Experiences Dataset
const EXPERIENCES = [
  {
    id: "exp-1",
    action: "DISPATCH",
    role: "Systems Administrator & Integration Specialist",
    company: "SG Brands",
    department: "Marketing / IT Operations",
    location: "Remote",
    duration: "Apr 2026 – Jun 2026",
    postedDate: "2026",
    reportingTo: "N/A",
    roleType: "Temporary Contract",
    points: 15,
    updatedDaysAgo: 10,
    version: "V.04",
    tag: "INTEGRATION",
    icon: "integration_instructions",
    description: "Brought on as a short-term technical contractor to support SG Brands' Marketing team, focusing on reducing manual overhead through process improvements and hands-on technical guidance.<br><br>Designed and maintained automated integrations using Zapier and Make (Integromat) to streamline lead-capture pipelines and keep CRM data synchronized accurately and in real time across systems.<br><br>Also handled backend operations across the company's broader tech stack — administering Google Workspace, provisioning user access, and maintaining platform infrastructure.",
    references: [
      "Automation & Integration",
      "CRM Sync",
      "Workflow Optimization"
    ],
    keyTools: "Zapier, Make (Integromat), Google Workspace"
  },
  {
    id: "exp-2",
    action: "DISPATCH",
    role: "IT Operations Specialist",
    company: "Ottepolo Group",
    department: "IT Operations",
    location: "Managua, Nicaragua (Remote Support)",
    duration: "Jul 2025 – Present",
    postedDate: "2025",
    reportingTo: "N/A",
    roleType: "Full-Time",
    points: 42,
    updatedDaysAgo: 2,
    version: "V.03",
    tag: "CLOUD_OPS",
    icon: "cloud",
    description: "Manages and monitors IT infrastructure across hybrid cloud environments (Azure and AWS) — including VPNs, virtual machines, VPCs, database backups, and cloud migrations — keeping production systems highly available, performant, and secure.<br><br>Administers AWS network infrastructure for production, configuring subnets, firewalls, security groups, and ACLs to enforce segmentation and access control. Also manages QuickBooks Desktop and Online (user administration, server maintenance, and financial process automation) and supports Dial/VoIP services to sustain call center performance.<br><br>Owns identity and access management across Google Workspace, Zoho Suite, and Slack, and delivers end-user IT support, tracking and prioritizing tickets through Jira.",
    references: [
      "Hybrid Cloud Administration",
      "Network Segmentation (AWS)",
      "IAM",
      "VoIP Support"
    ],
    keyTools: "Azure, AWS, QuickBooks, Jira, Google Workspace, Zoho, Slack"
  },
  {
    id: "exp-3",
    action: "EDIT",
    role: "IT Support Technician",
    company: "OCLINICALS",
    department: "IT Support",
    location: "Remote (Distributed Workforce)",
    duration: "Nov 2023 – Dec 2024",
    postedDate: "2023",
    reportingTo: "N/A",
    roleType: "Full-Time",
    points: 24,
    updatedDaysAgo: 200,
    version: "V.02",
    tag: "L1_SUPPORT",
    icon: "support_agent",
    description: "Provided L1 remote support for Windows-based environments, resolving software, hardware, and connectivity issues for a fully distributed workforce.<br><br>Configured and deployed essential tools — VPNs, CRM systems, and DialPad — for remote staff across multiple locations, and managed support tickets and user accounts (creation, permission updates, deactivation) across Windows Active Directory and Google Workspace.<br><br>Worked cross-functionally with internal teams to identify and resolve process inefficiencies through proper tech deployment and support.",
    references: [
      "Remote Support (L1)",
      "Account & Access Management",
      "Tool Deployment"
    ],
    keyTools: "Active Directory, Google Workspace, VPN, DialPad, CRM"
  },
  {
    id: "exp-4",
    action: "CREATED",
    role: "Network Care Specialist",
    company: "IBEX S.A. (Toast, Inc.)",
    department: "Network / Technical Support",
    location: "Managua, Nicaragua (Call Center)",
    duration: "Jul 2022 – Jul 2023",
    postedDate: "2022",
    reportingTo: "N/A",
    roleType: "Full-Time",
    points: 50,
    updatedDaysAgo: 450,
    version: "V.01",
    tag: "NETWORK_CARE",
    icon: "router",
    description: "Delivered technical support for POS systems, network devices, and hardware via voice and chat, minimizing downtime for restaurant operations across North America.<br><br>Diagnosed and resolved networking issues using Cisco Meraki, UniFi Networks, and a range of networking hardware including routers, access points, and switches. Collaborated cross-functionally to escalate critical incidents and improve support documentation and workflows.<br><br>Recognized as <strong>Top Performer – Networking Specialist of the Month (May 2023)</strong> for exceptional problem-solving and customer satisfaction.",
    references: [
      "POS Networking",
      "Cisco Meraki/UniFi",
      "Escalation Management"
    ],
    keyTools: "Cisco Meraki, UniFi Networks, POS Hardware",
    achievement: "Top Performer – Networking Specialist of the Month (May 2023)"
  },
  {
    id: "exp-5",
    action: "CREATED",
    role: "Systems Engineering Degree",
    company: "Universidad Nacional Politécnica",
    department: "EDUCATION",
    location: "Managua, Nicaragua",
    duration: "2020 – 2025",
    postedDate: "2020",
    reportingTo: "N/A",
    roleType: "Education",
    points: 100,
    updatedDaysAgo: 1000,
    version: "V.00",
    tag: "EDUCATION",
    icon: "school",
    description: "Completed a comprehensive Systems Engineering degree program, building a strong foundation in software development, networking, and systems administration.<br><br>Served as a Computer Lab Assistant and peer mentor, providing technical guidance to students and maintaining lab infrastructure.<br><br>Completed a POS system capstone project, integrating point-of-sale hardware with custom software to streamline retail operations.",
    references: [
      "Systems Engineering",
      "POS Capstone Project",
      "Peer Mentorship"
    ],
    keyTools: "Networking, Software Development, Tech Support"
  }
];

// Projects Dataset
const PROJECTS = [
  {
    id: "proj-1",
    status: "ACTIVE",
    name: "QuickBooks Automation Pipeline",
    type: "AUTOMATION",
    tech: "GraphQL · Node.js · Axios",
    year: "2025–2026",
    tag: "INTERNAL",
    version: "P.01",
    role: "Automation Engineer",
    client: "Ottepolo Group",
    stack: "GraphQL / Node.js / Axios",
    repository: "N/A",
    liveUrl: "N/A",
    image: "",
    icon: "conversion_path",
    sublabel: "PIPEDREAM · AUTOMATION · LIVE",
    platform: "Pipedream",
    techStack: "GraphQL, Node.js, Axios",
    aiTooling: "Claude (AI-assisted data mapping)",
    apiIntegrations: "ShipHero, QuickBooks Online, Google Drive, Gmail, Zoho",
    category: "Billing Automation / Systems Integration",
    workflows: 6,
    context: "Built while at Ottepolo Group",
    overview: [
      "A suite of interconnected Pipedream automations that streamline billing and invoicing by pulling charge data from multiple sources — ShipHero shipping fees, Zoho cost reports, and manually uploaded CSVs — and syncing it automatically into QuickBooks Online (QBO) as new or updated invoices.",
      "The system triggers through a mix of scheduled jobs, Google Drive file events, and inbound email attachments. Each workflow parses and groups line items, maps them to the correct QBO products and services, applies any required surcharge or adjustment logic, and pushes the result to QBO through its API — closing the loop with automated confirmation emails."
    ],
    howItWorks: {
      core: [
        {
          seq: "SEQ_01",
          title: "ShipHero Data Capture",
          description: "Authenticates with ShipHero, pulls recent bills and charges, filters relevant data, and exports it to CSV in a shared Google Drive folder."
        },
        {
          seq: "SEQ_02",
          title: "QBO Invoice Generation",
          description: "Picks up the new CSV, groups charges by customer, maps ShipHero fee types to QBO products, calculates weight surcharges, and generates the QBO invoice — notifying by email once created."
        },
        {
          seq: "SEQ_03",
          title: "Zoho Invoice Append",
          description: "Watches for an inbound email with a Zoho CSV attachment, extracts costs, admin time, and additional fees, and appends them as new lines on the matching QBO invoice."
        }
      ],
      supplemental: [
        { name: "Invoice Integration", description: "A standalone version of the Part 2 flow for general invoice generation, without the notification step." },
        { name: "FBA Charges", description: "Parses Fulfillment by Amazon cost CSVs and appends them directly to QBO." },
        { name: "Adjustment Charges", description: "Parses billing-adjustment CSVs and appends the adjustment lines to QBO." }
      ]
    },
    description: "A suite of interconnected Pipedream automations that streamline billing and invoicing by pulling charge data from multiple sources — ShipHero shipping fees, Zoho cost reports, and manually uploaded CSVs — and syncing it automatically into QuickBooks Online (QBO) as new or updated invoices.",
    references: [
      "Multi-Source Data Sync",
      "Invoice Automation",
      "API Orchestration"
    ]
  },
  {
    id: "proj-2",
    status: "SHIPPED",
    name: "Stitch Token Pipeline",
    type: "TOOLING",
    tech: "Python · MCP · JSON",
    year: "2025",
    tag: "INTERNAL",
    version: "V 2.4",
    role: "Systems Architect",
    client: "Google / Stitch Team",
    stack: "Python / REST / MCP",
    repository: "https://github.com/jquint/stitch-token-pipeline",
    liveUrl: "https://stitch.google.com/docs/tokens",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8a4Tu7Me48DiOipk6SWgojrn0PchdbO2teS3XBIeLT3TSAQfPVmsWrVvff9OTKVxJFdsRxjq9lWoOakRDJ5qvh07K6AYd7d75V27qST5L1HcvqfyjkPs3U7aZCBjBEavhgHYZGw3lrsbCUX6g5YXkPfTAuNyxOMaGF0KXQKxKVDHNIPhQT78oUQIhHyhuH5MF18_bLvkxWWuKkUnRmHe4sf5qjiJkqk-AV3uv29ij54G9Q8K8U9gh4jJx93cHhfRRX8tomy_V8WBE",
    description: "Automated design token extraction and transformation pipeline connecting Figma sources to production Tailwind/CSS-in-JS configs via the Stitch MCP API. Reduced design-to-code handoff from 3 days to under 20 minutes. Handles semantic layering, dark mode variants, and multi-brand token scoping.",
    references: [
      "https://stitch.google.com/docs/api",
      "https://tokens.studio"
    ]
  },
  {
    id: "proj-3",
    status: "WIP",
    name: "ERP Tornillo Flojo",
    type: "WEB APP",
    tech: "Next.js · Supabase · Tailwind",
    year: "2024",
    tag: "CLIENT",
    version: "V 0.8",
    role: "Full-Stack Developer",
    client: "El Tornillo Flojo, Nicaragua",
    stack: "Next.js / Supabase / TailwindCSS",
    repository: "https://github.com/jquint/tornillo-erp",
    liveUrl: "https://erp.tornilloflojo.com",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8a4Tu7Me48DiOipk6SWgojrn0PchdbO2teS3XBIeLT3TSAQfPVmsWrVvff9OTKVxJFdsRxjq9lWoOakRDJ5qvh07K6AYd7d75V27qST5L1HcvqfyjkPs3U7aZCBjBEavhgHYZGw3lrsbCUX6g5YXkPfTAuNyxOMaGF0KXQKxKVDHNIPhQT78oUQIhHyhuH5MF18_bLvkxWWuKkUnRmHe4sf5qjiJkqk-AV3uv29ij54G9Q8K8U9gh4jJx93cHhfRRX8tomy_V8WBE",
    description: "Full-featured inventory and POS management ERP for a hardware retail business in Granada, Nicaragua. Built on the Granada Colonial Modern design system. Features real-time stock tracking, multi-location warehouse management, supplier purchase orders, and a POS touchscreen interface optimized for busy retail environments.",
    references: [
      "https://supabase.com",
      "https://nextjs.org"
    ]
  },
  {
    id: "proj-4",
    status: "SHIPPED",
    name: "Chiropractic Booking Quiz",
    type: "WEB APP",
    tech: "React · CSS Modules",
    year: "2024",
    tag: "CLIENT",
    version: "V 1.2",
    role: "Frontend Developer",
    client: "Private Clinic",
    stack: "React / CSS Modules / Vite",
    repository: "https://github.com/jquint/chiro-booking",
    liveUrl: "https://booking.chiro-clinic.com",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8a4Tu7Me48DiOipk6SWgojrn0PchdbO2teS3XBIeLT3TSAQfPVmsWrVvff9OTKVxJFdsRxjq9lWoOakRDJ5qvh07K6AYd7d75V27qST5L1HcvqfyjkPs3U7aZCBjBEavhgHYZGw3lrsbCUX6g5YXkPfTAuNyxOMaGF0KXQKxKVDHNIPhQT78oUQIhHyhuH5MF18_bLvkxWWuKkUnRmHe4sf5qjiJkqk-AV3uv29ij54G9Q8K8U9gh4jJx93cHhfRRX8tomy_V8WBE",
    description: "Interactive patient intake and appointment booking quiz for a chiropractic clinic. Built using the Serene Alignment design system from Google Stitch. Multi-step form with conditional logic routes patients to the correct specialist type based on their answers. Integrated with a calendar booking API.",
    references: [
      "https://cal.com",
      "https://react.dev"
    ]
  },
  {
    id: "proj-5",
    status: "ARCHIVED",
    name: "Airbnb Search Redesign",
    type: "DESIGN",
    tech: "Figma · Prototyping",
    year: "2020",
    tag: "INTERNAL",
    version: "V 3.1",
    role: "Lead UX Designer",
    client: "Airbnb",
    stack: "Figma / A/B Testing",
    repository: "N/A",
    liveUrl: "https://airbnb.design",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8a4Tu7Me48DiOipk6SWgojrn0PchdbO2teS3XBIeLT3TSAQfPVmsWrVvff9OTKVxJFdsRxjq9lWoOakRDJ5qvh07K6AYd7d75V27qST5L1HcvqfyjkPs3U7aZCBjBEavhgHYZGw3lrsbCUX6g5YXkPfTAuNyxOMaGF0KXQKxKVDHNIPhQT78oUQIhHyhuH5MF18_bLvkxWWuKkUnRmHe4sf5qjiJkqk-AV3uv29ij54G9Q8K8U9gh4jJx93cHhfRRX8tomy_V8WBE",
    description: "End-to-end redesign of the Airbnb global search experience for web and native mobile. Led a team of 4 designers through research, wireframing, high-fidelity Figma prototyping, and A/B test rollout. Final design improved booking conversion rates by 4.2% globally.",
    references: [
      "https://airbnb.design/search-redesign",
      "https://airbnb.com/release-notes"
    ]
  }
];

// Catalogue Dataset — Automation Diagrams
const CATALOGUE_DATA = [
  {
    id: "cat-1",
    name: "BILLING_PT1",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "SHIPHERO / DATA CAPTURE",
    image: "",
    description: "This automation triggers on a schedule or event, fetches billing information from ShipHero, filters charges, and uploads the data as CSVs to Google Drive.",
    mermaidCode: `graph TD
    Trigger(["Trigger"]) --> Access["Access: Authenticate with ShipHero"]
    Access --> Billing_Information["Billing Information: Fetch bills"]
    Billing_Information --> Filter_Charges["Filter Charges & List URLs"]
    Filter_Charges --> Download_Csv["Download CSV: Upload files to Google Drive"]
    Download_Csv -.-> Send_Email(["Send Email Notification: Disabled"])`
  },
  {
    id: "cat-2",
    name: "BILLING_PT2",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "QBO / INVOICE CREATION",
    image: "",
    description: "This automation picks up the CSVs uploaded to Google Drive, processes the charges, maps them to QuickBooks services, calculates surcharges, and generates the QuickBooks invoice.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Google Drive Event"]) --> get_file_by_id["Get File by ID"]
    get_file_by_id --> download_file["Download File to /tmp/input.csv"]
    download_file --> parse_csv["Parse CSV"]
    parse_csv --> Extract_customer_module["Extract Customer Name"]
    Extract_customer_module --> Group_charges["Group Charges"]
    Group_charges --> Fee_Type_To_Product_Service["Map Fee Types to QBO Products/Services"]
    Fee_Type_To_Product_Service --> Delay["Delay"]
    Delay --> Validate_Filter_ItemRefs["Validate & Filter ItemRefs"]
    Validate_Filter_ItemRefs --> Search_customers["Search QBO Customers"]
    Search_customers --> Format_invoice_payload["Format Invoice Payload"]
    Format_invoice_payload --> Calculate_Weight_Surcharge["Calculate Weight Surcharge"]
    Calculate_Weight_Surcharge --> Invoice["Create QBO Invoice"]
    Invoice --> Email["Send Email Notification: Invoice Created"]`
  },
  {
    id: "cat-3",
    name: "INVOICE_INT",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "QBO / STANDALONE INVOICE",
    image: "",
    description: "Similar to Part 2, this workflow integrates invoices based on Google Drive file events but doesn't include the final email notification step.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Google Drive Event"]) --> get_file_by_id["Get File by ID"]
    get_file_by_id --> download_file["Download File to /tmp/input.csv"]
    download_file --> parse_csv["Parse CSV"]
    parse_csv --> Extract_customer_module["Extract Customer Name"]
    Extract_customer_module --> Group_charges["Group Charges"]
    Group_charges --> Fee_Type_To_Product_Service["Map Fee Types to QBO Products/Services"]
    Fee_Type_To_Product_Service --> Delay["Delay"]
    Delay --> Validate_Filter_ItemRefs["Validate & Filter ItemRefs"]
    Validate_Filter_ItemRefs --> Search_customers["Search QBO Customers"]
    Search_customers --> Format_invoice_payload["Format Invoice Payload"]
    Format_invoice_payload --> Calculate_Weight_Surcharge["Calculate Weight Surcharge"]
    Calculate_Weight_Surcharge --> Invoice["Create QBO Invoice"]`
  },
  {
    id: "cat-4",
    name: "FBA_CHARGES",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "AMAZON FBA / QBO APPEND",
    image: "",
    description: "Downloads a CSV of FBA charges from Google Drive, calculates charges, and appends FBA lines to QuickBooks.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Google Drive Event"]) --> get_file_by_id["Get File by ID"]
    get_file_by_id --> download_file["Download File to /tmp/input.csv"]
    download_file --> Download_and_Parse_CSV["Parse CSV"]
    Download_and_Parse_CSV --> Calculate_Charges["Calculate Charges"]
    Calculate_Charges --> Append_FBA_Lines["Append FBA Lines to QBO"]`
  },
  {
    id: "cat-5",
    name: "ADJ_CHARGES",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "ADJUSTMENTS / QBO APPEND",
    image: "",
    description: "Processes an adjustments CSV and appends the adjustment lines to QuickBooks.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Google Drive Event"]) --> get_file_by_id["Get File by ID"]
    get_file_by_id --> download_file["Download File to /tmp/input.csv"]
    download_file --> Download_and_Parse_CSV["Parse CSV"]
    Download_and_Parse_CSV --> Append_Adjustment_Line["Append Adjustment Line to QBO"]`
  },
  {
    id: "cat-6",
    name: "ZOHO_UPDATE",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "ZOHO / EMAIL TRIGGER",
    image: "",
    description: "Fetches an attachment (via Gmail), parses the CSV, extracts costs, and appends the invoice data to QuickBooks.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Email Event"]) --> Download_Attachment["Download Attachment from Gmail"]
    Download_Attachment --> Parse_CSV["Parse CSV"]
    Parse_CSV --> Extract_Cost["Extract Cost Data"]
    Extract_Cost --> Append_Invoice["Append Invoice to QBO"]
    Append_Invoice --> send_email["Send Summary Email"]`
  },
  {
    id: "cat-7",
    name: "ZOHO_LEGACY",
    status: "ARCHIVED",
    category: "AUTOMATION",
    subLabel: "ZOHO / DEPRECATED",
    image: "",
    description: "An older/alternative version of the Zoho Invoice update triggered by a Google Drive event.",
    mermaidCode: `graph TD
    Trigger(["Trigger: Google Drive Event"]) --> get_file_by_id["Get File by ID"]
    get_file_by_id --> download_file["Download File to /tmp/input.csv"]
    download_file --> Extract_Cost["Extract Cost Data"]
    Extract_Cost --> Append_Invoice["Append Invoice to QBO"]`
  },
  {
    id: "cat-8",
    name: "MAIN_FLOW",
    status: "ACTIVE",
    category: "AUTOMATION",
    subLabel: "END-TO-END / OVERVIEW",
    image: "",
    description: "This diagram illustrates the complete, high-level lifecycle combining ShipHero data capture, invoice generation, and the addition of Zoho charges.",
    mermaidCode: `graph TD
    subgraph Part1 ["Part 1: ShipHero Data Capture"]
        Trigger1(["Trigger/Schedule"]) --> FetchSH["Fetch ShipHero Bills"]
        FetchSH --> Filter_Charges["Filter Charges"]
        Filter_Charges --> UploadDrive["Upload CSVs to Google Drive"]
    end
    subgraph Part2 ["Part 2: QBO Invoice Creation"]
        UploadDrive -- "Google Drive Event" --> GetCSV["Download CSV"]
        GetCSV --> ParseCSV["Parse & Group Charges"]
        ParseCSV --> MapQBO["Map to QBO Products/Services"]
        MapQBO --> Invoice["Create Invoice in QuickBooks"]
        Invoice --> Notify["Send Invoice Creation Notification"]
    end
    subgraph Zoho ["Automated Zoho Invoice Update"]
        TriggerZoho(["Trigger: Email with Zoho CSV"]) --> Download_Attachment["Download Zoho Attachment"]
        Download_Attachment --> Parse_Zoho_CSV["Parse Zoho Costs"]
        Invoice -. "Existing Invoice" .-> Append_Invoice
        Parse_Zoho_CSV --> Append_Invoice["Append Zoho Charges to QBO Invoice"]
        Append_Invoice --> send_email["Send Final Summary Email"]
    end`
  }
];

// Certifications Dataset
const CERTIFICATIONS = [
  {
    id: "cert-1",
    name: "AWS Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services",
    certNumber: "ZNBWER1LPN11Q0SB",
    icon: "cloud",
    link: "https://aws.amazon.com/certification/",
    credlyId: "f34883b9-3fce-4540-9562-c949101d7eaf"
  },
  {
    id: "cert-2",
    name: "Cisco Cyber Threat Management",
    issuer: "Cisco",
    certNumber: "N/A",
    icon: "security", 
    link: "https://www.cisco.com/c/en/us/training-events/training-certifications.html"
  },
  {
    id: "cert-3",
    name: "CCNAv1.1",
    issuer: "Cisco Networking Academy",
    certNumber: "N/A",
    icon: "router",
    link: "https://www.netacad.com/"
  },
  {
    id: "cert-4",
    name: "Windows Server 2019 Administration",
    issuer: "Udemy",
    certNumber: "N/A",
    icon: "dns",
    link: "https://www.udemy.com/"
  }
];

// App State
let activeView = "INDEX"; // INDEX, CATALOGUE, PROJECTS, CONTRIBUTIONS, CERTIFICATIONS, PROFESSIONAL_SUMMARY, PROJECT_SUMMARY, CATALOGUE_DETAIL
let selectedCatalogueItemId = null;
let selectedExperienceId = "exp-1";
let selectedProjectId = "proj-1";
let searchQuery = "";
let projectSearchQuery = "";
let catalogueSearchQuery = "";
let selectedFilter = "ALL"; // ALL, EDIT, CREATED, DISPATCH
let selectedProjectFilter = "ALL"; // ALL, ACTIVE, SHIPPED, WIP, ARCHIVED
let selectedCatalogueFilter = "ALL";
let catalogueSortDesc = true;
let maxVisibleRows = 5;
let maxVisibleProjects = 4;
let cataloguePage = 1;
const CATALOGUE_ITEMS_PER_PAGE = 6;

// DOM Elements
const changelogContainer = document.getElementById("changelog-container");
const detailContainer = document.getElementById("detail-container");
const searchInput = document.getElementById("search-input");
const loadMoreBtn = document.getElementById("load-more-btn");
const filterTabs = document.querySelectorAll("[data-filter]");
const drawerToggle = document.getElementById("drawer-toggle");
const drawerToggleClose = document.getElementById("drawer-toggle-close");
const navDrawer = document.getElementById("nav-drawer");
const navLinks = document.querySelectorAll("[data-view]");
const themeToggle = document.getElementById("theme-toggle");
const settingsPanel = document.getElementById("settings-panel");
const mainIndexContent = document.getElementById("main-index-content");
const professionalSummaryPanel = document.getElementById("professional-summary-panel");
const projectsPanel = document.getElementById("projects-panel");
const projectSummaryPanel = document.getElementById("project-summary-panel");
const cataloguePanel = document.getElementById("catalogue-panel");
const certificationsPanel = document.getElementById("certifications-panel");
const viewTitle = document.getElementById("view-title");

// Theme Toggle Logic
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const htmlEl = document.documentElement;
    const isDark = htmlEl.classList.toggle("dark");
    htmlEl.classList.toggle("light", !isDark);
    
    const iconSpan = themeToggle.querySelector("span");
    if (iconSpan) {
      iconSpan.textContent = isDark ? "light_mode" : "dark_mode";
    }
  });
}

// Render Changelog Table Rows
function renderChangelog() {
  if (!changelogContainer) return;
  changelogContainer.innerHTML = "";

  // Filter experiences
  const filtered = EXPERIENCES.filter(exp => {
    // Category filter
    if (selectedFilter !== "ALL" && exp.action !== selectedFilter) return false;
    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        exp.role.toLowerCase().includes(q) ||
        exp.company.toLowerCase().includes(q) ||
        exp.department.toLowerCase().includes(q) ||
        exp.tag.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (filtered.length === 0) {
    changelogContainer.innerHTML = `
      <div class="p-md text-center text-on-surface-variant font-mono">
        NO RECORDS FOUND FOR FILTER: "${selectedFilter}" SEARCH: "${searchQuery}"
      </div>
    `;
    if (loadMoreBtn) loadMoreBtn.style.display = "none";
    return;
  }

  // Slice visible rows
  const visible = filtered.slice(0, maxVisibleRows);

  visible.forEach(exp => {
    const isSelected = exp.id === selectedExperienceId;
    const row = document.createElement("div");
    
    // Class names based on state
    row.className = `flex flex-col md:flex-row md:items-center py-sm brutalist-border-b cursor-pointer px-xs transition-colors duration-100 ${
      isSelected 
        ? "bg-surface-container-highest font-bold" 
        : "brutalist-row group hover:bg-surface-container"
    }`;
    
    // Action tag styles
    const actionTagClass = exp.action === "DISPATCH"
      ? "bg-primary text-on-primary text-center px-1 font-label-mono-sm uppercase tracking-wider"
      : "text-on-surface-variant font-label-mono-sm uppercase";

    // Row layout:
    // Mobile (flex-col): each child stacks vertically. The meta div is last.
    // Desktop md+ (flex-row): 4 columns side-by-side.
    // We group line1 (action+role) and line2 (company+meta) as two flex divs
    // so on mobile line2 sits below line1. At md+, we switch the row to flex-row
    // so the children of the ROW become columns — we need 4 items directly in the row.
    // Solution: use a grid for desktop, flex-col for mobile via conditional wrapping.
    row.innerHTML = `
      <div class="flex items-center gap-sm min-w-0 md:w-[22%] md:shrink-0">
        <span class="${actionTagClass} shrink-0">${exp.action}</span>
        <span class="truncate font-bold min-w-0 md:hidden ${isSelected ? "text-primary" : "group-hover:text-primary"}">${exp.role}</span>
      </div>
      <span class="hidden md:block truncate font-bold flex-1 min-w-0 ${isSelected ? "text-primary" : "group-hover:text-primary"}">${exp.role}</span>
      <span class="text-secondary truncate min-w-0 text-sm flex-1 mt-xs md:mt-0 md:px-sm">${exp.company}</span>
      <div class="flex items-center gap-xs text-label-mono-sm font-label-mono-sm text-on-surface-variant whitespace-nowrap shrink-0 justify-end">
        <span class="bg-primary text-on-primary px-1 text-[9px] uppercase tracking-wider">${exp.tag}</span>
        <span>${exp.postedDate}</span>
        <span>${exp.version}</span>
      </div>
    `;

    row.addEventListener("click", () => {
      selectedExperienceId = exp.id;
      // Navigate to the Professional Summary view
      showProfessionalSummary();
    });

    changelogContainer.appendChild(row);
  });

  // Load more button visibility
  if (loadMoreBtn) {
    if (filtered.length > maxVisibleRows) {
      loadMoreBtn.style.display = "block";
    } else {
      loadMoreBtn.style.display = "none";
    }
  }
}

// Render Job Details Panel
function renderDetails() {
  if (!detailContainer) return;
  
  const exp = EXPERIENCES.find(e => e.id === selectedExperienceId) || EXPERIENCES[0];
  if (!exp) return;

  const refItems = exp.references
    .map(ref => `
      <li class="border-b border-surface-container-highest pb-sm">
        <span class="font-mono text-xs truncate block text-on-surface-variant uppercase">${ref}</span>
      </li>
    `).join("");

  detailContainer.innerHTML = `
    <!-- Left/Top Content: Job Description -->
    <article class="flex-grow md:w-2/3 min-w-0">
      <header class="mb-lg pb-md border-b border-primary">
        <div class="flex items-start justify-between gap-sm mb-sm">
          <div class="flex items-center gap-sm text-surface-tint">
            <div class="flex flex-col items-center group">
              <button id="upvote-btn" class="flex flex-col items-center group-hover:-translate-y-0.5 transition-transform" aria-label="Upvote">
                <span class="material-symbols-outlined text-sm" data-icon="arrow_drop_up">arrow_drop_up</span>
              </button>
              <span id="points-display" class="text-label-mono-sm font-label-mono-sm font-bold">${exp.points}</span>
              <button id="downvote-btn" class="flex flex-col items-center group-hover:translate-y-0.5 transition-transform" aria-label="Downvote">
                <span class="material-symbols-outlined text-sm" data-icon="arrow_drop_down">arrow_drop_down</span>
              </button>
            </div>
            <span class="text-meta-data font-meta-data uppercase tracking-widest">POINTS : UPDATED ${exp.updatedDaysAgo} DAYS AGO</span>
          </div>
          <div class="flex items-center border border-primary px-2 py-1 cursor-pointer hover:bg-surface-container-highest transition-colors shrink-0">
            <span class="text-label-mono-sm font-label-mono-sm uppercase text-primary">${exp.version}</span>
          </div>
        </div>
        <h2 class="text-display-lg font-display-lg text-primary m-0 break-words">${exp.role}</h2>
      </header>
      
      <div class="prose max-w-none text-body-md font-body-md text-on-surface space-y-4 mb-xl">
        <p><span class="bg-surface-container-highest px-1 font-bold">${exp.company}</span> <br><br> ${exp.description}</p>
      </div>

      <section class="border-t border-primary pt-md">
        <h3 class="text-headline-md font-headline-md text-primary mb-md">RELATED CONCEPTS</h3>
        <ul class="space-y-sm text-body-md font-body-md">
          ${refItems}
        </ul>
        <div class="mt-md flex justify-end">
          <a href="mailto:jquint@example.com" class="flex items-center gap-xs text-label-mono-sm font-label-mono-sm text-primary hover:bg-surface-container-highest px-md py-sm border border-primary transition-colors brutalist-button group">
            <span class="material-symbols-outlined text-[14px]" data-icon="mail">mail</span>
            CONTACT JURGEN
          </a>
        </div>
      </section>
    </article>

    <!-- Right/Bottom Content: Metadata Sidebar -->
    <aside class="md:w-1/3 flex flex-col gap-lg md:sticky md:top-24 md:h-fit min-w-0">
      <!-- Visual Anchor / Header Image -->
      <div class="border border-primary bg-surface-container-lowest p-md flex items-center justify-center min-h-[300px] hover:bg-surface-container transition-colors duration-200">
        ${exp.icon 
          ? `<span class="material-symbols-outlined text-[120px] text-primary" data-icon="${exp.icon}">${exp.icon}</span>`
          : `<img alt="Role Graphic" class="max-w-full max-h-full object-contain mix-blend-multiply" src="${exp.image}">`
        }
      </div>
      <!-- Metadata Table -->
      <div class="border border-primary border-b-0 text-meta-data font-meta-data uppercase text-primary">
        <div class="bg-primary text-on-primary p-sm font-label-mono-bold">
          METADATA
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">COMPANY</span>
          <span class="text-right break-words min-w-0">${exp.company.toUpperCase()}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">ROLE TYPE</span>
          <span class="text-right break-words min-w-0">${exp.roleType}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">LOCATION</span>
          <span class="text-right break-words min-w-0">${exp.location}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">DURATION</span>
          <span class="text-right break-words min-w-0">${exp.duration}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">DEPARTMENT</span>
          <span class="text-right break-words min-w-0">${exp.department}</span>
        </div>
        ${exp.keyTools ? `
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">KEY TOOLS</span>
          <span class="text-right break-words min-w-0">${exp.keyTools}</span>
        </div>
        ` : ''}
        ${exp.achievement ? `
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">ACHIEVEMENT</span>
          <span class="text-right break-words min-w-0">${exp.achievement}</span>
        </div>
        ` : ''}
        
        <div class="bg-primary text-on-primary p-sm font-label-mono-bold border-b border-primary mt-md">
          CREATOR
        </div>
        <div class="flex justify-between items-end p-sm border-b border-primary hover:bg-surface-container transition-colors">
          <div class="flex items-center gap-xs">
            <span>system</span>
            <span class="bg-primary text-on-primary px-1 text-[8px] font-bold">AUTO</span>
          </div>
          <div class="text-right flex flex-col text-[9px] lowercase">
            <span>at datetime ${exp.postedDate}</span>
            <span>08:08</span>
          </div>
        </div>
      </div>
      
    </aside>
  `;

  // Attach Upvote/Downvote Listeners
  const upvoteBtn = document.getElementById("upvote-btn");
  const downvoteBtn = document.getElementById("downvote-btn");
  const pointsDisplay = document.getElementById("points-display");

  upvoteBtn?.addEventListener("click", () => {
    exp.points++;
    if (pointsDisplay) pointsDisplay.textContent = exp.points;
  });

  downvoteBtn?.addEventListener("click", () => {
    if (exp.points > 0) {
      exp.points--;
      if (pointsDisplay) pointsDisplay.textContent = exp.points;
    }
  });

  // Back to Index button
  const backBtn = document.getElementById("back-to-index-btn");
  backBtn?.addEventListener("click", () => {
    setView("INDEX");
  });
}

// Show Professional Summary panel for selected experience
function showProfessionalSummary() {
  activeView = "PROFESSIONAL_SUMMARY";
  if (mainIndexContent) mainIndexContent.style.display = "none";
  if (settingsPanel) settingsPanel.style.display = "none";
  if (professionalSummaryPanel) professionalSummaryPanel.classList.remove("hidden");
  if (projectsPanel) projectsPanel.classList.add("hidden");
  if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
  if (cataloguePanel) cataloguePanel.classList.add("hidden");
  if (certificationsPanel) certificationsPanel.classList.add("hidden");
  if (viewTitle) viewTitle.textContent = "PROFESSIONAL SUMMARY";
  renderDetails();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── PROJECTS ───────────────────────────────────────────────────────────────

// Render the Projects table
function renderProjectsTable() {
  const container = document.getElementById("projects-container");
  const loadMoreBtn = document.getElementById("projects-load-more-btn");
  if (!container) return;
  container.innerHTML = "";

  const statusColors = {
    ACTIVE:   "bg-primary text-on-primary",
    SHIPPED:  "bg-surface-container text-primary border border-primary",
    WIP:      "bg-surface-container-highest text-primary",
    ARCHIVED: "text-on-surface-variant",
  };

  const filtered = PROJECTS.filter(p => {
    if (selectedProjectFilter !== "ALL" && p.status !== selectedProjectFilter) return false;
    if (projectSearchQuery) {
      const q = projectSearchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.tech.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="p-md text-center text-on-surface-variant font-mono">NO PROJECTS FOUND FOR CURRENT FILTER.</div>`;
    if (loadMoreBtn) loadMoreBtn.style.display = "none";
    return;
  }

  const visible = filtered.slice(0, maxVisibleProjects);
  visible.forEach(proj => {
    const isSelected = proj.id === selectedProjectId;
    const row = document.createElement("div");
    const tagCls = statusColors[proj.status] || "text-on-surface-variant";
    row.className = `flex flex-col md:flex-row md:items-center py-sm brutalist-border-b cursor-pointer px-xs transition-colors duration-100 ${
      isSelected ? "bg-surface-container-highest font-bold" : "brutalist-row group hover:bg-surface-container"
    }`;
    row.innerHTML = `
      <div class="flex items-center gap-sm min-w-0 md:w-[22%] md:shrink-0">
        <span class="text-label-mono-sm font-label-mono-sm uppercase px-1 ${tagCls} whitespace-nowrap shrink-0">${proj.status}</span>
        <span class="truncate font-bold min-w-0 md:hidden ${isSelected ? "text-primary" : "group-hover:text-primary"}">${proj.name}</span>
      </div>
      <span class="hidden md:block truncate font-bold flex-1 min-w-0 ${isSelected ? "text-primary" : "group-hover:text-primary"}">${proj.name}</span>
      <span class="text-secondary truncate min-w-0 text-sm flex-1 mt-xs md:mt-0 md:px-sm">${proj.tech}</span>
      <div class="flex items-center gap-xs text-label-mono-sm font-label-mono-sm text-on-surface-variant whitespace-nowrap shrink-0 justify-end">
        <span class="bg-primary text-on-primary px-1 text-[9px] uppercase tracking-wider">${proj.tag}</span>
        <span>${proj.type}</span>
        <span>${proj.version}</span>
      </div>
    `;
    row.addEventListener("click", () => {
      selectedProjectId = proj.id;
      showProjectSummary();
    });
    container.appendChild(row);
  });

  if (loadMoreBtn) {
    loadMoreBtn.style.display = filtered.length > maxVisibleProjects ? "block" : "none";
  }
}

// Render the Project Detail / Summary panel
function renderProjectDetail() {
  const container = document.getElementById("project-detail-container");
  if (!container) return;

  const proj = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[0];
  if (!proj) return;

  // Check if this project has the enhanced "howItWorks" layout (QB Automation)
  if (proj.howItWorks) {
    renderEnhancedProjectDetail(container, proj);
  } else {
    renderGenericProjectDetail(container, proj);
  }

  // Wire Back to Projects button
  const backBtn = document.getElementById("back-to-projects-btn");
  backBtn?.addEventListener("click", () => setView("PROJECTS"));
}

// Enhanced project detail (Stitch-inspired body + our metadata sidebar)
function renderEnhancedProjectDetail(container, proj) {
  // Build core pipeline steps HTML
  const coreStepsHtml = proj.howItWorks.core.map(step => `
    <div class="flex flex-col md:flex-row border-b-2 border-primary group hover:bg-surface-container-highest transition-colors duration-150">
      <div class="md:w-32 p-4 border-b-2 md:border-b-0 md:border-r-2 border-primary bg-surface-container-low flex items-center justify-center">
        <span class="text-headline-md font-label-mono-bold">${step.seq}</span>
      </div>
      <div class="p-4 flex-grow space-y-sm">
        <h3 class="text-body-md font-label-mono-bold uppercase">${step.title}</h3>
        <p class="text-body-md font-body-md text-on-surface-variant">${step.description}</p>
      </div>
    </div>
  `).join("");

  // Build supplemental workflows HTML
  const supplementalHtml = proj.howItWorks.supplemental.map(s => `
    <div class="flex items-start gap-sm py-sm border-b border-primary hover:bg-surface-container-highest transition-colors px-4">
      <span class="material-symbols-outlined text-sm text-on-surface-variant shrink-0 mt-0.5" data-icon="subdirectory_arrow_right">subdirectory_arrow_right</span>
      <div>
        <span class="font-label-mono-bold text-label-mono-bold uppercase">${s.name}</span>
        <span class="text-body-md font-body-md text-on-surface-variant"> — ${s.description}</span>
      </div>
    </div>
  `).join("");

  // Build reference items
  const refItems = proj.references.map(ref => `
    <li class="border-b border-surface-container-highest pb-sm">
      <span class="font-mono text-xs truncate block text-on-surface-variant uppercase">${ref}</span>
    </li>
  `).join("");

  // Build metadata rows — our existing style
  const metaRow = (label, value) => `
    <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
      <span class="font-bold shrink-0">${label}</span>
      <span class="text-right break-words min-w-0">${value}</span>
    </div>
  `;

  // Build API integrations as stacked list (matching Stitch design's multi-value style)
  const apiItems = proj.apiIntegrations.split(", ").map(api => 
    `<span class="text-body-md font-body-md block text-right w-full">${api}</span>`
  ).join("");

  container.innerHTML = `
    <!-- Left/Top: Article Content (Stitch-inspired body) -->
    <article class="flex-grow md:w-2/3 min-w-0 space-y-xl">
      <!-- Header with badges -->
      <header class="space-y-sm border-b-2 border-primary pb-lg">
        <div class="flex flex-wrap gap-xs mb-md">
          ${(proj.sublabel || "").split(" · ").map((badge, i, arr) => {
            if (i === arr.length - 1 && badge === "LIVE") {
              return `<span class="bg-surface border border-primary text-primary text-meta-data font-meta-data px-2 py-1 uppercase tracking-widest flex items-center gap-1">
                <span class="w-2 h-2 bg-primary block animate-pulse"></span> ${badge}
              </span>`;
            }
            return `<span class="bg-primary text-on-primary text-meta-data font-meta-data px-2 py-1 uppercase tracking-widest">${badge}</span>`;
          }).join("")}
        </div>
        <h2 class="text-display-lg font-display-lg uppercase tracking-tight text-primary">${proj.name}</h2>
      </header>

      <!-- 01 // Overview -->
      <section class="space-y-md">
        <h3 class="text-headline-md font-headline-md bg-primary text-on-primary inline-block px-2 py-1 uppercase tracking-tight">01 // Overview</h3>
        ${proj.overview.map(p => `<p class="text-body-md font-body-md leading-relaxed text-primary max-w-3xl">${p}</p>`).join("")}
      </section>

      <!-- 02 // System Logic Structure -->
      <section class="space-y-md">
        <h3 class="text-headline-md font-headline-md bg-primary text-on-primary inline-block px-2 py-1 uppercase tracking-tight">02 // System Logic Structure</h3>
        <div class="text-meta-data font-meta-data uppercase tracking-widest text-on-surface-variant mb-sm">CORE PIPELINE — 3-STAGE SEQUENTIAL FLOW</div>
        <div class="grid grid-cols-1 border-t-2 border-primary">
          ${coreStepsHtml}
        </div>
        <div class="text-meta-data font-meta-data uppercase tracking-widest text-on-surface-variant mt-lg mb-sm">SUPPLEMENTAL WORKFLOWS — SINGLE-PURPOSE AUTOMATIONS</div>
        <div class="border-t border-primary">
          ${supplementalHtml}
        </div>
      </section>

      <!-- 03 // Related Concepts -->
      <section class="border-t border-primary pt-md">
        <h3 class="text-headline-md font-headline-md text-primary mb-md">RELATED CONCEPTS</h3>
        <ul class="space-y-sm text-body-md font-body-md">${refItems}</ul>
      </section>
    </article>

    <!-- Right/Bottom: Metadata Sidebar (our existing style) -->
    <aside class="md:w-1/3 flex flex-col gap-lg md:sticky md:top-24 md:h-fit min-w-0">
      <!-- Visual Anchor -->
      <div class="border border-primary bg-surface-container-lowest p-md flex items-center justify-center min-h-[300px] hover:bg-surface-container transition-colors duration-200">
        ${proj.icon
          ? `<span class="material-symbols-outlined text-[120px] text-primary" data-icon="${proj.icon}">${proj.icon}</span>`
          : proj.image
            ? `<img alt="Project preview" class="max-w-full max-h-full object-contain mix-blend-multiply" src="${proj.image}">`
            : `<span class="material-symbols-outlined text-[120px] text-primary" data-icon="conversion_path">conversion_path</span>`
        }
      </div>

      <!-- Metadata Table -->
      <div class="border border-primary border-b-0 text-meta-data font-meta-data uppercase text-primary">
        <div class="bg-primary text-on-primary p-sm font-label-mono-bold">PROJECT METADATA</div>
        ${metaRow("PLATFORM", proj.platform)}
        ${metaRow("CATEGORY", proj.category)}
        ${metaRow("STATUS", `<span class="flex items-center justify-end gap-1"><span class="w-2 h-2 bg-primary block"></span> ${proj.status}</span>`)}
        ${metaRow("TECH STACK", proj.techStack)}
        ${metaRow("AI TOOLING", `<span class="bg-primary text-on-primary px-1">${proj.aiTooling}</span>`)}
        <div class="flex flex-col py-sm px-sm border-b border-primary hover:bg-surface-container transition-colors space-y-1">
          <span class="font-bold block w-full border-b border-primary border-dotted pb-1 mb-1">API INTEGRATIONS</span>
          ${apiItems}
        </div>
        ${metaRow("WORKFLOWS", `<span class="text-display-lg font-display-lg leading-none">${proj.workflows}</span>`)}
        ${metaRow("CONTEXT", proj.context)}

        <div class="bg-primary text-on-primary p-sm font-label-mono-bold border-b border-primary mt-md">
          CREATOR
        </div>
        <div class="flex justify-between items-end p-sm border-b border-primary hover:bg-surface-container transition-colors">
          <div class="flex items-center gap-xs">
            <span>system</span>
            <span class="bg-primary text-on-primary px-1 text-[8px] font-bold">AUTO</span>
          </div>
          <div class="text-right flex flex-col text-[9px] lowercase">
            <span>at datetime ${proj.year}</span>
            <span>08:08</span>
          </div>
        </div>
      </div>
    </aside>
  `;
}

// Generic project detail (fallback for non-QB projects)
function renderGenericProjectDetail(container, proj) {
  const refItems = proj.references
    .map(ref => {
      const isUrl = ref.startsWith("http");
      return `
        <li class="border-b border-surface-container-highest pb-sm">
          ${isUrl
            ? `<a class="underline hover:text-primary-container font-mono text-xs truncate block" href="${ref}" target="_blank" rel="noopener noreferrer">${ref}</a>`
            : `<span class="font-mono text-xs truncate block text-on-surface-variant uppercase">${ref}</span>`
          }
        </li>
      `;
    }).join("");

  container.innerHTML = `
    <!-- Left: Project Description -->
    <article class="flex-grow md:w-2/3 min-w-0">
      <header class="mb-lg pb-md border-b border-primary">
        <div class="flex items-start justify-between gap-sm mb-xs">
          <span class="text-meta-data font-meta-data uppercase tracking-widest text-on-surface-variant">${proj.type} · ${proj.year}</span>
          <div class="flex items-center border border-primary px-2 py-1 shrink-0">
            <span class="text-label-mono-sm font-label-mono-sm uppercase text-primary">${proj.version}</span>
          </div>
        </div>
        <h2 class="text-display-lg font-display-lg text-primary m-0 break-words">${proj.name}</h2>
      </header>

      <div class="prose max-w-none text-body-md font-body-md text-on-surface space-y-4 mb-xl">
        <p>${proj.description}</p>
      </div>

      <section class="border-t border-primary pt-md">
        <h3 class="text-headline-md font-headline-md text-primary mb-md">REFERENCES</h3>
        <ul class="space-y-sm text-body-md font-body-md">${refItems}</ul>
        <div class="mt-md flex items-center gap-md">
          ${proj.liveUrl && proj.liveUrl !== 'N/A' ? `
            <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer"
               class="flex items-center gap-xs px-md py-sm border border-primary font-label-mono-bold text-label-mono-bold uppercase hover:bg-primary hover:text-on-primary transition-colors">
              <span class="material-symbols-outlined text-sm">open_in_new</span>
              LIVE SITE
            </a>` : ""}
          ${proj.repository && proj.repository !== 'N/A' ? `
            <a href="${proj.repository}" target="_blank" rel="noopener noreferrer"
               class="flex items-center gap-xs px-md py-sm border border-primary font-label-mono-bold text-label-mono-bold uppercase hover:bg-primary hover:text-on-primary transition-colors">
              <span class="material-symbols-outlined text-sm">code</span>
              REPOSITORY
            </a>` : ""}
        </div>
      </section>
    </article>

    <!-- Right: Metadata Sidebar -->
    <aside class="md:w-1/3 flex flex-col gap-lg min-w-0">
      <div class="border border-primary bg-surface-container-lowest p-md flex items-center justify-center min-h-[240px] hover:bg-surface-container transition-colors duration-200">
        ${proj.icon
          ? `<span class="material-symbols-outlined text-[120px] text-primary" data-icon="${proj.icon}">${proj.icon}</span>`
          : `<img alt="Project preview" class="max-w-full max-h-full object-contain mix-blend-multiply" src="${proj.image}">`
        }
      </div>
      <div class="border border-primary border-b-0 text-meta-data font-meta-data uppercase text-primary">
        <div class="bg-primary text-on-primary p-sm font-label-mono-bold">PROJECT METADATA</div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">CLIENT</span><span class="text-right break-words min-w-0">${proj.client}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">ROLE</span><span class="text-right break-words min-w-0">${proj.role}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">STACK</span><span class="text-right break-words min-w-0">${proj.stack}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">TYPE</span><span class="text-right break-words min-w-0">${proj.type}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">STATUS</span><span class="text-right break-words min-w-0">${proj.status}</span>
        </div>
        <div class="flex justify-between items-start p-sm border-b border-primary hover:bg-surface-container transition-colors gap-sm">
          <span class="font-bold shrink-0">YEAR</span><span class="text-right break-words min-w-0">${proj.year}</span>
        </div>
      </div>
    </aside>
  `;
}

// ─── CATALOGUE ──────────────────────────────────────────────────────────────

// Render the Catalogue Grid
function renderCatalogueGrid() {
  const grid = document.getElementById("catalogue-grid");
  const countLabel = document.getElementById("catalogue-count");
  const pagination = document.getElementById("catalogue-pagination");
  const pageDisplay = document.getElementById("catalogue-page-display");
  const prevBtn = document.getElementById("catalogue-prev-btn");
  const nextBtn = document.getElementById("catalogue-next-btn");
  if (!grid) return;
  grid.innerHTML = "";

  // 1. Filter
  let filtered = CATALOGUE_DATA.filter(item => {
    if (selectedCatalogueFilter !== "ALL" && item.category !== selectedCatalogueFilter) return false;
    if (catalogueSearchQuery) {
      const q = catalogueSearchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q) ||
        item.subLabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // 2. Sort
  filtered.sort((a, b) => {
    if (catalogueSortDesc) {
      return b.name.localeCompare(a.name);
    } else {
      return a.name.localeCompare(b.name);
    }
  });

  if (countLabel) countLabel.textContent = `${filtered.length} RECORDS FOUND`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-1 sm:col-span-2 lg:col-span-3 p-md text-center text-on-surface-variant font-mono">NO CATALOGUE RECORDS FOUND.</div>`;
    if (pagination) pagination.classList.add("hidden");
    return;
  }

  // 3. Paginate
  const totalPages = Math.ceil(filtered.length / CATALOGUE_ITEMS_PER_PAGE);
  if (cataloguePage > totalPages) cataloguePage = totalPages;
  if (cataloguePage < 1) cataloguePage = 1;
  const startIndex = (cataloguePage - 1) * CATALOGUE_ITEMS_PER_PAGE;
  const visible = filtered.slice(startIndex, startIndex + CATALOGUE_ITEMS_PER_PAGE);

  // 4. Render
  visible.forEach((item, index) => {
    const isFirstInRowLg = index % 3 === 0;
    const isLastInRowLg = index % 3 === 2;
    const isFirstInRowSm = index % 2 === 0;
    
    // Compute border classes carefully to match the brutalist grid aesthetic
    let borderCls = "brutalist-border-b ";
    borderCls += "brutalist-border-r "; // Default all have right border
    if (isLastInRowLg) borderCls += "lg:brutalist-border-r-0 ";
    if (!isFirstInRowSm && (index % 2 !== 0)) borderCls += "sm:brutalist-border-r-0 lg:brutalist-border-r ";

    // For Mermaid diagrams, show a schematic icon instead of image
    const imageHtml = item.image 
      ? `<img class="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity" src="${item.image}" alt="${item.name}">`
      : item.mermaidCode
        ? `<div class="flex flex-col items-center justify-center gap-2 p-4">
             <span class="material-symbols-outlined text-[64px] text-surface-tint group-hover:text-primary transition-colors" data-icon="schema">schema</span>
             <span class="font-label-mono-sm text-label-mono-sm text-surface-tint uppercase text-center">FLOW DIAGRAM</span>
           </div>`
        : `<span class="font-label-mono-bold text-label-mono-bold text-surface-tint uppercase text-center p-4">AWAITING_DATA<br/>STREAM</span>`;

    const statusBg = item.status === "ARCHIVED" ? "bg-surface-variant text-on-surface-variant border border-on-surface-variant" : "bg-primary text-on-primary";

    const card = document.createElement("article");
    card.className = `bg-surface p-sm flex flex-col group cursor-pointer hover:bg-surface-container-low transition-colors ${borderCls}`;
    card.innerHTML = `
        <div class="aspect-square bg-surface-container-highest mb-sm relative overflow-hidden brutalist-border flex items-center justify-center">
          ${imageHtml}
          <div class="absolute bottom-0 left-0 w-full bg-primary text-on-primary p-2 border-t-2 border-primary flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span class="text-label-mono-sm font-label-mono-sm uppercase">${item.name}</span>
            <span class="material-symbols-outlined text-[16px]">open_in_full</span>
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between items-center">
            <h3 class="font-label-mono-bold text-label-mono-bold uppercase truncate pr-2">${item.name}</h3>
            <span class="${statusBg} px-1 py-0.5 font-meta-data text-meta-data uppercase whitespace-nowrap">${item.status}</span>
          </div>
          <p class="font-label-mono-sm text-label-mono-sm text-surface-tint truncate">${item.subLabel}</p>
        </div>
    `;
    card.addEventListener("click", () => {
      selectedCatalogueItemId = item.id;
      showCatalogueDetail();
    });
    grid.appendChild(card);
  });

  // 5. Update Pagination UI
  if (totalPages > 1) {
    if (pagination) pagination.classList.remove("hidden");
    if (pageDisplay) pageDisplay.textContent = cataloguePage;
    if (prevBtn) {
      if (cataloguePage === 1) prevBtn.classList.add("opacity-50", "pointer-events-none");
      else prevBtn.classList.remove("opacity-50", "pointer-events-none");
    }
    if (nextBtn) {
      if (cataloguePage === totalPages) nextBtn.classList.add("opacity-50", "pointer-events-none");
      else nextBtn.classList.remove("opacity-50", "pointer-events-none");
    }
  } else {
    if (pagination) pagination.classList.add("hidden");
  }
}

// Navigate to Project Summary view
function showProjectSummary() {
  activeView = "PROJECT_SUMMARY";
  if (mainIndexContent) mainIndexContent.style.display = "none";
  if (settingsPanel) settingsPanel.style.display = "none";
  if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
  if (projectsPanel) projectsPanel.classList.add("hidden");
  if (projectSummaryPanel) projectSummaryPanel.classList.remove("hidden");
  if (cataloguePanel) cataloguePanel.classList.add("hidden");
  const catDetailPanel = document.getElementById("catalogue-detail-panel");
  if (catDetailPanel) catDetailPanel.classList.add("hidden");
  if (viewTitle) viewTitle.textContent = "PROJECT SUMMARY";
  renderProjectDetail();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigate to Catalogue Detail view
function showCatalogueDetail() {
  activeView = "CATALOGUE_DETAIL";
  if (mainIndexContent) mainIndexContent.style.display = "none";
  if (settingsPanel) settingsPanel.style.display = "none";
  if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
  if (projectsPanel) projectsPanel.classList.add("hidden");
  if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
  if (cataloguePanel) cataloguePanel.classList.add("hidden");
  if (certificationsPanel) certificationsPanel.classList.add("hidden");
  const catDetailPanel = document.getElementById("catalogue-detail-panel");
  if (catDetailPanel) catDetailPanel.classList.remove("hidden");
  if (viewTitle) viewTitle.textContent = "SYSTEM SCHEMATIC";
  renderCatalogueDetail();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render the Catalogue Detail (Mermaid diagram view)
async function renderCatalogueDetail() {
  const container = document.getElementById("catalogue-detail-container");
  if (!container) return;

  const item = CATALOGUE_DATA.find(c => c.id === selectedCatalogueItemId);
  if (!item) return;

  const statusBg = item.status === "ARCHIVED" 
    ? "bg-surface-variant text-on-surface-variant border border-on-surface-variant" 
    : "bg-primary text-on-primary";

  container.innerHTML = `
    <!-- Diagram Content -->
    <article class="flex-grow min-w-0 space-y-lg">
      <!-- Header -->
      <header class="space-y-sm border-b-2 border-primary pb-lg">
        <div class="flex flex-wrap gap-xs mb-md">
          <span class="bg-primary text-on-primary text-meta-data font-meta-data px-2 py-1 uppercase tracking-widest">${item.category}</span>
          <span class="${statusBg} text-meta-data font-meta-data px-2 py-1 uppercase tracking-widest">${item.status}</span>
        </div>
        <h2 class="text-display-lg font-display-lg uppercase tracking-tight text-primary">${item.name}</h2>
        <p class="text-meta-data font-meta-data uppercase tracking-widest text-on-surface-variant">${item.subLabel}</p>
      </header>

      <!-- Description -->
      <section class="space-y-md">
        <h3 class="text-headline-md font-headline-md bg-primary text-on-primary inline-block px-2 py-1 uppercase tracking-tight">DESCRIPTION</h3>
        <p class="text-body-md font-body-md leading-relaxed text-primary max-w-3xl">${item.description || "No description available."}</p>
      </section>

      <!-- Mermaid Diagram -->
      ${item.mermaidCode ? `
      <section class="space-y-md">
        <h3 class="text-headline-md font-headline-md bg-primary text-on-primary inline-block px-2 py-1 uppercase tracking-tight">SYSTEM SCHEMATIC</h3>
        <div class="border-2 border-primary bg-surface-container-lowest p-md overflow-x-auto">
          <div id="mermaid-render-target" class="mermaid-diagram flex justify-center">
            <pre class="mermaid">${item.mermaidCode}</pre>
          </div>
        </div>
      </section>` : ""}
    </article>
  `;

  // Render Mermaid diagram
  if (item.mermaidCode && window.mermaid) {
    try {
      await window.mermaid.run({ querySelector: '#catalogue-detail-container .mermaid' });
    } catch (e) {
      console.warn("Mermaid rendering error:", e);
    }
  }

  // Wire Back to Catalogue button
  const backBtn = document.getElementById("back-to-catalogue-btn");
  backBtn?.addEventListener("click", () => setView("CATALOGUE"));
}

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

// Render the Certifications Grid
function renderCertificationsGrid() {
  const grid = document.getElementById("certifications-grid");
  const countLabel = document.getElementById("certifications-count");
  if (!grid) return;
  grid.innerHTML = "";

  if (countLabel) countLabel.textContent = `${CERTIFICATIONS.length} RECORDS`;

  CERTIFICATIONS.forEach((item, index) => {
    const isFirstInRowLg = index % 3 === 0;
    const isLastInRowLg = index % 3 === 2;
    const isFirstInRowSm = index % 2 === 0;
    
    let borderCls = "brutalist-border-b ";
    borderCls += "brutalist-border-r ";
    if (isLastInRowLg) borderCls += "lg:brutalist-border-r-0 ";
    if (!isFirstInRowSm && (index % 2 !== 0)) borderCls += "sm:brutalist-border-r-0 lg:brutalist-border-r ";

    const imageHtml = item.credlyId
      ? `<div class="flex items-center justify-center w-full h-full bg-white">
           <div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="${item.credlyId}" data-share-badge-host="https://www.credly.com"></div>
         </div>`
      : `<div class="flex flex-col items-center justify-center gap-2 p-4 w-full h-full">
           <span class="material-symbols-outlined text-[64px] text-surface-tint group-hover:text-primary transition-colors" data-icon="${item.icon}">${item.icon}</span>
         </div>`;

    const card = document.createElement("article");
    card.className = `bg-surface p-sm flex flex-col group hover:bg-surface-container-low transition-colors ${borderCls}`;
    
    const contentHtml = `
        <div class="aspect-square bg-surface-container-highest mb-sm relative overflow-hidden brutalist-border flex items-center justify-center">
          ${imageHtml}
          <div class="absolute bottom-0 left-0 w-full bg-primary text-on-primary p-2 border-t-2 border-primary flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <span class="text-label-mono-sm font-label-mono-sm uppercase truncate pr-2">${item.issuer}</span>
            ${!item.credlyId ? '<span class="material-symbols-outlined text-[16px] shrink-0">open_in_new</span>' : ''}
          </div>
        </div>
        <div class="flex flex-col gap-1 flex-grow pointer-events-none">
          <div class="flex justify-between items-start">
            <h3 class="font-label-mono-bold text-label-mono-bold uppercase leading-tight line-clamp-2">${item.name}</h3>
          </div>
          <p class="font-label-mono-sm text-label-mono-sm text-surface-tint truncate mt-auto pt-1">${item.certNumber !== "N/A" ? 'CERT #: ' + item.certNumber : ''}</p>
        </div>
    `;

    if (item.credlyId) {
      card.innerHTML = `<div class="flex flex-col h-full outline-none">${contentHtml}</div>`;
    } else {
      card.innerHTML = `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="flex flex-col h-full outline-none">${contentHtml}</a>`;
    }

    grid.appendChild(card);
  });

  // Reload Credly script to parse new DOM elements
  const oldScript = document.getElementById('credly-script');
  if (oldScript) oldScript.remove();
  const script = document.createElement('script');
  script.id = 'credly-script';
  script.type = 'text/javascript';
  script.async = true;
  script.src = '//cdn.credly.com/assets/utilities/embed.js';
  document.body.appendChild(script);
}

// Set Active Navigation View
function setView(viewName) {
  activeView = viewName;
  
  // Highlight active sidebar and drawer links
  navLinks.forEach(link => {
    const isCurrent = link.getAttribute("data-view") === viewName;
    if (isCurrent) {
      link.classList.add("bg-primary", "text-on-primary", "font-bold");
      link.classList.remove("text-primary");
      const icon = link.querySelector(".material-symbols-outlined");
      if (icon) icon.classList.add("filled-icon");
    } else {
      link.classList.remove("bg-primary", "text-on-primary", "font-bold");
      link.classList.add("text-primary");
      const icon = link.querySelector(".material-symbols-outlined");
      if (icon) icon.classList.remove("filled-icon");
    }
  });

  // Update Main Heading based on view
  if (viewTitle) {
    viewTitle.textContent = viewName === "INDEX" ? "CHANGELOG" : viewName;
  }

  // Toggle View Panels
  if (viewName === "INDEX") {
    if (mainIndexContent) mainIndexContent.style.display = "block";
    if (settingsPanel) settingsPanel.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.add("hidden");
    renderChangelog();
  } else if (viewName === "SETTINGS") {
    if (mainIndexContent) mainIndexContent.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.add("hidden");
    if (settingsPanel) settingsPanel.style.display = "block";
    // Restore actual settings HTML if it was replaced by mock view
    const saveBtn = document.getElementById("save-settings-btn");
    if (!saveBtn) {
      settingsPanel.innerHTML = `
        <div class="brutalist-border bg-surface-container p-md">
          <h2 class="text-headline-md font-headline-md mb-md uppercase border-b border-primary pb-xs">SYSTEM_SETTINGS</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-md font-mono text-sm">
            <div class="flex flex-col gap-xs">
              <label class="font-bold">PRIMARY COLOR ACCENT</label>
              <input id="accent-picker" type="color" value="#000000" class="w-full h-10 border border-primary cursor-pointer p-1">
            </div>
            <div class="flex flex-col gap-xs">
              <label class="font-bold">INTERFACE MONOSPACE FONT</label>
              <select id="font-select" class="w-full p-sm brutalist-border bg-surface-container-lowest">
                <option value="JetBrains Mono">JetBrains Mono (Default)</option>
                <option value="Courier New">Courier New</option>
                <option value="Consolas">Consolas</option>
              </select>
            </div>
          </div>
          <button id="save-settings-btn" class="mt-lg border border-primary bg-primary text-on-primary px-md py-sm font-label-mono-bold text-label-mono-bold uppercase hover:bg-surface-container-highest hover:text-primary transition-colors">
            COMPILE & APPLY TO TERMINAL
          </button>
        </div>
      `;
      initSettings();
    }
  } else if (viewName === "PROJECTS") {
    if (mainIndexContent) mainIndexContent.style.display = "none";
    if (settingsPanel) settingsPanel.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.remove("hidden");
    if (viewTitle) viewTitle.textContent = "PROJECTS";
    renderProjectsTable();
  } else if (viewName === "CATALOGUE") {
    if (mainIndexContent) mainIndexContent.style.display = "none";
    if (settingsPanel) settingsPanel.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.remove("hidden");
    if (viewTitle) viewTitle.textContent = "CATALOGUE";
    renderCatalogueGrid();
  } else if (viewName === "CERTIFICATIONS") {
    if (mainIndexContent) mainIndexContent.style.display = "none";
    if (settingsPanel) settingsPanel.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.remove("hidden");
    if (viewTitle) viewTitle.textContent = "CERTIFICATIONS";
    renderCertificationsGrid();
  } else {
    // Mock for other sections (CONTRIBUTIONS, etc.)
    if (mainIndexContent) mainIndexContent.style.display = "none";
    if (professionalSummaryPanel) professionalSummaryPanel.classList.add("hidden");
    if (projectsPanel) projectsPanel.classList.add("hidden");
    if (projectSummaryPanel) projectSummaryPanel.classList.add("hidden");
    if (cataloguePanel) cataloguePanel.classList.add("hidden");
    const catDetailPanel = document.getElementById("catalogue-detail-panel");
    if (catDetailPanel) catDetailPanel.classList.add("hidden");
    if (certificationsPanel) certificationsPanel.classList.add("hidden");
    if (settingsPanel) settingsPanel.style.display = "block";

    if (settingsPanel) {
      settingsPanel.innerHTML = `
        <div class="border-2 border-primary p-lg bg-surface-container">
          <h2 class="text-headline-md font-headline-md mb-md uppercase">${viewName}</h2>
          <p class="mb-md font-mono text-sm leading-relaxed">ACCESSING SECURE DATA SEGMENT FOR ${viewName}...</p>
          <div class="p-md brutalist-border bg-surface-container-lowest font-mono text-xs">
            status: online<br>
            protocol: brutalist.portfolio.secure.v1<br>
            node_id: stich_node_15605905062321337104<br>
            records_count: ${EXPERIENCES.length}<br>
            active_profile: jquint
          </div>
          <button onclick="window.location.reload()" class="mt-lg border border-primary bg-primary text-on-primary px-md py-sm font-label-mono-bold text-label-mono-bold uppercase hover:bg-surface-container-highest hover:text-primary transition-colors">
            REFRESH TERMINAL CONNECTION
          </button>
        </div>
      `;
    }
  }

  // Close nav drawer on mobile
  if (window.innerWidth < 768) {
    navDrawer?.classList.add("-translate-x-full");
    navDrawer?.classList.add("hidden");
  }
}

// Initialize Settings Panel Logic
function initSettings() {
  const accentPicker = document.getElementById("accent-picker");
  const fontSelect = document.getElementById("font-select");
  const saveBtn = document.getElementById("save-settings-btn");

  saveBtn?.addEventListener("click", () => {
    const color = accentPicker?.value || "#000000";
    const font = fontSelect?.value || "JetBrains Mono";
    
    // Set custom properties or styles dynamically
    document.documentElement.style.setProperty('--primary-accent', color);
    
    // Mock save confirmation
    alert(`SETTINGS COMPILATION SUCCESS.\nACCENT: ${color}\nBODY FONT: ${font}`);
  });
}

// Event Listeners Initialization
function initEvents() {
  // Live Search
  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    maxVisibleRows = 4; // reset pagination
    renderChangelog();
  });

  // Filter Tabs Click
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Remove active from all
      filterTabs.forEach(t => {
        t.classList.remove("bg-primary", "text-on-primary");
        t.classList.add("bg-surface", "text-primary");
      });
      // Add active to current
      tab.classList.remove("bg-surface", "text-primary");
      tab.classList.add("bg-primary", "text-on-primary");

      selectedFilter = tab.getAttribute("data-filter") || "ALL";
      maxVisibleRows = 4; // reset pagination
      renderChangelog();
    });
  });

  // Load More Button (Experiences)
  loadMoreBtn?.addEventListener("click", () => {
    maxVisibleRows += 4;
    renderChangelog();
  });

  // Projects Search
  document.getElementById("project-search-input")?.addEventListener("input", (e) => {
    projectSearchQuery = e.target.value;
    maxVisibleProjects = 4;
    renderProjectsTable();
  });

  // Projects Filter Tabs
  document.querySelectorAll("[data-project-filter]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-project-filter]").forEach(t => {
        t.classList.remove("bg-primary", "text-on-primary");
        t.classList.add("bg-surface", "text-primary");
      });
      tab.classList.remove("bg-surface", "text-primary");
      tab.classList.add("bg-primary", "text-on-primary");
      selectedProjectFilter = tab.getAttribute("data-project-filter") || "ALL";
      maxVisibleProjects = 4;
      renderProjectsTable();
    });
  });

  // Projects Load More
  document.getElementById("projects-load-more-btn")?.addEventListener("click", () => {
    maxVisibleProjects += 4;
    renderProjectsTable();
  });

  // Catalogue Search
  document.getElementById("catalogue-search-input")?.addEventListener("input", (e) => {
    catalogueSearchQuery = e.target.value;
    cataloguePage = 1;
    renderCatalogueGrid();
  });

  // Catalogue Filters Toggle
  const catFilterBtn = document.getElementById("catalogue-filter-btn");
  const catFilterChips = document.getElementById("catalogue-filter-chips");
  catFilterBtn?.addEventListener("click", () => {
    catFilterChips?.classList.toggle("hidden");
  });

  // Catalogue Sort Toggle
  const catSortBtn = document.getElementById("catalogue-sort-btn");
  catSortBtn?.addEventListener("click", () => {
    catalogueSortDesc = !catalogueSortDesc;
    catSortBtn.textContent = catalogueSortDesc ? "SORT: DESC" : "SORT: ASC";
    cataloguePage = 1;
    renderCatalogueGrid();
  });

  // Catalogue Filter Tabs
  document.querySelectorAll("[data-catalogue-filter]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-catalogue-filter]").forEach(t => {
        t.classList.remove("bg-primary", "text-on-primary");
        t.classList.add("bg-surface", "text-primary");
      });
      tab.classList.remove("bg-surface", "text-primary");
      tab.classList.add("bg-primary", "text-on-primary");
      selectedCatalogueFilter = tab.getAttribute("data-catalogue-filter") || "ALL";
      cataloguePage = 1;
      renderCatalogueGrid();
    });
  });

  // Catalogue Pagination
  document.getElementById("catalogue-prev-btn")?.addEventListener("click", () => {
    if (cataloguePage > 1) {
      cataloguePage--;
      renderCatalogueGrid();
    }
  });
  document.getElementById("catalogue-next-btn")?.addEventListener("click", () => {
    cataloguePage++;
    renderCatalogueGrid();
  });

  // Mobile Drawer Toggle
  drawerToggle?.addEventListener("click", () => {
    navDrawer?.classList.toggle("-translate-x-full");
    navDrawer?.classList.toggle("hidden");
  });

  drawerToggleClose?.addEventListener("click", () => {
    navDrawer?.classList.add("-translate-x-full");
    navDrawer?.classList.add("hidden");
  });

  // View Navigation Links (Sidebar & Bottom bar)
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.getAttribute("data-view") || "INDEX";
      setView(view);
    });
  });

  // Dark Mode Toggle
  themeToggle?.addEventListener("click", () => {
    const html = document.documentElement;
    const icon = themeToggle.querySelector(".material-symbols-outlined");
    
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      html.classList.add("light");
      if (icon) {
        icon.textContent = "dark_mode";
        icon.setAttribute("data-icon", "dark_mode");
      }
    } else {
      html.classList.remove("light");
      html.classList.add("dark");
      if (icon) {
        icon.textContent = "light_mode";
        icon.setAttribute("data-icon", "light_mode");
      }
    }
  });

  // Handle window resizing to reset sidebar classes
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      navDrawer?.classList.remove("-translate-x-full");
      navDrawer?.classList.remove("hidden");
    } else {
      navDrawer?.classList.add("-translate-x-full");
      navDrawer?.classList.add("hidden");
    }
  });
}

// App Startup
document.addEventListener("DOMContentLoaded", () => {
  renderChangelog();
  initEvents();
  initSettings();
});
