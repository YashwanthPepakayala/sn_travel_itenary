import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// COMPREHENSIVE ROLE HIERARCHY FOR TRAVEL MANAGEMENT

// BASE USER ROLES
Role({
    $id: Now.ID['travel_requester'],
    name: 'x_1595394_travel_r_travel_requester',
    description: 'Basic travel requester - can create and manage own travel requests',
    canDelegate: false
})

Role({
    $id: Now.ID['travel_power_user'],
    name: 'x_1595394_travel_r_travel_power_user',
    description: 'Advanced travel user with enhanced features and reporting access',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_requester']
})

// APPROVAL ROLES
Role({
    $id: Now.ID['travel_approver_level1'],
    name: 'x_1595394_travel_r_travel_approver_level1',
    description: 'Level 1 Approver - Direct Manager approval for basic travel requests',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_requester']
})

Role({
    $id: Now.ID['travel_approver_level2'],
    name: 'x_1595394_travel_r_travel_approver_level2',
    description: 'Level 2 Approver - Senior Manager approval for medium-cost travel',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level1']
})

Role({
    $id: Now.ID['travel_approver_level3'],
    name: 'x_1595394_travel_r_travel_approver_level3',
    description: 'Level 3 Approver - Director level approval for high-cost travel',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level2']
})

// SPECIALIZED APPROVAL ROLES
Role({
    $id: Now.ID['travel_finance_approver'],
    name: 'x_1595394_travel_r_travel_finance_approver',
    description: 'Finance team approver for budget and cost validation',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_requester']
})

Role({
    $id: Now.ID['travel_hr_approver'],
    name: 'x_1595394_travel_r_travel_hr_approver',
    description: 'HR approver for policy compliance and employee validation',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_requester']
})

Role({
    $id: Now.ID['travel_security_approver'],
    name: 'x_1595394_travel_r_travel_security_approver',
    description: 'Security team approver for high-risk destinations and travel',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_requester']
})

Role({
    $id: Now.ID['travel_executive_approver'],
    name: 'x_1595394_travel_r_travel_executive_approver',
    description: 'Executive level approver for critical and high-value travel',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level3']
})

// ADMINISTRATIVE ROLES
Role({
    $id: Now.ID['travel_coordinator'],
    name: 'x_1595394_travel_r_travel_coordinator',
    description: 'Travel coordinator - manages bookings and travel logistics',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_power_user']
})

Role({
    $id: Now.ID['travel_admin'],
    name: 'x_1595394_travel_r_travel_admin',
    description: 'Travel administrator with full system access and configuration rights',
    canDelegate: true,
    contains: [
        'x_1595394_travel_r_travel_coordinator',
        'x_1595394_travel_r_travel_finance_approver',
        'x_1595394_travel_r_travel_hr_approver'
    ]
})

Role({
    $id: Now.ID['travel_super_admin'],
    name: 'x_1595394_travel_r_travel_super_admin',
    description: 'Super administrator with complete system control and all permissions',
    canDelegate: true,
    contains: [
        'x_1595394_travel_r_travel_admin',
        'x_1595394_travel_r_travel_executive_approver',
        'x_1595394_travel_r_travel_security_approver'
    ]
})

// FUNCTIONAL ROLES
Role({
    $id: Now.ID['travel_expense_processor'],
    name: 'x_1595394_travel_r_travel_expense_processor',
    description: 'Expense processor for travel reimbursements and expense validation',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_requester']
})

Role({
    $id: Now.ID['travel_policy_manager'],
    name: 'x_1595394_travel_r_travel_policy_manager',
    description: 'Travel policy manager - creates and maintains travel policies',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_power_user']
})

Role({
    $id: Now.ID['travel_vendor_manager'],
    name: 'x_1595394_travel_r_travel_vendor_manager',
    description: 'Vendor relationship manager for travel suppliers and partnerships',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_power_user']
})

Role({
    $id: Now.ID['travel_analyst'],
    name: 'x_1595394_travel_r_travel_analyst',
    description: 'Travel data analyst with advanced reporting and analytics access',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_power_user']
})

Role({
    $id: Now.ID['travel_auditor'],
    name: 'x_1595394_travel_r_travel_auditor',
    description: 'Travel auditor for compliance monitoring and audit functions',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_analyst']
})

// EMERGENCY & SPECIAL ACCESS ROLES
Role({
    $id: Now.ID['travel_emergency_approver'],
    name: 'x_1595394_travel_r_travel_emergency_approver',
    description: 'Emergency approver for urgent and critical travel situations',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level2']
})

Role({
    $id: Now.ID['travel_duty_manager'],
    name: 'x_1595394_travel_r_travel_duty_manager',
    description: 'Duty manager for after-hours and weekend travel approvals',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level1']
})

// DEPARTMENTAL ROLES
Role({
    $id: Now.ID['travel_sales_manager'],
    name: 'x_1595394_travel_r_travel_sales_manager',
    description: 'Sales department travel manager with specialized sales travel permissions',
    canDelegate: true,
    contains: ['x_1595394_travel_r_travel_approver_level2']
})

Role({
    $id: Now.ID['travel_exec_assistant'],
    name: 'x_1595394_travel_r_travel_exec_assistant',
    description: 'Executive assistant with proxy travel request and management capabilities',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_power_user']
})

// INTEGRATION & API ROLES
Role({
    $id: Now.ID['travel_api_user'],
    name: 'x_1595394_travel_r_travel_api_user',
    description: 'API integration user for external system connectivity',
    canDelegate: false
})

Role({
    $id: Now.ID['travel_system_integration'],
    name: 'x_1595394_travel_r_travel_system_integration',
    description: 'System integration role for automated processes and workflows',
    canDelegate: false,
    contains: ['x_1595394_travel_r_travel_api_user']
})