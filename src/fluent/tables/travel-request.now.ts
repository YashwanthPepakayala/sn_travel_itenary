import '@servicenow/sdk/global'
import { 
    Table, 
    StringColumn, 
    DateTimeColumn, 
    DateColumn,
    ReferenceColumn, 
    BooleanColumn,
    DecimalColumn,
    IntegerColumn
} from '@servicenow/sdk/core'

// MAIN TRAVEL REQUEST TABLE - ENTERPRISE GRADE
export const x_1595394_travel_r_travel_request = Table({
    name: 'x_1595394_travel_r_travel_request',
    label: 'Travel Request',
    auto_number: {
        prefix: 'TR',
        suffix: ''
    },
    schema: {
        // BASIC REQUEST INFO
        requested_by: ReferenceColumn({
            label: 'Requested By',
            reference: 'sys_user',
            mandatory: true
        }),
        destination_country: StringColumn({
            label: 'Destination Country',
            maxLength: 100,
            mandatory: true
        }),
        destination_city: StringColumn({
            label: 'Destination City',
            maxLength: 100,
            mandatory: true
        }),
        destination_address: StringColumn({
            label: 'Destination Address',
            maxLength: 500
        }),
        
        // TRAVEL DATES & DURATION
        start_date: DateColumn({
            label: 'Start Date',
            mandatory: true
        }),
        end_date: DateColumn({
            label: 'End Date',
            mandatory: true
        }),
        duration_days: IntegerColumn({
            label: 'Duration (Days)'
        }),
        departure_time: StringColumn({
            label: 'Preferred Departure Time',
            maxLength: 20
        }),
        return_time: StringColumn({
            label: 'Preferred Return Time',
            maxLength: 20
        }),
        
        // BUSINESS PURPOSE & DETAILS
        purpose: StringColumn({
            label: 'Business Purpose',
            maxLength: 500,
            mandatory: true
        }),
        purpose_category: StringColumn({
            label: 'Purpose Category',
            choices: {
                client_meeting: { label: 'Client Meeting', sequence: 0 },
                conference: { label: 'Conference/Event', sequence: 1 },
                training: { label: 'Training/Workshop', sequence: 2 },
                site_visit: { label: 'Site Visit', sequence: 3 },
                negotiation: { label: 'Business Negotiation', sequence: 4 },
                project_work: { label: 'Project Work', sequence: 5 },
                sales_meeting: { label: 'Sales Meeting', sequence: 6 },
                audit: { label: 'Audit/Inspection', sequence: 7 },
                other: { label: 'Other', sequence: 8 }
            },
            mandatory: true
        }),
        project_code: StringColumn({
            label: 'Project/Cost Center Code',
            maxLength: 50
        }),
        
        // COST & BUDGET
        estimated_cost: DecimalColumn({
            label: 'Estimated Total Cost',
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
        budget_approved: DecimalColumn({
            label: 'Approved Budget',
            scale: 2
        }),
        
        // TRAVEL PREFERENCES
        travel_class: StringColumn({
            label: 'Travel Class',
            choices: {
                economy: { label: 'Economy', sequence: 0 },
                premium_economy: { label: 'Premium Economy', sequence: 1 },
                business: { label: 'Business', sequence: 2 },
                first: { label: 'First Class', sequence: 3 }
            },
            defaultValue: 'economy'
        }),
        accommodation_type: StringColumn({
            label: 'Accommodation Type',
            choices: {
                standard: { label: 'Standard Hotel', sequence: 0 },
                business: { label: 'Business Hotel', sequence: 1 },
                luxury: { label: 'Luxury Hotel', sequence: 2 },
                extended_stay: { label: 'Extended Stay', sequence: 3 },
                corporate_housing: { label: 'Corporate Housing', sequence: 4 }
            },
            defaultValue: 'standard'
        }),
        car_rental_required: BooleanColumn({
            label: 'Car Rental Required',
            defaultValue: false
        }),
        
        // STATUS & WORKFLOW
        status: StringColumn({
            label: 'Status',
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                submitted: { label: 'Submitted', sequence: 1 },
                pending_manager: { label: 'Pending Manager Approval', sequence: 2 },
                pending_finance: { label: 'Pending Finance Approval', sequence: 3 },
                pending_hr: { label: 'Pending HR Approval', sequence: 4 },
                approved: { label: 'Approved', sequence: 5 },
                rejected: { label: 'Rejected', sequence: 6 },
                cancelled: { label: 'Cancelled', sequence: 7 },
                booked: { label: 'Booked', sequence: 8 },
                in_progress: { label: 'In Progress', sequence: 9 },
                completed: { label: 'Completed', sequence: 10 }
            },
            defaultValue: 'draft',
            mandatory: true
        }),
        priority: StringColumn({
            label: 'Priority',
            choices: {
                low: { label: 'Low', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                high: { label: 'High', sequence: 2 },
                urgent: { label: 'Urgent', sequence: 3 },
                critical: { label: 'Critical', sequence: 4 }
            },
            defaultValue: 'medium'
        }),
        urgency: StringColumn({
            label: 'Urgency',
            choices: {
                low: { label: 'Low', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                high: { label: 'High', sequence: 2 }
            },
            defaultValue: 'medium'
        }),
        
        // APPROVAL TRACKING
        submitted_date: DateTimeColumn({
            label: 'Submitted Date'
        }),
        approved_date: DateTimeColumn({
            label: 'Final Approval Date'
        }),
        approved_by: ReferenceColumn({
            label: 'Final Approver',
            reference: 'sys_user'
        }),
        rejection_reason: StringColumn({
            label: 'Rejection Reason',
            maxLength: 1000
        }),
        
        // COMPLIANCE & POLICY
        policy_compliant: BooleanColumn({
            label: 'Policy Compliant',
            defaultValue: true
        }),
        policy_exceptions: StringColumn({
            label: 'Policy Exceptions',
            maxLength: 1000
        }),
        risk_assessment: StringColumn({
            label: 'Risk Assessment',
            choices: {
                low: { label: 'Low Risk', sequence: 0 },
                medium: { label: 'Medium Risk', sequence: 1 },
                high: { label: 'High Risk', sequence: 2 },
                critical: { label: 'Critical Risk', sequence: 3 }
            },
            defaultValue: 'low'
        }),
        
        // ADDITIONAL INFO
        special_requirements: StringColumn({
            label: 'Special Requirements',
            maxLength: 1000
        }),
        dietary_restrictions: StringColumn({
            label: 'Dietary Restrictions',
            maxLength: 500
        }),
        accessibility_needs: StringColumn({
            label: 'Accessibility Needs',
            maxLength: 500
        }),
        emergency_contact: ReferenceColumn({
            label: 'Emergency Contact',
            reference: 'sys_user'
        }),
        
        // BOOKING & CONFIRMATION
        booking_reference: StringColumn({
            label: 'Booking Reference',
            maxLength: 100
        }),
        travel_agent: StringColumn({
            label: 'Travel Agent/Agency',
            maxLength: 200
        }),
        
        // FINANCIAL TRACKING
        actual_cost: DecimalColumn({
            label: 'Actual Total Cost',
            scale: 2
        }),
        cost_variance: DecimalColumn({
            label: 'Cost Variance',
            scale: 2
        }),
        
        // CARBON FOOTPRINT & SUSTAINABILITY
        carbon_footprint: DecimalColumn({
            label: 'Estimated Carbon Footprint (kg CO2)',
            scale: 2
        }),
        sustainable_options: BooleanColumn({
            label: 'Sustainable Travel Options Considered',
            defaultValue: false
        })
    }
})