import { gs } from '@servicenow/glide'

export function setTravelDefaults(current, previous) {
    try {
        // Auto-set requester to current user if empty
        if (!current.getValue('requested_by')) {
            current.setValue('requested_by', gs.getUserID())
        }

        // Set default status
        if (!current.getValue('status')) {
            current.setValue('status', 'draft')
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

        // Set priority based on urgency and cost
        const estimatedCost = parseFloat(current.getValue('estimated_cost') || '0')
        const urgency = current.getValue('urgency')
        
        let priority = 'medium'
        if (urgency === 'high' || estimatedCost > 5000) {
            priority = 'high'
        } else if (urgency === 'low' && estimatedCost < 1000) {
            priority = 'low'
        }
        current.setValue('priority', priority)

        // Determine approval requirements
        let approvalRequired = true
        let approvalLevels = []
        
        if (estimatedCost > 10000) {
            approvalLevels = ['manager', 'finance', 'executive']
        } else if (estimatedCost > 5000) {
            approvalLevels = ['manager', 'finance']
        } else if (estimatedCost > 1000) {
            approvalLevels = ['manager']
        } else {
            approvalRequired = false
        }
        
        current.setValue('approval_required', approvalRequired)

        // Set request number if empty
        if (!current.getValue('number')) {
            const year = new Date().getFullYear()
            const month = String(new Date().getMonth() + 1).padStart(2, '0')
            const randomNum = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
            current.setValue('number', `TR${year}${month}${randomNum}`)
        }

        gs.addInfoMessage('Travel request defaults have been set automatically')
        
    } catch (error) {
        gs.addErrorMessage('Error setting travel defaults: ' + error.message)
    }
}