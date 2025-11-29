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

// TRAVEL POLICY MANAGEMENT TABLE
export const x_1595394_travel_r_travel_policy = Table({
    name: 'x_1595394_travel_r_travel_policy',
    label: 'Travel Policy',
    schema: {
        // POLICY IDENTIFICATION
        policy_name: StringColumn({
            label: 'Policy Name',
            maxLength: 200,
            mandatory: true
        }),
        policy_code: StringColumn({
            label: 'Policy Code',
            maxLength: 50,
            mandatory: true
        }),
        policy_type: StringColumn({
            label: 'Policy Type',
            choices: {
                expense_limits: { label: 'Expense Limits', sequence: 0 },
                booking_rules: { label: 'Booking Rules', sequence: 1 },
                approval_matrix: { label: 'Approval Matrix', sequence: 2 },
                travel_restrictions: { label: 'Travel Restrictions', sequence: 3 },
                safety_security: { label: 'Safety & Security', sequence: 4 },
                compliance: { label: 'Compliance Requirements', sequence: 5 },
                reimbursement: { label: 'Reimbursement Rules', sequence: 6 }
            },
            mandatory: true
        }),
        
        // POLICY SCOPE
        applies_to: StringColumn({
            label: 'Applies To',
            choices: {
                all_employees: { label: 'All Employees', sequence: 0 },
                specific_departments: { label: 'Specific Departments', sequence: 1 },
                job_levels: { label: 'Job Levels', sequence: 2 },
                locations: { label: 'Specific Locations', sequence: 3 },
                travel_types: { label: 'Travel Types', sequence: 4 }
            },
            mandatory: true
        }),
        target_departments: StringColumn({
            label: 'Target Departments',
            maxLength: 500
        }),
        target_job_levels: StringColumn({
            label: 'Target Job Levels',
            maxLength: 500
        }),
        geographic_scope: StringColumn({
            label: 'Geographic Scope',
            choices: {
                global: { label: 'Global', sequence: 0 },
                regional: { label: 'Regional', sequence: 1 },
                country_specific: { label: 'Country Specific', sequence: 2 },
                location_specific: { label: 'Location Specific', sequence: 3 }
            }
        }),
        
        // POLICY CONTENT
        policy_description: StringColumn({
            label: 'Policy Description',
            maxLength: 2000,
            mandatory: true
        }),
        policy_rules: StringColumn({
            label: 'Policy Rules (JSON)',
            maxLength: 4000
        }),
        
        // EXPENSE LIMITS
        domestic_flight_limit: DecimalColumn({
            label: 'Domestic Flight Limit',
            scale: 2
        }),
        international_flight_limit: DecimalColumn({
            label: 'International Flight Limit',
            scale: 2
        }),
        hotel_limit_per_night: DecimalColumn({
            label: 'Hotel Limit Per Night',
            scale: 2
        }),
        meal_limit_per_day: DecimalColumn({
            label: 'Meal Limit Per Day',
            scale: 2
        }),
        car_rental_limit_per_day: DecimalColumn({
            label: 'Car Rental Limit Per Day',
            scale: 2
        }),
        
        // STATUS & VERSIONING
        status: StringColumn({
            label: 'Policy Status',
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                under_review: { label: 'Under Review', sequence: 1 },
                approved: { label: 'Approved', sequence: 2 },
                active: { label: 'Active', sequence: 3 },
                suspended: { label: 'Suspended', sequence: 4 },
                archived: { label: 'Archived', sequence: 5 }
            },
            defaultValue: 'draft',
            mandatory: true
        }),
        version: StringColumn({
            label: 'Version',
            maxLength: 20,
            defaultValue: '1.0'
        }),
        
        // EFFECTIVE DATES
        effective_date: DateColumn({
            label: 'Effective Date',
            mandatory: true
        }),
        expiry_date: DateColumn({
            label: 'Expiry Date'
        }),
        last_review_date: DateColumn({
            label: 'Last Review Date'
        }),
        next_review_date: DateColumn({
            label: 'Next Review Date'
        }),
        
        // APPROVAL & OWNERSHIP
        policy_owner: ReferenceColumn({
            label: 'Policy Owner',
            reference: 'sys_user',
            mandatory: true
        }),
        approved_by: ReferenceColumn({
            label: 'Approved By',
            reference: 'sys_user'
        }),
        approval_date: DateColumn({
            label: 'Approval Date'
        }),
        
        // ENFORCEMENT
        enforcement_level: StringColumn({
            label: 'Enforcement Level',
            choices: {
                advisory: { label: 'Advisory', sequence: 0 },
                warning: { label: 'Warning', sequence: 1 },
                hard_stop: { label: 'Hard Stop', sequence: 2 },
                exception_required: { label: 'Exception Required', sequence: 3 }
            },
            defaultValue: 'warning'
        }),
        auto_enforcement: BooleanColumn({
            label: 'Automatic Enforcement',
            defaultValue: true
        }),
        
        // EXCEPTIONS
        allows_exceptions: BooleanColumn({
            label: 'Allows Exceptions',
            defaultValue: true
        }),
        exception_approval_required: BooleanColumn({
            label: 'Exception Approval Required',
            defaultValue: true
        }),
        exception_approvers: StringColumn({
            label: 'Exception Approvers',
            maxLength: 500
        })
    }
})

// VENDOR/SUPPLIER MANAGEMENT TABLE
export const x_1595394_travel_r_travel_vendor = Table({
    name: 'x_1595394_travel_r_travel_vendor',
    label: 'Travel Vendor',
    schema: {
        // VENDOR IDENTIFICATION
        vendor_name: StringColumn({
            label: 'Vendor Name',
            maxLength: 200,
            mandatory: true
        }),
        vendor_code: StringColumn({
            label: 'Vendor Code',
            maxLength: 50,
            mandatory: true
        }),
        vendor_type: StringColumn({
            label: 'Vendor Type',
            choices: {
                airline: { label: 'Airline', sequence: 0 },
                hotel_chain: { label: 'Hotel Chain', sequence: 1 },
                car_rental: { label: 'Car Rental', sequence: 2 },
                travel_agency: { label: 'Travel Agency', sequence: 3 },
                corporate_travel: { label: 'Corporate Travel Management', sequence: 4 },
                ground_transport: { label: 'Ground Transportation', sequence: 5 },
                restaurant: { label: 'Restaurant/Catering', sequence: 6 },
                conference_venue: { label: 'Conference Venue', sequence: 7 },
                insurance: { label: 'Travel Insurance', sequence: 8 },
                other: { label: 'Other', sequence: 9 }
            },
            mandatory: true
        }),
        
        // CONTACT INFORMATION
        primary_contact: StringColumn({
            label: 'Primary Contact',
            maxLength: 200
        }),
        phone_number: StringColumn({
            label: 'Phone Number',
            maxLength: 50
        }),
        email: StringColumn({
            label: 'Email Address',
            maxLength: 200
        }),
        website: StringColumn({
            label: 'Website',
            maxLength: 300
        }),
        
        // ADDRESS INFORMATION
        address_line1: StringColumn({
            label: 'Address Line 1',
            maxLength: 200
        }),
        address_line2: StringColumn({
            label: 'Address Line 2',
            maxLength: 200
        }),
        city: StringColumn({
            label: 'City',
            maxLength: 100
        }),
        state_province: StringColumn({
            label: 'State/Province',
            maxLength: 100
        }),
        postal_code: StringColumn({
            label: 'Postal Code',
            maxLength: 20
        }),
        country: StringColumn({
            label: 'Country',
            maxLength: 100
        }),
        
        // BUSINESS DETAILS
        business_registration: StringColumn({
            label: 'Business Registration Number',
            maxLength: 100
        }),
        tax_id: StringColumn({
            label: 'Tax ID',
            maxLength: 100
        }),
        
        // CONTRACT & FINANCIAL
        contract_start_date: DateColumn({
            label: 'Contract Start Date'
        }),
        contract_end_date: DateColumn({
            label: 'Contract End Date'
        }),
        contract_value: DecimalColumn({
            label: 'Annual Contract Value',
            scale: 2
        }),
        payment_terms: StringColumn({
            label: 'Payment Terms',
            maxLength: 200
        }),
        discount_rate: DecimalColumn({
            label: 'Negotiated Discount Rate (%)',
            scale: 2
        }),
        
        // STATUS & PERFORMANCE
        status: StringColumn({
            label: 'Vendor Status',
            choices: {
                active: { label: 'Active', sequence: 0 },
                inactive: { label: 'Inactive', sequence: 1 },
                under_review: { label: 'Under Review', sequence: 2 },
                suspended: { label: 'Suspended', sequence: 3 },
                terminated: { label: 'Terminated', sequence: 4 }
            },
            defaultValue: 'active',
            mandatory: true
        }),
        performance_rating: StringColumn({
            label: 'Performance Rating',
            choices: {
                excellent: { label: 'Excellent', sequence: 0 },
                good: { label: 'Good', sequence: 1 },
                satisfactory: { label: 'Satisfactory', sequence: 2 },
                needs_improvement: { label: 'Needs Improvement', sequence: 3 },
                poor: { label: 'Poor', sequence: 4 }
            }
        }),
        
        // COMPLIANCE & CERTIFICATIONS
        insurance_certificate: BooleanColumn({
            label: 'Insurance Certificate on File',
            defaultValue: false
        }),
        safety_certifications: StringColumn({
            label: 'Safety Certifications',
            maxLength: 500
        }),
        compliance_status: StringColumn({
            label: 'Compliance Status',
            choices: {
                compliant: { label: 'Compliant', sequence: 0 },
                non_compliant: { label: 'Non-Compliant', sequence: 1 },
                pending_review: { label: 'Pending Review', sequence: 2 }
            },
            defaultValue: 'pending_review'
        })
    }
})

// TRAVEL TEMPLATES TABLE
export const x_1595394_travel_r_travel_template = Table({
    name: 'x_1595394_travel_r_travel_template',
    label: 'Travel Template',
    schema: {
        // TEMPLATE IDENTIFICATION
        template_name: StringColumn({
            label: 'Template Name',
            maxLength: 200,
            mandatory: true
        }),
        template_code: StringColumn({
            label: 'Template Code',
            maxLength: 50,
            mandatory: true
        }),
        template_type: StringColumn({
            label: 'Template Type',
            choices: {
                standard_trip: { label: 'Standard Business Trip', sequence: 0 },
                conference: { label: 'Conference/Event', sequence: 1 },
                training: { label: 'Training Program', sequence: 2 },
                site_visit: { label: 'Site Visit', sequence: 3 },
                client_meeting: { label: 'Client Meeting', sequence: 4 },
                sales_trip: { label: 'Sales Trip', sequence: 5 },
                emergency_travel: { label: 'Emergency Travel', sequence: 6 }
            },
            mandatory: true
        }),
        
        // TEMPLATE CONTENT
        description: StringColumn({
            label: 'Template Description',
            maxLength: 1000
        }),
        default_duration_days: IntegerColumn({
            label: 'Default Duration (Days)'
        }),
        default_purpose: StringColumn({
            label: 'Default Purpose',
            maxLength: 500
        }),
        
        // DEFAULT SETTINGS
        default_travel_class: StringColumn({
            label: 'Default Travel Class',
            choices: {
                economy: { label: 'Economy', sequence: 0 },
                premium_economy: { label: 'Premium Economy', sequence: 1 },
                business: { label: 'Business', sequence: 2 },
                first: { label: 'First Class', sequence: 3 }
            }
        }),
        default_accommodation: StringColumn({
            label: 'Default Accommodation Type',
            maxLength: 100
        }),
        includes_car_rental: BooleanColumn({
            label: 'Includes Car Rental',
            defaultValue: false
        }),
        
        // ESTIMATED COSTS
        estimated_flight_cost: DecimalColumn({
            label: 'Estimated Flight Cost',
            scale: 2
        }),
        estimated_hotel_cost: DecimalColumn({
            label: 'Estimated Hotel Cost',
            scale: 2
        }),
        estimated_total_cost: DecimalColumn({
            label: 'Estimated Total Cost',
            scale: 2
        }),
        
        // TEMPLATE STATUS
        status: StringColumn({
            label: 'Template Status',
            choices: {
                active: { label: 'Active', sequence: 0 },
                inactive: { label: 'Inactive', sequence: 1 },
                under_review: { label: 'Under Review', sequence: 2 }
            },
            defaultValue: 'active',
            mandatory: true
        }),
        
        // USAGE & ANALYTICS
        usage_count: IntegerColumn({
            label: 'Usage Count',
            defaultValue: 0
        }),
        last_used_date: DateTimeColumn({
            label: 'Last Used Date'
        }),
        
        // TEMPLATE OWNERSHIP
        created_by: ReferenceColumn({
            label: 'Created By',
            reference: 'sys_user',
            mandatory: true
        }),
        template_owner: ReferenceColumn({
            label: 'Template Owner',
            reference: 'sys_user'
        }),
        
        // PRE-CONFIGURED ITINERARY
        template_itinerary: StringColumn({
            label: 'Template Itinerary (JSON)',
            maxLength: 4000
        }),
        required_documents: StringColumn({
            label: 'Required Documents',
            maxLength: 1000
        }),
        special_instructions: StringColumn({
            label: 'Special Instructions',
            maxLength: 1000
        })
    }
})