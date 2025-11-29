import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

export function setTravelRequestDefaults(current, previous) {
    try {
        // Auto-set requester to current user if empty
        if (!current.getValue('requested_by')) {
            current.setValue('requested_by', gs.getUserID())
        }

        // Set default currency based on user location
        if (!current.getValue('currency')) {
            const userLocation = getUserLocation(gs.getUserID())
            current.setValue('currency', getDefaultCurrency(userLocation))
        }

        // Auto-calculate trip duration
        const startDate = current.getValue('start_date')
        const endDate = current.getValue('end_date')
        
        if (startDate && endDate) {
            const start = new Date(startDate)
            const end = new Date(endDate)
            const timeDiff = end.getTime() - start.getTime()
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1
            current.setValue('duration_days', daysDiff)
        }

        // Set priority based on urgency, cost, and business rules
        const estimatedCost = parseFloat(current.getValue('estimated_cost') || '0')
        const urgency = current.getValue('urgency') || 'medium'
        const purposeCategory = current.getValue('purpose_category')
        
        let priority = calculatePriority(estimatedCost, urgency, purposeCategory)
        current.setValue('priority', priority)

        // Risk assessment based on destination and travel type
        const destinationCountry = current.getValue('destination_country')
        const riskLevel = assessTravelRisk(destinationCountry)
        current.setValue('risk_assessment', riskLevel)

        // Generate unique request number if empty
        if (!current.getValue('number')) {
            current.setValue('number', generateTravelRequestNumber())
        }

        // Estimate carbon footprint
        if (startDate && endDate && destinationCountry) {
            const carbonFootprint = calculateCarbonFootprint(destinationCountry, daysDiff)
            current.setValue('carbon_footprint', carbonFootprint)
        }

        // Set default emergency contact
        if (!current.getValue('emergency_contact')) {
            const defaultEmergencyContact = getDefaultEmergencyContact(gs.getUserID())
            if (defaultEmergencyContact) {
                current.setValue('emergency_contact', defaultEmergencyContact)
            }
        }

        gs.addInfoMessage('Travel request defaults have been applied automatically')
        
    } catch (error) {
        gs.addErrorMessage('Error setting travel defaults: ' + error.message)
        gs.log('Travel Request Defaults Error: ' + error.message, 'TravelSystem')
    }
}

export function validateTravelRequest(current, previous) {
    try {
        let validationErrors = []

        // Date validation
        const startDate = new Date(current.getValue('start_date'))
        const endDate = new Date(current.getValue('end_date'))
        const today = new Date()
        
        if (endDate <= startDate) {
            validationErrors.push('End date must be after start date')
        }
        
        if (startDate < today) {
            validationErrors.push('Start date cannot be in the past')
        }

        // Cost validation
        const estimatedCost = parseFloat(current.getValue('estimated_cost') || '0')
        if (estimatedCost <= 0) {
            validationErrors.push('Estimated cost must be greater than zero')
        }
        
        if (estimatedCost > 100000) {
            validationErrors.push('Estimated cost exceeds maximum limit of $100,000')
        }

        // Business purpose validation
        const purpose = current.getValue('purpose')
        if (!purpose || purpose.length < 10) {
            validationErrors.push('Business purpose must be at least 10 characters')
        }

        // Destination validation
        const destinationCountry = current.getValue('destination_country')
        const destinationCity = current.getValue('destination_city')
        
        if (!destinationCountry) {
            validationErrors.push('Destination country is required')
        }
        
        if (!destinationCity) {
            validationErrors.push('Destination city is required')
        }

        // Policy compliance check
        const policyViolations = checkPolicyCompliance(current)
        if (policyViolations.length > 0) {
            current.setValue('policy_compliant', false)
            current.setValue('policy_exceptions', policyViolations.join('; '))
            validationErrors.push('Policy violations detected: ' + policyViolations.join(', '))
        }

        // If there are validation errors, prevent save
        if (validationErrors.length > 0) {
            gs.addErrorMessage('Validation failed: ' + validationErrors.join('; '))
            current.setAbortAction(true)
            return false
        }

        return true
        
    } catch (error) {
        gs.addErrorMessage('Error validating travel request: ' + error.message)
        gs.log('Travel Request Validation Error: ' + error.message, 'TravelSystem')
        return false
    }
}

export function processApprovalWorkflow(current, previous) {
    try {
        const currentStatus = current.getValue('status')
        const previousStatus = previous ? previous.getValue('status') : ''
        
        // When status changes to 'submitted', create approval workflow
        if (currentStatus === 'submitted' && previousStatus !== 'submitted') {
            current.setValue('submitted_date', new GlideDateTime())
            createApprovalWorkflow(current)
        }
        
        // When status changes to 'approved', finalize the request
        if (currentStatus === 'approved' && previousStatus !== 'approved') {
            finalizeApprovedRequest(current)
        }
        
        // When status changes to 'rejected', handle rejection
        if (currentStatus === 'rejected' && previousStatus !== 'rejected') {
            handleRejectedRequest(current)
        }
        
        // Auto-escalate overdue approvals
        if (currentStatus.indexOf('pending') === 0) {
            scheduleEscalationCheck(current.getValue('sys_id'))
        }
        
    } catch (error) {
        gs.addErrorMessage('Workflow processing error: ' + error.message)
        gs.log('Approval Workflow Error: ' + error.message, 'TravelSystem')
    }
}

// Helper Functions
function calculatePriority(cost, urgency, purposeCategory) {
    let priority = 'medium'
    
    // High cost threshold
    if (cost > 10000) {
        priority = 'high'
    } else if (cost > 5000) {
        priority = 'medium'
    } else {
        priority = 'low'
    }
    
    // Urgency override
    if (urgency === 'high') {
        priority = 'high'
    } else if (urgency === 'low' && priority !== 'high') {
        priority = 'low'
    }
    
    // Critical business purposes
    const criticalPurposes = ['client_meeting', 'negotiation', 'audit']
    if (criticalPurposes.includes(purposeCategory)) {
        if (priority === 'low') priority = 'medium'
        if (priority === 'medium' && urgency === 'high') priority = 'high'
    }
    
    return priority
}

function assessTravelRisk(destinationCountry) {
    // This would typically integrate with external risk databases
    const highRiskCountries = ['AF', 'SY', 'YE', 'SO', 'LY']
    const mediumRiskCountries = ['PK', 'NG', 'IQ', 'VE']
    
    if (highRiskCountries.includes(destinationCountry)) {
        return 'high'
    } else if (mediumRiskCountries.includes(destinationCountry)) {
        return 'medium'
    } else {
        return 'low'
    }
}

function calculateCarbonFootprint(destinationCountry, days) {
    // Simplified carbon footprint calculation
    const baseCarbonPerDay = 50 // kg CO2 per day
    const distanceMultiplier = getDistanceMultiplier(destinationCountry)
    return Math.round(baseCarbonPerDay * days * distanceMultiplier)
}

function getDistanceMultiplier(destinationCountry) {
    // Rough distance-based multipliers
    const domesticCountries = ['US', 'CA']
    const nearbyCountries = ['MX', 'GB', 'FR', 'DE']
    
    if (domesticCountries.includes(destinationCountry)) {
        return 1.0
    } else if (nearbyCountries.includes(destinationCountry)) {
        return 2.0
    } else {
        return 3.0
    }
}

function getUserLocation(userId) {
    // This would query user location from HR system
    return 'US' // Default
}

function getDefaultCurrency(location) {
    const currencyMap = {
        'US': 'usd',
        'CA': 'cad',
        'GB': 'gbp',
        'EU': 'eur'
    }
    return currencyMap[location] || 'usd'
}

function getDefaultEmergencyContact(userId) {
    // This would query HR system for emergency contact
    return null
}

function generateTravelRequestNumber() {
    const now = new GlideDateTime()
    const year = now.getYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDayOfMonth()).padStart(2, '0')
    const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
    return `TR${year}${month}${day}${random}`
}

function checkPolicyCompliance(current) {
    const violations = []
    const cost = parseFloat(current.getValue('estimated_cost') || '0')
    const travelClass = current.getValue('travel_class')
    
    // Cost limits based on job level (simplified)
    if (cost > 5000 && travelClass === 'first') {
        violations.push('First class travel not allowed for trips over $5,000')
    }
    
    if (cost > 1000 && travelClass === 'business') {
        // Check if business class is justified
        const duration = parseInt(current.getValue('duration_days') || '0')
        if (duration < 3) {
            violations.push('Business class requires minimum 3-day trip duration')
        }
    }
    
    // Advance booking requirements
    const startDate = new Date(current.getValue('start_date'))
    const today = new Date()
    const daysAdvance = Math.floor((startDate - today) / (1000 * 60 * 60 * 24))
    
    if (daysAdvance < 14 && cost > 2000) {
        violations.push('High-cost travel requires 14-day advance booking')
    }
    
    return violations
}

function createApprovalWorkflow(current) {
    const requestId = current.getValue('sys_id')
    const estimatedCost = parseFloat(current.getValue('estimated_cost') || '0')
    const riskLevel = current.getValue('risk_assessment')
    const requesterId = current.getValue('requested_by')
    
    // Determine approval levels needed
    const approvalLevels = determineApprovalLevels(estimatedCost, riskLevel)
    
    // Create approval records
    approvalLevels.forEach((level, index) => {
        const approver = getApproverForLevel(level, requesterId)
        if (approver) {
            createApprovalRecord(requestId, level, approver, index + 1)
        }
    })
    
    // Update status to first approval level
    if (approvalLevels.length > 0) {
        current.setValue('status', `pending_${approvalLevels[0]}`)
    }
    
    gs.addInfoMessage(`Created ${approvalLevels.length} approval workflows`)
}

function determineApprovalLevels(cost, riskLevel) {
    const levels = []
    
    // Manager approval always required
    levels.push('manager')
    
    // Finance approval for high costs
    if (cost > 5000) {
        levels.push('finance')
    }
    
    // HR approval for extended trips or high-risk destinations
    if (cost > 3000 || riskLevel === 'high') {
        levels.push('hr')
    }
    
    // Executive approval for very high costs
    if (cost > 15000) {
        levels.push('executive')
    }
    
    return levels
}

function getApproverForLevel(level, requesterId) {
    // This would query organizational hierarchy
    // For demo, return current user
    return gs.getUserID()
}

function createApprovalRecord(requestId, level, approverId, sequence) {
    try {
        const approval = new GlideRecord('x_1595394_travel_r_travel_approval')
        approval.initialize()
        approval.setValue('travel_request', requestId)
        approval.setValue('approver', approverId)
        approval.setValue('approval_level', `level_${sequence}`)
        approval.setValue('approver_role', level + '_approver')
        approval.setValue('status', 'pending')
        approval.setValue('sequence', sequence)
        approval.setValue('assigned_date', new GlideDateTime())
        
        // Set due date (3 business days from now)
        const dueDate = new GlideDateTime()
        dueDate.addDaysUTC(3)
        approval.setValue('due_date', dueDate)
        
        // Set escalation date (5 business days from now)
        const escalationDate = new GlideDateTime()
        escalationDate.addDaysUTC(5)
        approval.setValue('escalation_date', escalationDate)
        
        const approvalId = approval.insert()
        
        if (approvalId) {
            // Send notification to approver
            sendApprovalNotification(approvalId)
        }
        
    } catch (error) {
        gs.addErrorMessage('Error creating approval record: ' + error.message)
        gs.log('Approval Creation Error: ' + error.message, 'TravelSystem')
    }
}

function finalizeApprovedRequest(current) {
    try {
        // Set approval date and approver
        current.setValue('approval_date', new GlideDateTime())
        current.setValue('approved_by', gs.getUserID())
        
        // Create initial itinerary if template exists
        createInitialItinerary(current)
        
        // Send approval notification
        sendRequestStatusNotification(current, 'approved')
        
        gs.addInfoMessage('Travel request has been fully approved')
        
    } catch (error) {
        gs.addErrorMessage('Error finalizing approved request: ' + error.message)
        gs.log('Request Finalization Error: ' + error.message, 'TravelSystem')
    }
}

function handleRejectedRequest(current) {
    try {
        // Send rejection notification
        sendRequestStatusNotification(current, 'rejected')
        
        // Update all pending approvals to cancelled
        const approvals = new GlideRecord('x_1595394_travel_r_travel_approval')
        approvals.addQuery('travel_request', current.getValue('sys_id'))
        approvals.addQuery('status', 'pending')
        approvals.query()
        
        while (approvals.next()) {
            approvals.setValue('status', 'cancelled')
            approvals.setValue('approval_date', new GlideDateTime())
            approvals.update()
        }
        
        gs.addInfoMessage('Travel request has been rejected')
        
    } catch (error) {
        gs.addErrorMessage('Error handling rejected request: ' + error.message)
        gs.log('Request Rejection Error: ' + error.message, 'TravelSystem')
    }
}

function createInitialItinerary(request) {
    // This would create basic itinerary items based on request details
    gs.log('Initial itinerary creation for request: ' + request.getValue('sys_id'), 'TravelSystem')
}

function sendApprovalNotification(approvalId) {
    // This would integrate with notification system
    gs.log('Sending approval notification for: ' + approvalId, 'TravelSystem')
}

function sendRequestStatusNotification(request, status) {
    // This would send email/SMS notifications
    gs.log('Sending status notification: ' + status + ' for request: ' + request.getValue('sys_id'), 'TravelSystem')
}

function scheduleEscalationCheck(requestId) {
    // This would schedule a job to check for overdue approvals
    gs.log('Scheduling escalation check for request: ' + requestId, 'TravelSystem')
}