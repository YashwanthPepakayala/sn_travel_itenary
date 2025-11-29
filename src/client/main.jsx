import React from 'react'
import ReactDOM from 'react-dom/client'
import TravelSystemUltra from './app.jsx'

// Performance monitoring
const startTime = performance.now()

// Initialize Quantum Travel System
const initializeQuantumSystem = () => {
    console.log('%c🚀 TravelPro Quantum Initializing...', 'color: #4facfe; font-size: 14px; font-weight: bold;')
    
    const root = ReactDOM.createRoot(document.getElementById('root'))
    
    root.render(
        <React.StrictMode>
            <TravelSystemUltra />
        </React.StrictMode>
    )
    
    // Log initialization time
    const initTime = performance.now() - startTime
    console.log(`%c✨ Quantum System Initialized in ${initTime.toFixed(2)}ms`, 'color: #43e97b; font-weight: bold;')
    
    // Remove fallback loading screen
    const fallback = document.querySelector('.loading-fallback')
    if (fallback) {
        setTimeout(() => {
            fallback.style.opacity = '0'
            setTimeout(() => fallback.remove(), 500)
        }, 100)
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeQuantumSystem)
} else {
    initializeQuantumSystem()
}

// Global error boundary for React
window.addEventListener('error', (event) => {
    console.error('React Error:', event.error)
    // Could implement error reporting here
})

// Export for potential external access
window.TravelSystemQuantum = {
    version: '2.0.0-quantum',
    initialized: true,
    features: [
        'Quantum UI',
        'Predictive Analytics', 
        'Real-time Updates',
        'Advanced Security',
        'Mobile Optimized',
        'Accessibility Compliant'
    ]
}