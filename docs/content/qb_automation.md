# QBO Automation Pipeline

## Purpose
This project contains a suite of Pipedream automations designed to streamline billing and invoicing processes. Its primary goal is to capture billing data, shipping charges, and additional costs from various sources—specifically ShipHero, Zoho, and manually uploaded CSVs—process that data, and automatically synchronize it with QuickBooks Online (QBO) by generating and updating invoices.

## How the Automation Works
The automation relies on multiple interconnected Pipedream workflows. These workflows ingest data through APIs and webhooks (Google Drive file events, Email attachments, scheduled triggers), parse and group the line items, map them to standard QBO products and services, and then use the QBO API to create or append to invoices.

### Main Automation Flow (End-to-End Billing)
The core billing pipeline operates sequentially across three workflows:

1. **Automated Billing Information Part 1** 
   - **Trigger**: Schedule or manual event.
   - **Action**: Authenticates with ShipHero to fetch recent bills and charges. It filters the relevant charge data, lists the URLs, and compiles this into CSV files which are subsequently uploaded to a designated Google Drive folder.

2. **Automated Billing Information Part 2** 
   - **Trigger**: New file creation event in Google Drive (from Part 1).
   - **Action**: Downloads the uploaded CSV, parses the data, and groups charges based on the customer. It maps the ShipHero fee types to the corresponding QBO products and services, validates references, and calculates additional weight surcharges. Finally, it formats the payload and generates a new QBO Invoice, concluding with an email notification confirming the invoice creation.

3. **Automated Zoho Invoice Update**
   - **Trigger**: New incoming email containing a Zoho CSV attachment.
   - **Action**: Downloads the email attachment, parses the Zoho CSV to extract costs, administrative time values, and additional fees. It then matches these costs to the newly created (or existing) QBO invoice and appends the Zoho charges as new lines. A summary email is sent once the update completes.

### Supplemental Workflows
In addition to the main pipeline, this repository handles specific external charges through targeted automations:

- **Invoice Integration**
  - Works similarly to "Automated Billing Information Part 2". It triggers off a Google Drive event, parses CSV data, maps charges, calculates weight surcharges, and creates a QBO invoice. It is designed for standard invoice generation without the final email notification step.
  
- **FBA Charges**
  - **Trigger**: Google Drive file event.
  - **Action**: Downloads and parses a CSV containing Fulfillment by Amazon (FBA) charges. It calculates the associated costs and directly appends these FBA lines to QBO.

- **Adjustment Charges Quickbooks**
  - **Trigger**: Google Drive file event.
  - **Action**: Downloads and parses a CSV containing billing adjustments. It formats these adjustments and appends the adjustment lines to QBO.

*(Note: Inactive workflows and older iterations have been excluded from this documentation.)*
