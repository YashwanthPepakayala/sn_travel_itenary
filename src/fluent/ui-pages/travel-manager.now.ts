import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'

UiPage({
    $id: Now.ID['travel_quantum_system'],
    endpoint: 'travel_quantum_system.do',
    title: 'TravelPro Quantum - Ultimate Travel Management System',
    description: 'Enterprise-grade travel request management with quantum-level performance',
    category: 'general',
    direct: true,
    html: Now.include('../client/index.html'),
    clientScript: Now.include('../client/main.jsx')
})