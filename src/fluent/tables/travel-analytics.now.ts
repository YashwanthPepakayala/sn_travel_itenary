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

// ADVANCED TRAVEL ANALYTICS & REPORTING TABLE
export const x_1595394_travel_r_travel_analytics = Table({
    name: 'x_1595394_travel_r_travel_analytics',
    label: 'Travel Analytics',
    schema: {
        // METRIC IDENTIFICATION
        metric_name: StringColumn({
            label: 'Metric Name',
            maxLength: 200,
            mandatory: true
        }),
        metric_code: StringColumn({
            label: 'Metric Code',
            maxLength: 50,
            mandatory: true
        }),
        metric_category: StringColumn({
            label: 'Metric Category',
            choices: {
                financial: { label: 'Financial Metrics', sequence: 0 },
                operational: { label: 'Operational Metrics', sequence: 1 },
                compliance: { label: 'Compliance Metrics', sequence: 2 },
                satisfaction: { label: 'User Satisfaction', sequence: 3 },
                environmental: { label: 'Environmental Impact', sequence: 4 },
                risk: { label: 'Risk Assessment', sequence: 5 },
                performance: { label: 'Performance Metrics', sequence: 6 },
                predictive: { label: 'Predictive Analytics', sequence: 7 }
            },
            mandatory: true
        }),
        
        // TIME PERIOD DEFINITION
        period_type: StringColumn({
            label: 'Period Type',
            choices: {
                daily: { label: 'Daily', sequence: 0 },
                weekly: { label: 'Weekly', sequence: 1 },
                monthly: { label: 'Monthly', sequence: 2 },
                quarterly: { label: 'Quarterly', sequence: 3 },
                yearly: { label: 'Yearly', sequence: 4 },
                ytd: { label: 'Year to Date', sequence: 5 },
                rolling_12: { label: 'Rolling 12 Months', sequence: 6 },
                custom: { label: 'Custom Period', sequence: 7 }
            },
            mandatory: true
        }),
        period_start: DateColumn({
            label: 'Period Start Date',
            mandatory: true
        }),
        period_end: DateColumn({
            label: 'Period End Date',
            mandatory: true
        }),
        fiscal_year: IntegerColumn({
            label: 'Fiscal Year'
        }),
        fiscal_quarter: IntegerColumn({
            label: 'Fiscal Quarter'
        }),
        
        // METRIC VALUES
        value: DecimalColumn({
            label: 'Metric Value',
            scale: 4
        }),
        target_value: DecimalColumn({
            label: 'Target Value',
            scale: 4
        }),
        benchmark_value: DecimalColumn({
            label: 'Industry Benchmark',
            scale: 4
        }),
        previous_period_value: DecimalColumn({
            label: 'Previous Period Value',
            scale: 4
        }),
        
        // DIMENSIONAL ANALYSIS
        department: ReferenceColumn({
            label: 'Department',
            reference: 'cmn_department'
        }),
        cost_center: StringColumn({
            label: 'Cost Center',
            maxLength: 50
        }),
        location: StringColumn({
            label: 'Location/Office',
            maxLength: 100
        }),
        region: StringColumn({
            label: 'Region',
            maxLength: 100
        }),
        business_unit: StringColumn({
            label: 'Business Unit',
            maxLength: 100
        }),
        
        // TRAVEL SPECIFIC DIMENSIONS
        destination_country: StringColumn({
            label: 'Destination Country',
            maxLength: 100
        }),
        destination_region: StringColumn({
            label: 'Destination Region',
            maxLength: 100
        }),
        travel_type: StringColumn({
            label: 'Travel Type',
            choices: {
                domestic: { label: 'Domestic', sequence: 0 },
                international: { label: 'International', sequence: 1 },
                both: { label: 'Both', sequence: 2 }
            }
        }),
        travel_purpose: StringColumn({
            label: 'Travel Purpose Category',
            maxLength: 100
        }),
        
        // CALCULATED METRICS
        variance_amount: DecimalColumn({
            label: 'Variance from Target',
            scale: 4
        }),
        variance_percentage: DecimalColumn({
            label: 'Variance Percentage',
            scale: 2
        }),
        growth_rate: DecimalColumn({
            label: 'Growth Rate (%)',
            scale: 2
        }),
        trend_direction: StringColumn({
            label: 'Trend Direction',
            choices: {
                increasing: { label: 'Increasing', sequence: 0 },
                decreasing: { label: 'Decreasing', sequence: 1 },
                stable: { label: 'Stable', sequence: 2 },
                volatile: { label: 'Volatile', sequence: 3 }
            }
        }),
        
        // CONFIDENCE & RELIABILITY
        confidence_level: DecimalColumn({
            label: 'Confidence Level (%)',
            scale: 1
        }),
        data_quality_score: IntegerColumn({
            label: 'Data Quality Score (1-100)'
        }),
        sample_size: IntegerColumn({
            label: 'Sample Size'
        }),
        
        // CALCULATION METHODOLOGY
        calculation_method: StringColumn({
            label: 'Calculation Method',
            maxLength: 500
        }),
        data_sources: StringColumn({
            label: 'Data Sources',
            maxLength: 1000
        }),
        formula: StringColumn({
            label: 'Calculation Formula',
            maxLength: 2000
        }),
        
        // THRESHOLDS & ALERTS
        red_threshold: DecimalColumn({
            label: 'Red Alert Threshold',
            scale: 4
        }),
        yellow_threshold: DecimalColumn({
            label: 'Yellow Warning Threshold',
            scale: 4
        }),
        green_threshold: DecimalColumn({
            label: 'Green Target Threshold',
            scale: 4
        }),
        current_status: StringColumn({
            label: 'Current Status',
            choices: {
                green: { label: 'Green (On Target)', sequence: 0 },
                yellow: { label: 'Yellow (Warning)', sequence: 1 },
                red: { label: 'Red (Critical)', sequence: 2 },
                unknown: { label: 'Unknown', sequence: 3 }
            }
        }),
        
        // PREDICTIVE ANALYTICS
        forecast_value: DecimalColumn({
            label: 'Forecasted Value',
            scale: 4
        }),
        forecast_confidence: DecimalColumn({
            label: 'Forecast Confidence (%)',
            scale: 1
        }),
        forecast_method: StringColumn({
            label: 'Forecasting Method',
            choices: {
                linear_regression: { label: 'Linear Regression', sequence: 0 },
                time_series: { label: 'Time Series Analysis', sequence: 1 },
                machine_learning: { label: 'Machine Learning', sequence: 2 },
                expert_judgment: { label: 'Expert Judgment', sequence: 3 },
                historical_average: { label: 'Historical Average', sequence: 4 }
            }
        }),
        
        // BUSINESS CONTEXT
        business_impact: StringColumn({
            label: 'Business Impact',
            choices: {
                low: { label: 'Low Impact', sequence: 0 },
                medium: { label: 'Medium Impact', sequence: 1 },
                high: { label: 'High Impact', sequence: 2 },
                critical: { label: 'Critical Impact', sequence: 3 }
            }
        }),
        action_required: BooleanColumn({
            label: 'Action Required',
            defaultValue: false
        }),
        recommended_actions: StringColumn({
            label: 'Recommended Actions',
            maxLength: 2000
        }),
        
        // METADATA & PROCESSING
        last_calculated: DateTimeColumn({
            label: 'Last Calculated',
            mandatory: true
        }),
        calculated_by: ReferenceColumn({
            label: 'Calculated By (System/User)',
            reference: 'sys_user'
        }),
        calculation_duration_ms: IntegerColumn({
            label: 'Calculation Duration (ms)'
        }),
        
        // REPORTING & VISUALIZATION
        display_format: StringColumn({
            label: 'Display Format',
            choices: {
                number: { label: 'Number', sequence: 0 },
                percentage: { label: 'Percentage', sequence: 1 },
                currency: { label: 'Currency', sequence: 2 },
                ratio: { label: 'Ratio', sequence: 3 },
                index: { label: 'Index', sequence: 4 }
            },
            defaultValue: 'number'
        }),
        decimal_places: IntegerColumn({
            label: 'Decimal Places',
            defaultValue: 2
        }),
        chart_type: StringColumn({
            label: 'Preferred Chart Type',
            choices: {
                line: { label: 'Line Chart', sequence: 0 },
                bar: { label: 'Bar Chart', sequence: 1 },
                pie: { label: 'Pie Chart', sequence: 2 },
                gauge: { label: 'Gauge', sequence: 3 },
                table: { label: 'Table', sequence: 4 },
                heatmap: { label: 'Heatmap', sequence: 5 }
            }
        }),
        
        // NOTES & COMMENTARY
        notes: StringColumn({
            label: 'Analyst Notes',
            maxLength: 2000
        }),
        data_issues: StringColumn({
            label: 'Data Quality Issues',
            maxLength: 1000
        }),
        methodology_changes: StringColumn({
            label: 'Methodology Changes',
            maxLength: 1000
        }),
        
        // EXTERNAL BENCHMARKS
        industry_benchmark: DecimalColumn({
            label: 'Industry Benchmark',
            scale: 4
        }),
        peer_average: DecimalColumn({
            label: 'Peer Group Average',
            scale: 4
        }),
        best_in_class: DecimalColumn({
            label: 'Best in Class Value',
            scale: 4
        })
    }
})