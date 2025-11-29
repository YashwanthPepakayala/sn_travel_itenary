import React, { useState, useEffect, useMemo, useCallback } from 'react'
import './app.css'
import './components.css'

// ULTIMATE TRAVEL MANAGEMENT SYSTEM
// BEYOND LEVEL 100 - ENTERPRISE GRADE

const TravelSystemUltra = () => {
    // STATE MANAGEMENT
    const [activeView, setActiveView] = useState('dashboard')
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState({
        name: 'John Doe',
        role: 'Senior Manager',
        avatar: '👤',
        department: 'Engineering',
        permissions: ['requester', 'approver_level2', 'expense_processor']
    })
    
    // ADVANCED FILTERS & SEARCH
    const [filters, setFilters] = useState({
        status: 'all',
        dateRange: '30days',
        department: 'all',
        costRange: 'all',
        priority: 'all',
        searchTerm: ''
    })
    
    // UI PREFERENCES
    const [preferences, setPreferences] = useState({
        theme: 'dark',
        viewMode: 'grid',
        sortBy: 'date',
        itemsPerPage: 12,
        showAdvancedFilters: false,
        autoRefresh: true
    })

    // COMPREHENSIVE MOCK DATA
    const mockData = useMemo(() => ({
        // TRAVEL REQUESTS WITH FULL DETAILS
        requests: [
            {
                id: 'TR20240201001',
                number: 'TR20240201001',
                requestedBy: 'John Doe',
                destination: { country: 'United Kingdom', city: 'London', address: 'Canary Wharf Business District' },
                purpose: 'Strategic Partnership Meeting with Acme Corp',
                purposeCategory: 'client_meeting',
                startDate: '2024-03-15',
                endDate: '2024-03-18',
                duration: 4,
                status: 'approved',
                priority: 'high',
                urgency: 'high',
                estimatedCost: 4200,
                actualCost: 3950,
                currency: 'usd',
                travelClass: 'business',
                accommodationType: 'business',
                carRental: true,
                riskAssessment: 'low',
                carbonFootprint: 2400,
                policyCompliant: true,
                createdDate: '2024-02-01T09:00:00Z',
                submittedDate: '2024-02-01T14:30:00Z',
                approvedDate: '2024-02-03T11:15:00Z',
                approvedBy: 'Sarah Johnson',
                department: 'Sales',
                projectCode: 'PROJ-2024-001',
                bookingReference: 'BA789123',
                itinerary: [
                    { type: 'flight', airline: 'British Airways', flightNumber: 'BA789', departure: 'JFK 14:30', arrival: 'LHR 02:15+1', cost: 2200, status: 'confirmed' },
                    { type: 'hotel', name: 'Canary Riverside Plaza', checkIn: '2024-03-15 15:00', checkOut: '2024-03-18 11:00', cost: 1200, status: 'confirmed' },
                    { type: 'meeting', title: 'Partnership Strategy Session', venue: 'Acme Corp HQ', time: '2024-03-16 10:00', duration: '4 hours' },
                    { type: 'car_rental', company: 'Enterprise', pickup: 'LHR Terminal 5', return: 'LHR Terminal 5', cost: 350, status: 'confirmed' }
                ],
                documents: [
                    { type: 'passport', status: 'verified', expiryDate: '2028-06-15' },
                    { type: 'flight_ticket', status: 'confirmed', confirmationNumber: 'BA789123' },
                    { type: 'hotel_booking', status: 'confirmed', confirmationNumber: 'CRP456789' }
                ],
                expenses: [
                    { category: 'airfare', amount: 2200, date: '2024-03-15', status: 'approved' },
                    { category: 'lodging', amount: 1200, date: '2024-03-15', status: 'approved' },
                    { category: 'ground_transport', amount: 350, date: '2024-03-15', status: 'approved' },
                    { category: 'meals', amount: 200, date: '2024-03-16', status: 'pending' }
                ]
            },
            {
                id: 'TR20240201002',
                number: 'TR20240201002',
                requestedBy: 'Alice Smith',
                destination: { country: 'Singapore', city: 'Singapore', address: 'Marina Bay Financial Centre' },
                purpose: 'Asia Pacific Tech Conference 2024 - Keynote Presentation',
                purposeCategory: 'conference',
                startDate: '2024-04-10',
                endDate: '2024-04-15',
                duration: 6,
                status: 'pending_finance',
                priority: 'medium',
                urgency: 'medium',
                estimatedCost: 5800,
                currency: 'usd',
                travelClass: 'business',
                accommodationType: 'luxury',
                carRental: false,
                riskAssessment: 'low',
                carbonFootprint: 4200,
                policyCompliant: true,
                createdDate: '2024-02-05T10:30:00Z',
                submittedDate: '2024-02-05T16:45:00Z',
                department: 'Engineering',
                projectCode: 'CONF-2024-002',
                currentApprover: 'Michael Brown',
                approvalLevel: 'finance',
                daysWaiting: 3
            },
            {
                id: 'TR20240201003',
                number: 'TR20240201003',
                requestedBy: 'Bob Wilson',
                destination: { country: 'Japan', city: 'Tokyo', address: 'Shibuya Business District' },
                purpose: 'Advanced AI Training Workshop - Machine Learning Certification',
                purposeCategory: 'training',
                startDate: '2024-05-01',
                endDate: '2024-05-07',
                duration: 7,
                status: 'draft',
                priority: 'low',
                urgency: 'low',
                estimatedCost: 6200,
                currency: 'usd',
                travelClass: 'economy',
                accommodationType: 'standard',
                carRental: false,
                riskAssessment: 'low',
                carbonFootprint: 3800,
                policyCompliant: false,
                policyExceptions: ['Training duration exceeds 5-day limit', 'Economy class for 7-day trip policy violation'],
                createdDate: '2024-02-08T08:00:00Z',
                department: 'Research & Development',
                projectCode: 'TRAIN-2024-001'
            },
            {
                id: 'TR20240201004',
                number: 'TR20240201004',
                requestedBy: 'Emma Davis',
                destination: { country: 'Germany', city: 'Munich', address: 'BMW Headquarters' },
                purpose: 'Automotive Industry Partnership Summit',
                purposeCategory: 'negotiation',
                startDate: '2024-03-25',
                endDate: '2024-03-28',
                duration: 4,
                status: 'rejected',
                priority: 'high',
                urgency: 'medium',
                estimatedCost: 3400,
                currency: 'usd',
                rejectedBy: 'Lisa Chen',
                rejectedDate: '2024-02-10T13:20:00Z',
                rejectionReason: 'Conflicting priorities with Q1 budget constraints. Recommend postponing to Q2.',
                department: 'Business Development',
                createdDate: '2024-02-07T11:15:00Z'
            }
        ],
        
        // COMPREHENSIVE ANALYTICS
        analytics: {
            overview: {
                totalRequests: 456,
                approvedRequests: 342,
                pendingRequests: 67,
                rejectedRequests: 47,
                totalSpend: 1250000,
                budgetUtilization: 78,
                avgRequestValue: 2740,
                avgApprovalTime: 2.1,
                complianceRate: 94.2,
                costSavings: 185000,
                carbonFootprint: 45000,
                riskScore: 23
            },
            
            trends: {
                monthly: [
                    { month: 'Oct', requests: 52, spend: 142000, savings: 15000 },
                    { month: 'Nov', requests: 48, spend: 128000, savings: 18000 },
                    { month: 'Dec', requests: 35, spend: 95000, savings: 12000 },
                    { month: 'Jan', requests: 67, spend: 182000, savings: 23000 },
                    { month: 'Feb', requests: 71, spend: 195000, savings: 28000 }
                ],
                quarterly: [
                    { quarter: 'Q1 2023', requests: 145, spend: 385000 },
                    { quarter: 'Q2 2023', requests: 167, spend: 425000 },
                    { quarter: 'Q3 2023', requests: 189, spend: 485000 },
                    { quarter: 'Q4 2023', requests: 203, spend: 520000 }
                ]
            },
            
            destinations: [
                { name: 'London, UK', requests: 45, spend: 195000, avgCost: 4333, trend: '+12%' },
                { name: 'Singapore', requests: 38, spend: 165000, avgCost: 4342, trend: '+8%' },
                { name: 'Tokyo, Japan', requests: 32, spend: 152000, avgCost: 4750, trend: '-3%' },
                { name: 'New York, NY', requests: 41, spend: 98000, avgCost: 2390, trend: '+15%' },
                { name: 'Frankfurt, Germany', requests: 28, spend: 118000, avgCost: 4214, trend: '+5%' }
            ],
            
            departments: [
                { name: 'Sales', requests: 123, spend: 425000, budget: 500000, utilization: 85 },
                { name: 'Engineering', requests: 98, spend: 325000, budget: 400000, utilization: 81 },
                { name: 'Business Dev', requests: 76, spend: 285000, budget: 350000, utilization: 81 },
                { name: 'Marketing', requests: 54, spend: 185000, budget: 250000, utilization: 74 },
                { name: 'Operations', requests: 45, spend: 125000, budget: 180000, utilization: 69 }
            ],
            
            riskAnalysis: {
                lowRisk: 387,
                mediumRisk: 58,
                highRisk: 11,
                emergencyProtocols: 5,
                insuranceClaims: 2,
                travelAdvisories: 8
            },
            
            predictions: {
                nextMonthRequests: 73,
                nextMonthSpend: 198000,
                peakSeasonPrediction: 'Q2 2024',
                costOptimizationPotential: 45000,
                riskTrendDirection: 'decreasing'
            }
        },
        
        // PENDING APPROVALS WITH RICH DETAILS
        pendingApprovals: [
            {
                id: 'TR20240201002',
                requestNumber: 'TR20240201002',
                requester: { name: 'Alice Smith', department: 'Engineering', avatar: '👩‍💻' },
                destination: 'Singapore',
                purpose: 'Tech Conference Keynote',
                cost: 5800,
                priority: 'medium',
                urgency: 'medium',
                submittedDate: '2024-02-05',
                daysWaiting: 3,
                approvalLevel: 'finance',
                currentApprover: 'Michael Brown',
                riskLevel: 'low',
                policyCompliance: true,
                nextAction: 'approve',
                estimatedApprovalTime: '1-2 days',
                businessJustification: 'Strategic technology showcase and partnership development',
                budgetImpact: 'within Q1 budget allocation'
            },
            {
                id: 'TR20240201005',
                requestNumber: 'TR20240201005',
                requester: { name: 'David Chen', department: 'Sales', avatar: '👨‍💼' },
                destination: 'Dubai, UAE',
                purpose: 'Middle East Sales Summit',
                cost: 4200,
                priority: 'high',
                urgency: 'high',
                submittedDate: '2024-02-08',
                daysWaiting: 1,
                approvalLevel: 'manager',
                currentApprover: 'Lisa Rodriguez',
                riskLevel: 'medium',
                policyCompliance: true,
                nextAction: 'approve',
                estimatedApprovalTime: 'same day',
                businessJustification: 'Critical client acquisition opportunity - $2M potential deal',
                budgetImpact: 'high ROI expected'
            },
            {
                id: 'TR20240201006',
                requestNumber: 'TR20240201006',
                requester: { name: 'Sarah Wilson', department: 'HR', avatar: '👩‍💼' },
                destination: 'Amsterdam, Netherlands',
                purpose: 'European HR Leadership Conference',
                cost: 2800,
                priority: 'medium',
                urgency: 'low',
                submittedDate: '2024-02-07',
                daysWaiting: 2,
                approvalLevel: 'hr',
                currentApprover: 'Jennifer Martinez',
                riskLevel: 'low',
                policyCompliance: true,
                nextAction: 'review',
                estimatedApprovalTime: '2-3 days',
                businessJustification: 'Professional development and industry best practices',
                budgetImpact: 'within HR training budget'
            }
        ],
        
        // RECENT ACTIVITIES WITH TIMESTAMPS
        recentActivities: [
            { type: 'approved', request: 'TR20240201001', user: 'Sarah Johnson', time: '2 hours ago', description: 'London business trip approved' },
            { type: 'submitted', request: 'TR20240201007', user: 'Mark Thompson', time: '4 hours ago', description: 'Paris conference registration submitted' },
            { type: 'rejected', request: 'TR20240131015', user: 'Lisa Chen', time: '1 day ago', description: 'Berlin workshop rejected - budget constraints' },
            { type: 'escalated', request: 'TR20240201002', user: 'System', time: '1 day ago', description: 'Singapore conference escalated to finance' },
            { type: 'completed', request: 'TR20240125008', user: 'Alex Morgan', time: '2 days ago', description: 'Barcelona tech summit completed successfully' }
        ],
        
        // NOTIFICATIONS & ALERTS
        notifications: [
            { type: 'urgent', message: 'TR20240201005 requires immediate approval - client meeting in 5 days', time: '30 minutes ago', priority: 'high' },
            { type: 'reminder', message: 'TR20240201002 approval overdue by 1 day', time: '2 hours ago', priority: 'medium' },
            { type: 'info', message: 'New travel policy v2.3 effective March 1st, 2024', time: '1 day ago', priority: 'low' },
            { type: 'success', message: 'Monthly expense report processed successfully', time: '2 days ago', priority: 'low' }
        ]
    }), [])

    // ADVANCED FILTERING LOGIC
    const filteredRequests = useMemo(() => {
        return mockData.requests.filter(request => {
            // Status filter
            if (filters.status !== 'all' && request.status !== filters.status) return false
            
            // Search filter
            if (filters.searchTerm) {
                const searchLower = filters.searchTerm.toLowerCase()
                const matchesSearch = 
                    request.destination.city.toLowerCase().includes(searchLower) ||
                    request.destination.country.toLowerCase().includes(searchLower) ||
                    request.purpose.toLowerCase().includes(searchLower) ||
                    request.number.toLowerCase().includes(searchLower) ||
                    request.requestedBy.toLowerCase().includes(searchLower)
                if (!matchesSearch) return false
            }
            
            // Department filter
            if (filters.department !== 'all' && request.department !== filters.department) return false
            
            // Cost range filter
            if (filters.costRange !== 'all') {
                const cost = request.estimatedCost || request.actualCost
                switch (filters.costRange) {
                    case 'under_1000': if (cost >= 1000) return false; break
                    case '1000_5000': if (cost < 1000 || cost >= 5000) return false; break
                    case '5000_10000': if (cost < 5000 || cost >= 10000) return false; break
                    case 'over_10000': if (cost < 10000) return false; break
                }
            }
            
            // Priority filter
            if (filters.priority !== 'all' && request.priority !== filters.priority) return false
            
            return true
        }).sort((a, b) => {
            switch (preferences.sortBy) {
                case 'date': return new Date(b.createdDate) - new Date(a.createdDate)
                case 'cost': return (b.estimatedCost || 0) - (a.estimatedCost || 0)
                case 'destination': return a.destination.city.localeCompare(b.destination.city)
                case 'status': return a.status.localeCompare(b.status)
                default: return 0
            }
        })
    }, [mockData.requests, filters, preferences.sortBy])

    // INITIALIZATION
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false)
        }, 2500)
        return () => clearTimeout(timer)
    }, [])

    // AUTO REFRESH LOGIC
    useEffect(() => {
        if (preferences.autoRefresh) {
            const interval = setInterval(() => {
                // Simulate data refresh
                console.log('Auto-refreshing data...')
            }, 30000) // 30 seconds
            return () => clearInterval(interval)
        }
    }, [preferences.autoRefresh])

    // LOADING SCREEN
    if (loading) {
        return (
            <div className="quantum-loading-screen">
                <div className="quantum-loader">
                    <div className="holographic-display">
                        <div className="holo-ring ring-1"></div>
                        <div className="holo-ring ring-2"></div>
                        <div className="holo-ring ring-3"></div>
                        <div className="holo-core">
                            <div className="core-orb"></div>
                            <div className="energy-particles">
                                {[...Array(12)].map((_, i) => (
                                    <div key={i} className={`particle particle-${i + 1}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="loading-content">
                        <h1 className="quantum-title">TravelPro Quantum</h1>
                        <p className="quantum-subtitle">Initializing quantum travel management matrix...</p>
                        <div className="progress-quantum">
                            <div className="quantum-progress-bar"></div>
                            <div className="progress-segments">
                                {[...Array(20)].map((_, i) => (
                                    <div key={i} className={`segment segment-${i + 1}`}></div>
                                ))}
                            </div>
                        </div>
                        <div className="loading-stats">
                            <div className="stat">
                                <span className="stat-value">99.9%</span>
                                <span className="stat-label">System Reliability</span>
                            </div>
                            <div className="stat">
                                <span className="stat-value">0.2s</span>
                                <span className="stat-label">Response Time</span>
                            </div>
                            <div className="stat">
                                <span className="stat-value">24/7</span>
                                <span className="stat-label">Global Support</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="matrix-background">
                    {[...Array(100)].map((_, i) => (
                        <div key={i} className={`matrix-dot dot-${i + 1}`}></div>
                    ))}
                </div>
            </div>
        )
    }

    // MAIN RENDER
    return (
        <div className="travel-system-quantum">
            {/* QUANTUM NAVIGATION */}
            <nav className="quantum-nav">
                <div className="nav-brand">
                    <div className="brand-logo">
                        <div className="logo-hologram">✈️</div>
                        <div className="brand-text">
                            <span className="brand-name">TravelPro</span>
                            <span className="brand-version">Quantum</span>
                        </div>
                    </div>
                </div>
                
                <div className="nav-center">
                    <div className="nav-tabs">
                        {[
                            { id: 'dashboard', label: 'Mission Control', icon: '🎯', description: 'Central command dashboard' },
                            { id: 'requests', label: 'My Journeys', icon: '🚀', description: 'Personal travel requests' },
                            { id: 'approvals', label: 'Command Center', icon: '👑', description: 'Approval management' },
                            { id: 'analytics', label: 'Intelligence', icon: '🧠', description: 'Advanced analytics' },
                            { id: 'expenses', label: 'Treasury', icon: '💎', description: 'Expense management' }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                className={`quantum-tab ${activeView === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveView(tab.id)}
                                title={tab.description}
                            >
                                <span className="tab-icon">{tab.icon}</span>
                                <span className="tab-label">{tab.label}</span>
                                <div className="tab-energy"></div>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="nav-user">
                    <div className="user-notifications">
                        <div className="notification-badge">
                            <span className="notification-icon">🔔</span>
                            <span className="notification-count">5</span>
                        </div>
                    </div>
                    <div className="user-profile">
                        <div className="user-info">
                            <span className="user-name">{user.name}</span>
                            <span className="user-role">{user.role}</span>
                        </div>
                        <div className="user-avatar-quantum">{user.avatar}</div>
                    </div>
                </div>
            </nav>

            {/* MAIN CONTENT AREA */}
            <main className="quantum-main">
                {activeView === 'dashboard' && <DashboardQuantum data={mockData} />}
                {activeView === 'requests' && <RequestsQuantum data={mockData} filters={filters} setFilters={setFilters} preferences={preferences} />}
                {activeView === 'approvals' && <ApprovalsQuantum data={mockData} />}
                {activeView === 'analytics' && <AnalyticsQuantum data={mockData} />}
                {activeView === 'expenses' && <ExpensesQuantum data={mockData} />}
            </main>

            {/* FLOATING ACTION PORTAL */}
            <div className="quantum-fab-portal">
                <button className="quantum-fab primary" onClick={() => setActiveView('new-request')}>
                    <div className="fab-energy-ring"></div>
                    <span className="fab-icon">➕</span>
                    <span className="fab-tooltip">Create New Request</span>
                </button>
                <button className="quantum-fab secondary">
                    <div className="fab-energy-ring"></div>
                    <span className="fab-icon">💬</span>
                    <span className="fab-tooltip">AI Assistant</span>
                </button>
                <button className="quantum-fab tertiary">
                    <div className="fab-energy-ring"></div>
                    <span className="fab-icon">📊</span>
                    <span className="fab-tooltip">Quick Analytics</span>
                </button>
            </div>

            {/* QUANTUM BACKGROUND EFFECTS */}
            <div className="quantum-background">
                <div className="neural-network">
                    {[...Array(50)].map((_, i) => (
                        <div key={i} className={`network-node node-${i + 1}`}></div>
                    ))}
                    <svg className="network-connections">
                        {[...Array(25)].map((_, i) => (
                            <line key={i} className={`connection connection-${i + 1}`} />
                        ))}
                    </svg>
                </div>
                <div className="energy-field">
                    {[...Array(30)].map((_, i) => (
                        <div key={i} className={`energy-orb orb-${i + 1}`}></div>
                    ))}
                </div>
            </div>
        </div>
    )
}

// DASHBOARD QUANTUM COMPONENT
const DashboardQuantum = ({ data }) => (
    <div className="dashboard-quantum">
        <div className="command-center-header">
            <div className="header-content">
                <h1 className="quantum-title">Mission Control Dashboard</h1>
                <p className="quantum-subtitle">Your comprehensive travel command center</p>
            </div>
            <div className="header-controls">
                <div className="time-display">
                    <span className="time-value">{new Date().toLocaleTimeString()}</span>
                    <span className="time-zone">EST</span>
                </div>
                <div className="system-status online">
                    <div className="status-indicator"></div>
                    <span>All Systems Operational</span>
                </div>
            </div>
        </div>

        {/* QUANTUM METRICS GRID */}
        <div className="quantum-metrics-grid">
            <div className="metric-card primary mega">
                <div className="metric-visual">
                    <div className="holographic-gauge">
                        <svg viewBox="0 0 200 120" className="gauge-svg">
                            <defs>
                                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#ff6b6b"/>
                                    <stop offset="50%" stopColor="#feca57"/>
                                    <stop offset="100%" stopColor="#48dbfb"/>
                                </linearGradient>
                            </defs>
                            <path d="M 20 100 A 80 80 0 0 1 180 100" stroke="#2c2c54" strokeWidth="12" fill="none"/>
                            <path d="M 20 100 A 80 80 0 0 1 160 45" stroke="url(#gaugeGradient)" strokeWidth="12" fill="none" strokeLinecap="round" className="gauge-fill"/>
                            <circle cx="100" cy="100" r="6" fill="#48dbfb" className="gauge-center"/>
                        </svg>
                        <div className="gauge-display">
                            <span className="gauge-value">{data.analytics.overview.complianceRate}%</span>
                            <span className="gauge-label">Compliance Score</span>
                        </div>
                    </div>
                </div>
                <div className="metric-details">
                    <h3>System Performance</h3>
                    <div className="performance-grid">
                        <div className="perf-item">
                            <span className="perf-label">Approval Rate</span>
                            <span className="perf-value">{Math.round((data.analytics.overview.approvedRequests / data.analytics.overview.totalRequests) * 100)}%</span>
                        </div>
                        <div className="perf-item">
                            <span className="perf-label">Avg Processing</span>
                            <span className="perf-value">{data.analytics.overview.avgApprovalTime} days</span>
                        </div>
                        <div className="perf-item">
                            <span className="perf-label">Policy Adherence</span>
                            <span className="perf-value">{data.analytics.overview.complianceRate}%</span>
                        </div>
                        <div className="perf-item">
                            <span className="perf-label">Risk Score</span>
                            <span className="perf-value low">{data.analytics.overview.riskScore}/100</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="metric-card secondary">
                <div className="metric-icon">💰</div>
                <div className="metric-content">
                    <h3>Financial Overview</h3>
                    <div className="financial-display">
                        <div className="amount-main">${(data.analytics.overview.totalSpend / 1000).toFixed(0)}K</div>
                        <div className="amount-sub">Total Spend YTD</div>
                    </div>
                    <div className="financial-breakdown">
                        <div className="breakdown-row">
                            <span>Budget Used:</span>
                            <span className="value">{data.analytics.overview.budgetUtilization}%</span>
                        </div>
                        <div className="breakdown-row">
                            <span>Avg per Trip:</span>
                            <span className="value">${data.analytics.overview.avgRequestValue.toLocaleString()}</span>
                        </div>
                        <div className="breakdown-row savings">
                            <span>Cost Savings:</span>
                            <span className="value">${(data.analytics.overview.costSavings / 1000).toFixed(0)}K</span>
                        </div>
                    </div>
                    <div className="budget-bar">
                        <div className="budget-fill" style={{ width: `${data.analytics.overview.budgetUtilization}%` }}></div>
                    </div>
                </div>
            </div>

            <div className="metric-card tertiary">
                <div className="metric-icon">🌱</div>
                <div className="metric-content">
                    <h3>Sustainability Impact</h3>
                    <div className="carbon-display">
                        <div className="carbon-amount">{(data.analytics.overview.carbonFootprint / 1000).toFixed(1)}</div>
                        <div className="carbon-unit">tons CO₂</div>
                    </div>
                    <div className="sustainability-metrics">
                        <div className="sustain-item">
                            <span className="sustain-icon">🌿</span>
                            <span className="sustain-text">15% reduction vs last year</span>
                        </div>
                        <div className="sustain-item">
                            <span className="sustain-icon">♻️</span>
                            <span className="sustain-text">Carbon offset program active</span>
                        </div>
                        <div className="sustain-item">
                            <span className="sustain-icon">⚡</span>
                            <span className="sustain-text">Green travel options promoted</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="metric-card quaternary">
                <div className="metric-icon">🛡️</div>
                <div className="metric-content">
                    <h3>Risk & Security</h3>
                    <div className="risk-overview">
                        <div className="risk-score low">
                            <span className="risk-number">{data.analytics.overview.riskScore}</span>
                            <span className="risk-max">/100</span>
                        </div>
                        <div className="risk-status">Low Risk Profile</div>
                    </div>
                    <div className="risk-breakdown">
                        <div className="risk-item">
                            <div className="risk-indicator low"></div>
                            <span>Low Risk: {data.analytics.riskAnalysis.lowRisk}</span>
                        </div>
                        <div className="risk-item">
                            <div className="risk-indicator medium"></div>
                            <span>Medium Risk: {data.analytics.riskAnalysis.mediumRisk}</span>
                        </div>
                        <div className="risk-item">
                            <div className="risk-indicator high"></div>
                            <span>High Risk: {data.analytics.riskAnalysis.highRisk}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* ACTIVITY FEED */}
        <div className="activity-quantum">
            <h2 className="section-title">Live Activity Feed</h2>
            <div className="activity-stream">
                {data.recentActivities.map((activity, index) => (
                    <div key={index} className={`activity-item ${activity.type}`} style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="activity-timeline-marker"></div>
                        <div className="activity-content">
                            <div className="activity-header">
                                <span className={`activity-type-badge ${activity.type}`}>
                                    {activity.type.toUpperCase()}
                                </span>
                                <span className="activity-time">{activity.time}</span>
                            </div>
                            <h4 className="activity-title">{activity.request}</h4>
                            <p className="activity-description">{activity.description}</p>
                            <div className="activity-user">by {activity.user}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* NOTIFICATIONS PANEL */}
        <div className="notifications-quantum">
            <h2 className="section-title">Smart Notifications</h2>
            <div className="notifications-list">
                {data.notifications.map((notification, index) => (
                    <div key={index} className={`notification-item ${notification.type} ${notification.priority}`}>
                        <div className="notification-icon">
                            {notification.type === 'urgent' ? '🚨' : 
                             notification.type === 'reminder' ? '⏰' : 
                             notification.type === 'success' ? '✅' : 'ℹ️'}
                        </div>
                        <div className="notification-content">
                            <p className="notification-message">{notification.message}</p>
                            <span className="notification-time">{notification.time}</span>
                        </div>
                        <button className="notification-dismiss">×</button>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

// REQUESTS QUANTUM COMPONENT
const RequestsQuantum = ({ data, filters, setFilters, preferences }) => (
    <div className="requests-quantum">
        <div className="requests-command-header">
            <div className="header-content">
                <h1 className="quantum-title">My Travel Journeys</h1>
                <p className="quantum-subtitle">Command center for all your travel missions</p>
            </div>
            <button className="create-mission-btn">
                <div className="btn-energy"></div>
                <span className="btn-icon">🚀</span>
                <span className="btn-text">Launch New Mission</span>
            </button>
        </div>

        {/* QUANTUM SEARCH & FILTERS */}
        <div className="quantum-controls">
            <div className="search-quantum">
                <div className="search-field">
                    <input
                        type="text"
                        placeholder="Search across space and time..."
                        value={filters.searchTerm}
                        onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                        className="quantum-search-input"
                    />
                    <div className="search-effects">
                        <div className="search-scanner"></div>
                        <div className="search-icon">🔍</div>
                    </div>
                </div>
            </div>

            <div className="filters-quantum">
                <div className="filter-group">
                    <label>Status:</label>
                    <select 
                        value={filters.status} 
                        onChange={(e) => setFilters({...filters, status: e.target.value})}
                        className="quantum-select"
                    >
                        <option value="all">All Status</option>
                        <option value="draft">Draft</option>
                        <option value="submitted">Submitted</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Cost Range:</label>
                    <select 
                        value={filters.costRange} 
                        onChange={(e) => setFilters({...filters, costRange: e.target.value})}
                        className="quantum-select"
                    >
                        <option value="all">All Costs</option>
                        <option value="under_1000">Under $1,000</option>
                        <option value="1000_5000">$1,000 - $5,000</option>
                        <option value="5000_10000">$5,000 - $10,000</option>
                        <option value="over_10000">Over $10,000</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Priority:</label>
                    <select 
                        value={filters.priority} 
                        onChange={(e) => setFilters({...filters, priority: e.target.value})}
                        className="quantum-select"
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
            </div>
        </div>

        {/* REQUESTS GRID */}
        <div className="requests-quantum-grid">
            {data.requests.map((request, index) => (
                <div key={request.id} className="request-card-quantum" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="card-header-quantum">
                        <div className="request-meta">
                            <span className="request-id">{request.number}</span>
                            <div className={`status-quantum ${request.status}`}>
                                <div className="status-glow"></div>
                                <span className="status-text">{request.status.replace('_', ' ').toUpperCase()}</span>
                            </div>
                        </div>
                        <div className={`priority-quantum ${request.priority}`}>
                            <div className="priority-pulse"></div>
                            <span>{request.priority.toUpperCase()}</span>
                        </div>
                    </div>

                    <div className="card-body-quantum">
                        <div className="destination-display">
                            <h3 className="destination-name">{request.destination.city}, {request.destination.country}</h3>
                            <p className="trip-purpose">{request.purpose}</p>
                        </div>

                        <div className="trip-details-quantum">
                            <div className="detail-row">
                                <span className="detail-icon">📅</span>
                                <span className="detail-text">{request.startDate} - {request.endDate}</span>
                                <span className="detail-value">{request.duration} days</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-icon">💰</span>
                                <span className="detail-text">Estimated Cost</span>
                                <span className="detail-value cost">${request.estimatedCost?.toLocaleString()}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-icon">🌍</span>
                                <span className="detail-text">Carbon Impact</span>
                                <span className="detail-value carbon">{request.carbonFootprint} kg CO₂</span>
                            </div>
                        </div>

                        {request.itinerary && (
                            <div className="itinerary-preview-quantum">
                                <h4>Journey Preview</h4>
                                <div className="itinerary-timeline">
                                    {request.itinerary.slice(0, 3).map((item, idx) => (
                                        <div key={idx} className="timeline-item-quantum">
                                            <div className="timeline-marker">
                                                {item.type === 'flight' ? '✈️' : 
                                                 item.type === 'hotel' ? '🏨' : 
                                                 item.type === 'meeting' ? '🤝' : '🚗'}
                                            </div>
                                            <div className="timeline-content">
                                                <span className="timeline-title">{item.title || item.name || item.airline}</span>
                                                <span className="timeline-detail">{item.flightNumber || item.venue || item.company}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="card-actions-quantum">
                        <button className="action-btn primary">
                            <span className="btn-icon">👁️</span>
                            <span>View Details</span>
                        </button>
                        {request.status === 'draft' && (
                            <button className="action-btn secondary">
                                <span className="btn-icon">✏️</span>
                                <span>Edit</span>
                            </button>
                        )}
                        {request.status === 'approved' && (
                            <button className="action-btn success">
                                <span className="btn-icon">📋</span>
                                <span>Itinerary</span>
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    </div>
)

// APPROVALS QUANTUM COMPONENT
const ApprovalsQuantum = ({ data }) => (
    <div className="approvals-quantum">
        <div className="approvals-command-header">
            <div className="header-content">
                <h1 className="quantum-title">Approval Command Center</h1>
                <p className="quantum-subtitle">Central authority for travel authorization</p>
            </div>
            <div className="urgent-alerts">
                <div className="alert-counter critical">
                    <span className="counter-number">{data.pendingApprovals.filter(a => a.priority === 'high').length}</span>
                    <span className="counter-label">Critical</span>
                    <div className="alert-pulse"></div>
                </div>
                <div className="alert-counter warning">
                    <span className="counter-number">{data.pendingApprovals.filter(a => a.daysWaiting > 2).length}</span>
                    <span className="counter-label">Overdue</span>
                </div>
            </div>
        </div>

        {/* APPROVAL DASHBOARD */}
        <div className="approval-dashboard-quantum">
            <div className="dashboard-metrics-quantum">
                <div className="metric-tile">
                    <div className="tile-icon pending">⏳</div>
                    <div className="tile-content">
                        <span className="tile-number">{data.pendingApprovals.length}</span>
                        <span className="tile-label">Pending</span>
                    </div>
                    <div className="tile-trend">+3 today</div>
                </div>

                <div className="metric-tile">
                    <div className="tile-icon efficiency">⚡</div>
                    <div className="tile-content">
                        <span className="tile-number">{data.analytics.overview.avgApprovalTime}</span>
                        <span className="tile-label">Avg Days</span>
                    </div>
                    <div className="tile-trend positive">-0.3 vs last month</div>
                </div>

                <div className="metric-tile">
                    <div className="tile-icon financial">💎</div>
                    <div className="tile-content">
                        <span className="tile-number">${(data.pendingApprovals.reduce((sum, a) => sum + a.cost, 0) / 1000).toFixed(0)}K</span>
                        <span className="tile-label">Value</span>
                    </div>
                    <div className="tile-trend">Awaiting approval</div>
                </div>
            </div>

            <div className="quick-actions-quantum">
                <h3>Quantum Actions</h3>
                <div className="action-grid">
                    <button className="quantum-action-btn approve-all">
                        <div className="action-energy"></div>
                        <span className="action-icon">✨</span>
                        <span className="action-text">Auto-Approve Compliant</span>
                    </button>
                    <button className="quantum-action-btn escalate">
                        <div className="action-energy"></div>
                        <span className="action-icon">🚀</span>
                        <span className="action-text">Escalate Overdue</span>
                    </button>
                    <button className="quantum-action-btn analytics">
                        <div className="action-energy"></div>
                        <span className="action-icon">📊</span>
                        <span className="action-text">Generate Report</span>
                    </button>
                </div>
            </div>
        </div>

        {/* PENDING APPROVALS */}
        <div className="pending-approvals-quantum">
            <h2 className="section-title">Mission Approvals Required</h2>
            <div className="approvals-grid-quantum">
                {data.pendingApprovals.map((approval, index) => (
                    <div key={approval.id} className="approval-card-quantum" style={{ animationDelay: `${index * 0.15}s` }}>
                        <div className="approval-header-quantum">
                            <div className="approval-priority">
                                <div className={`priority-orb ${approval.priority}`}></div>
                                <span className="priority-text">{approval.priority.toUpperCase()}</span>
                            </div>
                            <div className="waiting-time">
                                <span className="waiting-days">{approval.daysWaiting}</span>
                                <span className="waiting-label">days waiting</span>
                                {approval.daysWaiting > 3 && <div className="overdue-alert">⚠️</div>}
                            </div>
                        </div>

                        <div className="requester-quantum">
                            <div className="requester-avatar-3d">{approval.requester.avatar}</div>
                            <div className="requester-details">
                                <h4>{approval.requester.name}</h4>
                                <span className="department">{approval.requester.department}</span>
                            </div>
                        </div>

                        <div className="mission-details-quantum">
                            <h3 className="mission-destination">{approval.destination}</h3>
                            <p className="mission-purpose">{approval.purpose}</p>
                            <div className="mission-cost">
                                <span className="cost-amount">${approval.cost.toLocaleString()}</span>
                                <span className="approval-level">{approval.approvalLevel} approval</span>
                            </div>
                        </div>

                        <div className="business-context">
                            <div className="context-item">
                                <span className="context-label">Justification:</span>
                                <span className="context-value">{approval.businessJustification}</span>
                            </div>
                            <div className="context-item">
                                <span className="context-label">Budget Impact:</span>
                                <span className="context-value">{approval.budgetImpact}</span>
                            </div>
                        </div>

                        <div className="approval-actions-quantum">
                            <button className="approve-btn-quantum">
                                <div className="btn-quantum-energy approve"></div>
                                <span className="btn-icon">✅</span>
                                <span className="btn-text">Approve Mission</span>
                            </button>
                            <button className="reject-btn-quantum">
                                <div className="btn-quantum-energy reject"></div>
                                <span className="btn-icon">❌</span>
                                <span className="btn-text">Reject</span>
                            </button>
                            <button className="info-btn-quantum">
                                <div className="btn-quantum-energy info"></div>
                                <span className="btn-icon">💬</span>
                                <span className="btn-text">Request Info</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

// ANALYTICS QUANTUM COMPONENT
const AnalyticsQuantum = ({ data }) => (
    <div className="analytics-quantum">
        <div className="analytics-command-header">
            <div className="header-content">
                <h1 className="quantum-title">Travel Intelligence Matrix</h1>
                <p className="quantum-subtitle">Advanced predictive analytics and business intelligence</p>
            </div>
            <div className="intelligence-controls">
                <button className="intelligence-btn active">🎯 Overview</button>
                <button className="intelligence-btn">💰 Financial</button>
                <button className="intelligence-btn">🌍 Geographic</button>
                <button className="intelligence-btn">🔮 Predictive</button>
            </div>
        </div>

        {/* PREDICTIVE ANALYTICS */}
        <div className="predictive-quantum">
            <h2 className="section-title">Quantum Predictions</h2>
            <div className="predictions-grid">
                <div className="prediction-card">
                    <div className="prediction-visual">
                        <div className="crystal-ball">
                            <div className="inner-vision"></div>
                            <div className="prediction-particles">
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className={`prediction-particle particle-${i + 1}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="prediction-content">
                        <h3>Next Month Forecast</h3>
                        <div className="prediction-value">{data.analytics.predictions.nextMonthRequests} requests</div>
                        <div className="prediction-confidence">96% confidence</div>
                        <div className="prediction-trend">+15% increase predicted</div>
                    </div>
                </div>

                <div className="prediction-card">
                    <div className="prediction-visual">
                        <div className="trend-graph">
                            <svg viewBox="0 0 100 50" className="mini-trend">
                                <path d="M5,45 L25,35 L45,25 L65,20 L85,15" 
                                      stroke="#4facfe" strokeWidth="2" fill="none" 
                                      className="trend-line"/>
                                <circle cx="85" cy="15" r="2" fill="#4facfe" className="trend-point"/>
                            </svg>
                        </div>
                    </div>
                    <div className="prediction-content">
                        <h3>Peak Season Alert</h3>
                        <div className="prediction-value">{data.analytics.predictions.peakSeasonPrediction}</div>
                        <div className="prediction-confidence">Based on historical data</div>
                        <div className="prediction-trend">Prepare for 40% increase</div>
                    </div>
                </div>

                <div className="prediction-card">
                    <div className="prediction-visual">
                        <div className="optimization-display">
                            <div className="savings-indicator">
                                <div className="savings-ring">
                                    <div className="savings-fill"></div>
                                </div>
                                <span className="savings-percentage">18%</span>
                            </div>
                        </div>
                    </div>
                    <div className="prediction-content">
                        <h3>Cost Optimization</h3>
                        <div className="prediction-value">${(data.analytics.predictions.costOptimizationPotential / 1000).toFixed(0)}K potential savings</div>
                        <div className="prediction-confidence">AI-powered analysis</div>
                        <div className="prediction-trend">Implement suggestions</div>
                    </div>
                </div>
            </div>
        </div>

        {/* ADVANCED VISUALIZATIONS */}
        <div className="visualizations-quantum">
            <div className="viz-grid">
                <div className="viz-card large">
                    <h3 className="viz-title">Travel Universe Map</h3>
                    <div className="universe-map">
                        <div className="map-container">
                            <div className="continents">
                                {data.analytics.destinations.map((dest, index) => (
                                    <div key={dest.name} 
                                         className={`destination-node node-${index + 1}`}
                                         style={{ 
                                             left: `${20 + index * 15}%`, 
                                             top: `${30 + (index % 3) * 20}%`,
                                             animationDelay: `${index * 0.5}s`
                                         }}>
                                        <div className="node-pulse"></div>
                                        <div className="node-info">
                                            <span className="node-name">{dest.name}</span>
                                            <span className="node-requests">{dest.requests} trips</span>
                                            <span className="node-spend">${(dest.spend / 1000).toFixed(0)}K</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="travel-routes">
                                {[...Array(10)].map((_, i) => (
                                    <div key={i} className={`route route-${i + 1}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="viz-card">
                    <h3 className="viz-title">Department Performance Matrix</h3>
                    <div className="performance-matrix">
                        {data.analytics.departments.map((dept, index) => (
                            <div key={dept.name} className="matrix-row">
                                <div className="dept-info">
                                    <span className="dept-name">{dept.name}</span>
                                    <span className="dept-requests">{dept.requests} requests</span>
                                </div>
                                <div className="performance-viz">
                                    <div className="performance-bar">
                                        <div className="bar-segment utilization" 
                                             style={{ width: `${dept.utilization}%` }}></div>
                                    </div>
                                    <span className="performance-score">{dept.utilization}%</span>
                                </div>
                                <div className="dept-spend">${(dept.spend / 1000).toFixed(0)}K</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
)

// EXPENSES QUANTUM COMPONENT
const ExpensesQuantum = ({ data }) => (
    <div className="expenses-quantum">
        <div className="expenses-header">
            <h1 className="quantum-title">Financial Treasury</h1>
            <p className="quantum-subtitle">Advanced expense management and reimbursement center</p>
        </div>

        <div className="treasury-overview">
            <div className="treasury-stats">
                <div className="treasury-card">
                    <div className="treasury-icon">💎</div>
                    <div className="treasury-content">
                        <h3>Total Processed</h3>
                        <div className="treasury-amount">$1.2M</div>
                        <div className="treasury-trend positive">+8% vs last quarter</div>
                    </div>
                </div>

                <div className="treasury-card">
                    <div className="treasury-icon">⚡</div>
                    <div className="treasury-content">
                        <h3>Processing Speed</h3>
                        <div className="treasury-amount">1.8 days</div>
                        <div className="treasury-trend positive">-0.5 days improvement</div>
                    </div>
                </div>

                <div className="treasury-card">
                    <div className="treasury-icon">🎯</div>
                    <div className="treasury-content">
                        <h3>Accuracy Rate</h3>
                        <div className="treasury-amount">99.2%</div>
                        <div className="treasury-trend stable">Maintained excellence</div>
                    </div>
                </div>
            </div>
        </div>

        <div className="expense-categories">
            <h3>Expense Category Analysis</h3>
            <div className="category-breakdown">
                {[
                    { name: 'Airfare', amount: 450000, percentage: 45, color: '#4f46e5' },
                    { name: 'Hotels', amount: 300000, percentage: 30, color: '#06b6d4' },
                    { name: 'Ground Transport', amount: 150000, percentage: 15, color: '#10b981' },
                    { name: 'Meals & Entertainment', amount: 80000, percentage: 8, color: '#f59e0b' },
                    { name: 'Other', amount: 20000, percentage: 2, color: '#6b7280' }
                ].map((category, index) => (
                    <div key={category.name} className="category-item">
                        <div className="category-info">
                            <span className="category-name">{category.name}</span>
                            <span className="category-amount">${(category.amount / 1000).toFixed(0)}K</span>
                        </div>
                        <div className="category-visual">
                            <div className="category-bar">
                                <div className="category-fill" 
                                     style={{ 
                                         width: `${category.percentage}%`,
                                         backgroundColor: category.color,
                                         animationDelay: `${index * 0.2}s`
                                     }}></div>
                            </div>
                            <span className="category-percentage">{category.percentage}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

export default TravelSystemUltra