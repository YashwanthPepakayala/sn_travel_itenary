import '@servicenow/sdk/global'
import { 
    Table, 
    StringColumn, 
    DateTimeColumn, 
    DateColumn,
    ReferenceColumn, 
    BooleanColumn,
    IntegerColumn
} from '@servicenow/sdk/core'

// COMPREHENSIVE DOCUMENT MANAGEMENT TABLE
export const x_1595394_travel_r_travel_document = Table({
    name: 'x_1595394_travel_r_travel_document',
    label: 'Travel Document',
    schema: {
        travel_request: ReferenceColumn({
            label: 'Travel Request',
            reference: 'x_1595394_travel_r_travel_request',
            mandatory: true
        }),
        
        // DOCUMENT CLASSIFICATION
        document_type: StringColumn({
            label: 'Document Type',
            choices: {
                passport: { label: 'Passport', sequence: 0 },
                visa: { label: 'Visa', sequence: 1 },
                drivers_license: { label: 'Driver\'s License', sequence: 2 },
                national_id: { label: 'National ID', sequence: 3 },
                flight_ticket: { label: 'Flight Ticket', sequence: 4 },
                train_ticket: { label: 'Train Ticket', sequence: 5 },
                hotel_booking: { label: 'Hotel Booking Confirmation', sequence: 6 },
                car_rental: { label: 'Car Rental Confirmation', sequence: 7 },
                travel_insurance: { label: 'Travel Insurance Policy', sequence: 8 },
                vaccination_cert: { label: 'Vaccination Certificate', sequence: 9 },
                health_cert: { label: 'Health Certificate', sequence: 10 },
                work_permit: { label: 'Work Permit', sequence: 11 },
                invitation_letter: { label: 'Invitation Letter', sequence: 12 },
                conference_registration: { label: 'Conference Registration', sequence: 13 },
                expense_receipt: { label: 'Expense Receipt', sequence: 14 },
                expense_report: { label: 'Expense Report', sequence: 15 },
                emergency_contact: { label: 'Emergency Contact Info', sequence: 16 },
                itinerary: { label: 'Travel Itinerary', sequence: 17 },
                approval_form: { label: 'Approval Form', sequence: 18 },
                customs_declaration: { label: 'Customs Declaration', sequence: 19 },
                other: { label: 'Other Document', sequence: 20 }
            },
            mandatory: true
        }),
        
        document_category: StringColumn({
            label: 'Document Category',
            choices: {
                identification: { label: 'Identification', sequence: 0 },
                travel_authorization: { label: 'Travel Authorization', sequence: 1 },
                booking_confirmation: { label: 'Booking Confirmation', sequence: 2 },
                financial: { label: 'Financial Document', sequence: 3 },
                health_safety: { label: 'Health & Safety', sequence: 4 },
                business: { label: 'Business Document', sequence: 5 },
                compliance: { label: 'Compliance Document', sequence: 6 }
            },
            mandatory: true
        }),
        
        // FILE INFORMATION
        file_name: StringColumn({
            label: 'File Name',
            maxLength: 255,
            mandatory: true
        }),
        original_file_name: StringColumn({
            label: 'Original File Name',
            maxLength: 255
        }),
        file_size: IntegerColumn({
            label: 'File Size (bytes)'
        }),
        file_type: StringColumn({
            label: 'File Type',
            choices: {
                pdf: { label: 'PDF', sequence: 0 },
                jpg: { label: 'JPEG Image', sequence: 1 },
                png: { label: 'PNG Image', sequence: 2 },
                doc: { label: 'Word Document', sequence: 3 },
                docx: { label: 'Word Document (DOCX)', sequence: 4 },
                xls: { label: 'Excel Spreadsheet', sequence: 5 },
                xlsx: { label: 'Excel Spreadsheet (XLSX)', sequence: 6 },
                txt: { label: 'Text File', sequence: 7 },
                other: { label: 'Other', sequence: 8 }
            }
        }),
        mime_type: StringColumn({
            label: 'MIME Type',
            maxLength: 100
        }),
        
        // DOCUMENT DETAILS
        document_number: StringColumn({
            label: 'Document Number',
            maxLength: 100
        }),
        issuing_authority: StringColumn({
            label: 'Issuing Authority',
            maxLength: 200
        }),
        issuing_country: StringColumn({
            label: 'Issuing Country',
            maxLength: 100
        }),
        issue_date: DateColumn({
            label: 'Issue Date'
        }),
        expiry_date: DateColumn({
            label: 'Expiry Date'
        }),
        
        // DOCUMENT STATUS & MANAGEMENT
        status: StringColumn({
            label: 'Document Status',
            choices: {
                uploaded: { label: 'Uploaded', sequence: 0 },
                pending_review: { label: 'Pending Review', sequence: 1 },
                under_review: { label: 'Under Review', sequence: 2 },
                approved: { label: 'Approved', sequence: 3 },
                rejected: { label: 'Rejected', sequence: 4 },
                expired: { label: 'Expired', sequence: 5 },
                archived: { label: 'Archived', sequence: 6 },
                requires_update: { label: 'Requires Update', sequence: 7 }
            },
            defaultValue: 'uploaded',
            mandatory: true
        }),
        
        // REQUIREMENTS & COMPLIANCE
        is_mandatory: BooleanColumn({
            label: 'Mandatory Document',
            defaultValue: false
        }),
        is_sensitive: BooleanColumn({
            label: 'Contains Sensitive Information',
            defaultValue: false
        }),
        compliance_required: BooleanColumn({
            label: 'Compliance Review Required',
            defaultValue: false
        }),
        
        // VERIFICATION & VALIDATION
        verification_status: StringColumn({
            label: 'Verification Status',
            choices: {
                not_verified: { label: 'Not Verified', sequence: 0 },
                pending_verification: { label: 'Pending Verification', sequence: 1 },
                verified: { label: 'Verified', sequence: 2 },
                verification_failed: { label: 'Verification Failed', sequence: 3 },
                requires_reverification: { label: 'Requires Re-verification', sequence: 4 }
            },
            defaultValue: 'not_verified'
        }),
        verified_by: ReferenceColumn({
            label: 'Verified By',
            reference: 'sys_user'
        }),
        verification_date: DateTimeColumn({
            label: 'Verification Date'
        }),
        verification_notes: StringColumn({
            label: 'Verification Notes',
            maxLength: 1000
        }),
        
        // DESCRIPTION & METADATA
        description: StringColumn({
            label: 'Description',
            maxLength: 500
        }),
        keywords: StringColumn({
            label: 'Keywords (for search)',
            maxLength: 500
        }),
        language: StringColumn({
            label: 'Document Language',
            maxLength: 50
        }),
        
        // UPLOAD & PROCESSING
        uploaded_by: ReferenceColumn({
            label: 'Uploaded By',
            reference: 'sys_user',
            mandatory: true
        }),
        upload_date: DateTimeColumn({
            label: 'Upload Date',
            mandatory: true
        }),
        upload_method: StringColumn({
            label: 'Upload Method',
            choices: {
                web_interface: { label: 'Web Interface', sequence: 0 },
                mobile_app: { label: 'Mobile App', sequence: 1 },
                email: { label: 'Email Attachment', sequence: 2 },
                api: { label: 'API Upload', sequence: 3 },
                batch_import: { label: 'Batch Import', sequence: 4 }
            },
            defaultValue: 'web_interface'
        }),
        
        // STORAGE & ACCESS
        attachment_id: StringColumn({
            label: 'Attachment System ID',
            maxLength: 32
        }),
        storage_location: StringColumn({
            label: 'Storage Location',
            maxLength: 500
        }),
        access_count: IntegerColumn({
            label: 'Access Count',
            defaultValue: 0
        }),
        last_accessed: DateTimeColumn({
            label: 'Last Accessed Date'
        }),
        
        // VERSION CONTROL
        version: StringColumn({
            label: 'Version',
            maxLength: 20,
            defaultValue: '1.0'
        }),
        previous_version: ReferenceColumn({
            label: 'Previous Version',
            reference: 'x_1595394_travel_r_travel_document'
        }),
        is_latest_version: BooleanColumn({
            label: 'Is Latest Version',
            defaultValue: true
        }),
        
        // SECURITY & ENCRYPTION
        is_encrypted: BooleanColumn({
            label: 'File Encrypted',
            defaultValue: false
        }),
        encryption_method: StringColumn({
            label: 'Encryption Method',
            maxLength: 100
        }),
        password_protected: BooleanColumn({
            label: 'Password Protected',
            defaultValue: false
        }),
        
        // OCR & TEXT EXTRACTION
        ocr_processed: BooleanColumn({
            label: 'OCR Processed',
            defaultValue: false
        }),
        extracted_text: StringColumn({
            label: 'Extracted Text (OCR)',
            maxLength: 4000
        }),
        ocr_confidence: IntegerColumn({
            label: 'OCR Confidence (%)'
        }),
        
        // EXPIRY & RENEWAL TRACKING
        expiry_notification_sent: BooleanColumn({
            label: 'Expiry Notification Sent',
            defaultValue: false
        }),
        renewal_required: BooleanColumn({
            label: 'Renewal Required',
            defaultValue: false
        }),
        renewal_deadline: DateColumn({
            label: 'Renewal Deadline'
        }),
        
        // AUDIT & COMPLIANCE
        retention_period_days: IntegerColumn({
            label: 'Retention Period (Days)'
        }),
        destruction_date: DateColumn({
            label: 'Scheduled Destruction Date'
        }),
        legal_hold: BooleanColumn({
            label: 'Legal Hold Applied',
            defaultValue: false
        }),
        
        // SHARING & PERMISSIONS
        sharing_permissions: StringColumn({
            label: 'Sharing Permissions',
            choices: {
                private: { label: 'Private (Uploader Only)', sequence: 0 },
                requester_only: { label: 'Requester Only', sequence: 1 },
                approval_team: { label: 'Approval Team', sequence: 2 },
                hr_team: { label: 'HR Team', sequence: 3 },
                finance_team: { label: 'Finance Team', sequence: 4 },
                public: { label: 'Public (All Users)', sequence: 5 }
            },
            defaultValue: 'requester_only'
        }),
        
        // NOTIFICATIONS & ALERTS
        requires_notification: BooleanColumn({
            label: 'Requires Notification',
            defaultValue: false
        }),
        notification_recipients: StringColumn({
            label: 'Notification Recipients',
            maxLength: 1000
        }),
        
        // INTEGRATION & EXTERNAL SYSTEMS
        external_document_id: StringColumn({
            label: 'External Document ID',
            maxLength: 100
        }),
        source_system: StringColumn({
            label: 'Source System',
            maxLength: 100
        }),
        sync_status: StringColumn({
            label: 'Sync Status',
            choices: {
                pending: { label: 'Pending Sync', sequence: 0 },
                synced: { label: 'Synced', sequence: 1 },
                failed: { label: 'Sync Failed', sequence: 2 },
                not_applicable: { label: 'Not Applicable', sequence: 3 }
            },
            defaultValue: 'not_applicable'
        })
    }
})