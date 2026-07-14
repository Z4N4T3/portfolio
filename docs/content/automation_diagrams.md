# QBO Automation Diagrams

This document contains Mermaid diagrams for the Pipedream automations in this repository. These automations process billing and charge data (e.g., from ShipHero and Zoho) and sync them to QuickBooks.

## 1. Automated Billing Information Part 1
This automation triggers on a schedule or event, fetches billing information from ShipHero, filters charges, and uploads the data as CSVs to Google Drive.

```mermaid
graph TD
    Trigger([Trigger]) --> Access[Access: Authenticate with ShipHero]
    Access --> Billing_Information[Billing Information: Fetch bills]
    Billing_Information --> Filter_Charges[Filter Charges & List URLs]
    Filter_Charges --> Download_Csv[Download CSV: Upload files to Google Drive]
    Download_Csv -.-> Send_Email([Send Email Notification: Disabled])
```

## 2. Automated Billing Information Part 2
This automation picks up the CSVs uploaded to Google Drive, processes the charges, maps them to QuickBooks services, calculates surcharges, and generates the QuickBooks invoice.

```mermaid
graph TD
    Trigger([Trigger: Google Drive Event]) --> get_file_by_id[Get File by ID]
    get_file_by_id --> download_file[Download File to /tmp/input.csv]
    download_file --> parse_csv[Parse CSV]
    parse_csv --> Extract_customer_module[Extract Customer Name]
    Extract_customer_module --> Group_charges[Group Charges]
    Group_charges --> Fee_Type_To_Product_Service[Map Fee Types to QBO Products/Services]
    Fee_Type_To_Product_Service --> Delay[Delay]
    Delay --> Validate_Filter_ItemRefs[Validate & Filter ItemRefs]
    Validate_Filter_ItemRefs --> Search_customers[Search QBO Customers]
    Search_customers --> Format_invoice_payload[Format Invoice Payload]
    Format_invoice_payload --> Calculate_Weight_Surcharge[Calculate Weight Surcharge]
    Calculate_Weight_Surcharge --> Invoice[Create QBO Invoice]
    Invoice --> Email[Send Email Notification: Invoice Created]
```

## 3. Invoice Integration
Similar to Part 2, this workflow integrates invoices based on Google Drive file events but doesn't include the final email notification step.

```mermaid
graph TD
    Trigger([Trigger: Google Drive Event]) --> get_file_by_id[Get File by ID]
    get_file_by_id --> download_file[Download File to /tmp/input.csv]
    download_file --> parse_csv[Parse CSV]
    parse_csv --> Extract_customer_module[Extract Customer Name]
    Extract_customer_module --> Group_charges[Group Charges]
    Group_charges --> Fee_Type_To_Product_Service[Map Fee Types to QBO Products/Services]
    Fee_Type_To_Product_Service --> Delay[Delay]
    Delay --> Validate_Filter_ItemRefs[Validate & Filter ItemRefs]
    Validate_Filter_ItemRefs --> Search_customers[Search QBO Customers]
    Search_customers --> Format_invoice_payload[Format Invoice Payload]
    Format_invoice_payload --> Calculate_Weight_Surcharge[Calculate Weight Surcharge]
    Calculate_Weight_Surcharge --> Invoice[Create QBO Invoice]
```

## 4. FBA Charges
Downloads a CSV of FBA charges from Google Drive, calculates charges, and appends FBA lines to Quickbooks.

```mermaid
graph TD
    Trigger([Trigger: Google Drive Event]) --> get_file_by_id[Get File by ID]
    get_file_by_id --> download_file[Download File to /tmp/input.csv]
    download_file --> Download_and_Parse_CSV[Parse CSV]
    Download_and_Parse_CSV --> Calculate_Charges[Calculate Charges]
    Calculate_Charges --> Append_FBA_Lines[Append FBA Lines to QBO]
```

## 5. Adjustment Charges Quickbooks
Processes an adjustments CSV and appends the adjustment lines to Quickbooks.

```mermaid
graph TD
    Trigger([Trigger: Google Drive Event]) --> get_file_by_id[Get File by ID]
    get_file_by_id --> download_file[Download File to /tmp/input.csv]
    download_file --> Download_and_Parse_CSV[Parse CSV]
    Download_and_Parse_CSV --> Append_Adjustment_Line[Append Adjustment Line to QBO]
```

## 6. Automated Zoho Invoice Update
Fetches an attachment (via Gmail), parses the CSV, extracts costs, and appends the invoice data to Quickbooks.

```mermaid
graph TD
    Trigger([Trigger: Email Event]) --> Download_Attachment[Download Attachment from Gmail]
    Download_Attachment --> Parse_CSV[Parse CSV]
    Parse_CSV --> Extract_Cost[Extract Cost Data]
    Extract_Cost --> Append_Invoice[Append Invoice to QBO]
    Append_Invoice --> send_email[Send Summary Email]
```

## 7. Zoho Invoice Update (Inactive)
An older/alternative version of the Zoho Invoice update triggered by a Google Drive event.

```mermaid
graph TD
    Trigger([Trigger: Google Drive Event]) --> get_file_by_id[Get File by ID]
    get_file_by_id --> download_file[Download File to /tmp/input.csv]
    download_file --> Extract_Cost[Extract Cost Data]
    Extract_Cost --> Append_Invoice[Append Invoice to QBO]
```

## 8. Main Automation Flow (End-to-End)
This diagram illustrates the complete, high-level lifecycle combining ShipHero data capture, invoice generation, and the addition of Zoho charges.

```mermaid
graph TD
    %% Part 1: Automated Billing Information Part 1
    subgraph Part1 [Part 1: ShipHero Data Capture]
        Trigger1([Trigger/Schedule]) --> FetchSH[Fetch ShipHero Bills]
        FetchSH --> Filter_Charges[Filter Charges]
        Filter_Charges --> UploadDrive[Upload CSVs to Google Drive]
    end

    %% Part 2: Automated Billing Information Part 2
    subgraph Part2 [Part 2: QBO Invoice Creation]
        UploadDrive -- "Google Drive Event" --> GetCSV[Download CSV]
        GetCSV --> ParseCSV[Parse & Group Charges]
        ParseCSV --> MapQBO[Map to QBO Products/Services]
        MapQBO --> Invoice[Create Invoice in QuickBooks]
        Invoice --> Notify[Send Invoice Creation Notification]
    end

    %% Zoho Update
    subgraph Zoho [Automated Zoho Invoice Update]
        TriggerZoho([Trigger: Email with Zoho CSV]) --> Download_Attachment[Download Zoho Attachment]
        Download_Attachment --> Parse_Zoho_CSV[Parse Zoho Costs]
        Invoice -. "Existing Invoice" .-> Append_Invoice
        Parse_Zoho_CSV --> Append_Invoice[Append Zoho Charges to QBO Invoice]
        Append_Invoice --> send_email[Send Final Summary Email]
    end
```
