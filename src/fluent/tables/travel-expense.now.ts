import '@servicenow/sdk/global'
import { 
    Table, 
    StringColumn, 
    DateTimeColumn, 
    ReferenceColumn, 
    BooleanColumn,
    DecimalColumn,
    IntegerColumn
} from '@servicenow/sdk/core'

// ADVANCED EXPENSE MANAGEMENT TABLE
export const x_1595394_travel_r_travel_expense = Table({
    name: 'x_1595394_travel_r_travel_expense',
    label: 'Travel Expense',
    auto_number: {
        prefix: 'EXP',
        suffix: ''
    },
    schema: {
        travel_request: ReferenceColumn({
            label: 'Travel Request',
            reference: 'x_1595394_travel_r_travel_request',
            mandatory: true
        }),
        
        // EXPENSE CLASSIFICATION
        expense_category: StringColumn({
            label: 'Expense Category',
            choices: {
                airfare: { label: 'Airfare', sequence: 0 },
                train_fare: { label: 'Train Fare', sequence: 1 },
                ground_transport: { label: 'Ground Transportation', sequence: 2 },
                car_rental: { label: 'Car Rental', sequence: 3 },
                fuel: { label: 'Fuel', sequence: 4 },
                parking: { label: 'Parking', sequence: 5 },
                tolls: { label: 'Tolls', sequence: 6 },
                lodging: { label: 'Lodging', sequence: 7 },
                meals: { label: 'Meals', sequence: 8 },
                entertainment: { label: 'Business Entertainment', sequence: 9 },
                communication: { label: 'Communication', sequence: 10 },
                conference_fees: { label: 'Conference/Event Fees', sequence: 11 },
                training_fees: { label: 'Training Fees', sequence: 12 },
                visa_fees: { label: 'Visa/Documentation Fees', sequence: 13 },
                insurance: { label: 'Travel Insurance', sequence: 14 },
                medical: { label: 'Medical Expenses', sequence: 15 },
                supplies: { label: 'Business Supplies', sequence: 16 },
                tips_gratuities: { label: 'Tips & Gratuities', sequence: 17 },
                laundry: { label: 'Laundry/Dry Cleaning', sequence: 18 },
                other: { label: 'Other', sequence: 19 }
            },
            mandatory: true
        }),
        
        expense_subcategory: StringColumn({
            label: 'Expense Subcategory',
            maxLength: 100
        }),
        
        // FINANCIAL DETAILS
        amount: DecimalColumn({
            label: 'Amount',
            scale: 2,
            mandatory: true
        }),
        currency: StringColumn({
            label: 'Currency',
            choices: {
                usd: { label: 'USD', sequence: 0 },
                eur: { label: 'EUR', sequence: 1 },
                gbp: { label: 'GBP', sequence: 2 },
                cad: { label: 'CAD', sequence: 3 },
                aud: { label: 'AUD', sequence: 4 },
                jpy: { label: 'JPY', sequence: 5 },
                inr: { label: 'INR', sequence: 6 },
                cny: { label: 'CNY', sequence: 7 }
            },
            defaultValue: 'usd',
            mandatory: true
        }),
        exchange_rate: DecimalColumn({
            label: 'Exchange Rate',
            scale: 6
        }),
        amount_home_currency: DecimalColumn({
            label: 'Amount (Home Currency)',
            scale: 2
        }),
        
        // EXPENSE DETAILS
        expense_date: DateTimeColumn({
            label: 'Expense Date',
            mandatory: true
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500,
            mandatory: true
        }),
        vendor_name: StringColumn({
            label: 'Vendor/Merchant',
            maxLength: 200
        }),
        vendor_location: StringColumn({
            label: 'Vendor Location',
            maxLength: 300
        }),
        
        // PAYMENT METHOD & TRACKING
        payment_method: StringColumn({
            label: 'Payment Method',
            choices: {
                personal_card: { label: 'Personal Credit Card', sequence: 0 },
                corporate_card: { label: 'Corporate Credit Card', sequence: 1 },
                cash: { label: 'Cash', sequence: 2 },
                travel_advance: { label: 'Travel Advance', sequence: 3 },
                direct_billing: { label: 'Direct Billing', sequence: 4 },
                bank_transfer: { label: 'Bank Transfer', sequence: 5 }
            },
            mandatory: true
        }),
        card_last_four: StringColumn({
            label: 'Card Last 4 Digits',
            maxLength: 4
        }),
        transaction_id: StringColumn({
            label: 'Transaction ID',
            maxLength: 100
        }),
        
        // RECEIPT & DOCUMENTATION
        receipt_attached: BooleanColumn({
            label: 'Receipt Attached',
            defaultValue: false
        }),
        receipt_number: StringColumn({
            label: 'Receipt Number',
            maxLength: 100
        }),
        receipt_type: StringColumn({
            label: 'Receipt Type',
            choices: {
                original: { label: 'Original Receipt', sequence: 0 },
                copy: { label: 'Copy', sequence: 1 },
                digital: { label: 'Digital Receipt', sequence: 2 },
                reconstructed: { label: 'Reconstructed', sequence: 3 }
            }
        }),
        
        // APPROVAL & REIMBURSEMENT
        reimbursement_status: StringColumn({
            label: 'Reimbursement Status',
            choices: {
                pending: { label: 'Pending Review', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                paid: { label: 'Paid', sequence: 3 },
                disputed: { label: 'Disputed', sequence: 4 },
                on_hold: { label: 'On Hold', sequence: 5 }
            },
            defaultValue: 'pending',
            mandatory: true
        }),
        approved_amount: DecimalColumn({
            label: 'Approved Amount',
            scale: 2
        }),
        approved_by: ReferenceColumn({
            label: 'Approved By',
            reference: 'sys_user'
        }),
        approval_date: DateTimeColumn({
            label: 'Approval Date'
        }),
        rejection_reason: StringColumn({
            label: 'Rejection Reason',
            maxLength: 500
        }),
        
        // POLICY COMPLIANCE
        policy_compliant: BooleanColumn({
            label: 'Policy Compliant',
            defaultValue: true
        }),
        policy_violation_type: StringColumn({
            label: 'Policy Violation Type',
            choices: {
                amount_exceeded: { label: 'Amount Exceeded Limit', sequence: 0 },
                unauthorized_category: { label: 'Unauthorized Category', sequence: 1 },
                missing_receipt: { label: 'Missing Receipt', sequence: 2 },
                invalid_vendor: { label: 'Invalid Vendor', sequence: 3 },
                duplicate_expense: { label: 'Duplicate Expense', sequence: 4 },
                late_submission: { label: 'Late Submission', sequence: 5 },
                other: { label: 'Other Violation', sequence: 6 }
            }
        }),
        policy_violation_reason: StringColumn({
            label: 'Policy Violation Details',
            maxLength: 500
        }),
        
        // BUSINESS PURPOSE
        business_purpose: StringColumn({
            label: 'Business Purpose',
            maxLength: 500
        }),
        attendees: StringColumn({
            label: 'Attendees (for meals/entertainment)',
            maxLength: 1000
        }),
        
        // TAX & ACCOUNTING
        tax_amount: DecimalColumn({
            label: 'Tax Amount',
            scale: 2
        }),
        tax_rate: DecimalColumn({
            label: 'Tax Rate (%)',
            scale: 2
        }),
        gl_account: StringColumn({
            label: 'GL Account Code',
            maxLength: 50
        }),
        cost_center: StringColumn({
            label: 'Cost Center',
            maxLength: 50
        }),
        
        // ADDITIONAL TRACKING
        mileage: DecimalColumn({
            label: 'Mileage (for car expenses)',
            scale: 1
        }),
        mileage_rate: DecimalColumn({
            label: 'Mileage Rate',
            scale: 3
        }),
        
        // AUDIT TRAIL
        submitted_date: DateTimeColumn({
            label: 'Submitted Date'
        }),
        last_modified_date: DateTimeColumn({
            label: 'Last Modified Date'
        }),
        audit_notes: StringColumn({
            label: 'Audit Notes',
            maxLength: 1000
        }),
        
        // INTEGRATION FIELDS
        external_system_id: StringColumn({
            label: 'External System ID',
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