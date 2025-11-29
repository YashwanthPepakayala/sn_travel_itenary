import '@servicenow/sdk/global'
import { 
    Table, 
    StringColumn, 
    DateTimeColumn, 
    ReferenceColumn, 
    BooleanColumn,
    IntegerColumn
} from '@servicenow/sdk/core'

// ADVANCED APPROVAL WORKFLOW TABLE
export const x_1595394_travel_r_travel_approval = Table({
    name: 'x_1595394_travel_r_travel_approval',
    label: 'Travel Approval',
    schema: {
        travel_request: ReferenceColumn({
            label: 'Travel Request',
            reference: 'x_1595394_travel_r_travel_request',
            mandatory: true
        }),
        
        // APPROVER INFORMATION
        approver: ReferenceColumn({
            label: 'Approver',
            reference: 'sys_user',
            mandatory: true
        }),
        approver_role: StringColumn({
            label: 'Approver Role',
            choices: {
                direct_manager: { label: 'Direct Manager', sequence: 0 },
                senior_manager: { label: 'Senior Manager', sequence: 1 },
                director: { label: 'Director', sequence: 2 },
                finance_approver: { label: 'Finance Approver', sequence: 3 },
                hr_approver: { label: 'HR Approver', sequence: 4 },
                security_approver: { label: 'Security Approver', sequence: 5 },
                executive_approver: { label: 'Executive Approver', sequence: 6 },
                travel_admin: { label: 'Travel Administrator', sequence: 7 }
            },
            mandatory: true
        }),
        delegate: ReferenceColumn({
            label: 'Delegate (if applicable)',
            reference: 'sys_user'
        }),
        
        // APPROVAL LEVEL & SEQUENCE
        approval_level: StringColumn({
            label: 'Approval Level',
            choices: {
                level_1: { label: 'Level 1 - Manager', sequence: 0 },
                level_2: { label: 'Level 2 - Senior Manager', sequence: 1 },
                level_3: { label: 'Level 3 - Finance', sequence: 2 },
                level_4: { label: 'Level 4 - HR', sequence: 3 },
                level_5: { label: 'Level 5 - Executive', sequence: 4 },
                level_6: { label: 'Level 6 - Final Authority', sequence: 5 }
            },
            mandatory: true
        }),
        sequence: IntegerColumn({
            label: 'Approval Sequence',
            mandatory: true
        }),
        
        // APPROVAL STATUS & TIMING
        status: StringColumn({
            label: 'Approval Status',
            choices: {
                pending: { label: 'Pending', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                escalated: { label: 'Escalated', sequence: 3 },
                delegated: { label: 'Delegated', sequence: 4 },
                auto_approved: { label: 'Auto-Approved', sequence: 5 },
                bypassed: { label: 'Bypassed', sequence: 6 },
                cancelled: { label: 'Cancelled', sequence: 7 }
            },
            defaultValue: 'pending',
            mandatory: true
        }),
        
        // TIMING INFORMATION
        assigned_date: DateTimeColumn({
            label: 'Assigned Date',
            mandatory: true
        }),
        due_date: DateTimeColumn({
            label: 'Due Date'
        }),
        approval_date: DateTimeColumn({
            label: 'Approval Date'
        }),
        escalation_date: DateTimeColumn({
            label: 'Escalation Date'
        }),
        
        // APPROVAL DETAILS
        comments: StringColumn({
            label: 'Approval Comments',
            maxLength: 1000
        }),
        conditions: StringColumn({
            label: 'Approval Conditions',
            maxLength: 1000
        }),
        
        // AUTOMATED APPROVAL LOGIC
        auto_approved: BooleanColumn({
            label: 'Auto Approved',
            defaultValue: false
        }),
        auto_approval_rule: StringColumn({
            label: 'Auto Approval Rule',
            maxLength: 200
        }),
        
        // ESCALATION MANAGEMENT
        escalation_required: BooleanColumn({
            label: 'Escalation Required',
            defaultValue: false
        }),
        escalation_reason: StringColumn({
            label: 'Escalation Reason',
            choices: {
                overdue: { label: 'Overdue Response', sequence: 0 },
                high_amount: { label: 'High Amount', sequence: 1 },
                policy_exception: { label: 'Policy Exception', sequence: 2 },
                risk_concern: { label: 'Risk Concern', sequence: 3 },
                manual_escalation: { label: 'Manual Escalation', sequence: 4 }
            }
        }),
        escalated_to: ReferenceColumn({
            label: 'Escalated To',
            reference: 'sys_user'
        }),
        
        // DELEGATION TRACKING
        delegation_reason: StringColumn({
            label: 'Delegation Reason',
            choices: {
                out_of_office: { label: 'Out of Office', sequence: 0 },
                conflict_of_interest: { label: 'Conflict of Interest', sequence: 1 },
                workload: { label: 'Workload Management', sequence: 2 },
                expertise_required: { label: 'Specific Expertise Required', sequence: 3 },
                other: { label: 'Other', sequence: 4 }
            }
        }),
        delegation_notes: StringColumn({
            label: 'Delegation Notes',
            maxLength: 500
        }),
        
        // APPROVAL CRITERIA
        approval_threshold_met: BooleanColumn({
            label: 'Approval Threshold Met',
            defaultValue: true
        }),
        risk_assessment_completed: BooleanColumn({
            label: 'Risk Assessment Completed',
            defaultValue: false
        }),
        policy_review_completed: BooleanColumn({
            label: 'Policy Review Completed',
            defaultValue: false
        }),
        
        // NOTIFICATION TRACKING
        notification_sent: BooleanColumn({
            label: 'Notification Sent',
            defaultValue: false
        }),
        reminder_count: IntegerColumn({
            label: 'Reminder Count',
            defaultValue: 0
        }),
        last_reminder_date: DateTimeColumn({
            label: 'Last Reminder Date'
        }),
        
        // APPROVAL AUTHORITY
        approval_limit: IntegerColumn({
            label: 'Approval Limit (USD)'
        }),
        can_approve_exceptions: BooleanColumn({
            label: 'Can Approve Policy Exceptions',
            defaultValue: false
        }),
        requires_co_approval: BooleanColumn({
            label: 'Requires Co-Approval',
            defaultValue: false
        }),
        co_approver: ReferenceColumn({
            label: 'Co-Approver',
            reference: 'sys_user'
        }),
        
        // AUDIT & COMPLIANCE
        audit_trail: StringColumn({
            label: 'Audit Trail',
            maxLength: 2000
        }),
        ip_address: StringColumn({
            label: 'IP Address',
            maxLength: 45
        }),
        user_agent: StringColumn({
            label: 'User Agent',
            maxLength: 500
        }),
        
        // SYSTEM INTEGRATION
        external_approval_id: StringColumn({
            label: 'External Approval ID',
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