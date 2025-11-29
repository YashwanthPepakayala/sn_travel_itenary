import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setTravelRequestDefaults, validateTravelRequest, processApprovalWorkflow } from '../../server/travel-workflow.js'

// TRAVEL REQUEST DEFAULT VALUES BUSINESS RULE
BusinessRule({
    $id: Now.ID['travel_request_defaults'],
    name: 'Travel Request - Set Defaults',
    table: 'x_1595394_travel_r_travel_request',
    when: 'before',
    action: ['insert'],
    active: true,
    order: 100,
    description: 'Sets default values for new travel requests including duration, priority, and risk assessment',
    script: setTravelRequestDefaults
})

// TRAVEL REQUEST VALIDATION BUSINESS RULE
BusinessRule({
    $id: Now.ID['travel_request_validation'],
    name: 'Travel Request - Validation',
    table: 'x_1595394_travel_r_travel_request',
    when: 'before',
    action: ['insert', 'update'],
    active: true,
    order: 200,
    description: 'Validates travel request data and enforces business rules',
    script: validateTravelRequest
})

// TRAVEL REQUEST WORKFLOW BUSINESS RULE
BusinessRule({
    $id: Now.ID['travel_request_workflow'],
    name: 'Travel Request - Workflow Processing',
    table: 'x_1595394_travel_r_travel_request',
    when: 'after',
    action: ['insert', 'update'],
    active: true,
    order: 300,
    description: 'Processes approval workflow and status changes',
    script: processApprovalWorkflow
})