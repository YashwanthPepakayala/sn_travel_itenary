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

// COMPREHENSIVE TRAVEL ITINERARY TABLE
export const x_1595394_travel_r_travel_itinerary = Table({
    name: 'x_1595394_travel_r_travel_itinerary',
    label: 'Travel Itinerary',
    schema: {
        travel_request: ReferenceColumn({
            label: 'Travel Request',
            reference: 'x_1595394_travel_r_travel_request',
            mandatory: true
        }),
        
        // ITINERARY ITEM DETAILS
        item_type: StringColumn({
            label: 'Itinerary Item Type',
            choices: {
                flight: { label: 'Flight', sequence: 0 },
                train: { label: 'Train', sequence: 1 },
                bus: { label: 'Bus/Coach', sequence: 2 },
                car_rental: { label: 'Car Rental', sequence: 3 },
                taxi_uber: { label: 'Taxi/Uber', sequence: 4 },
                hotel: { label: 'Hotel', sequence: 5 },
                meeting: { label: 'Meeting/Appointment', sequence: 6 },
                conference: { label: 'Conference/Event', sequence: 7 },
                meal: { label: 'Business Meal', sequence: 8 },
                activity: { label: 'Business Activity', sequence: 9 },
                other: { label: 'Other', sequence: 10 }
            },
            mandatory: true
        }),
        
        // TIMING & SCHEDULING
        start_date: DateColumn({
            label: 'Start Date',
            mandatory: true
        }),
        start_time: StringColumn({
            label: 'Start Time',
            maxLength: 20
        }),
        end_date: DateColumn({
            label: 'End Date'
        }),
        end_time: StringColumn({
            label: 'End Time',
            maxLength: 20
        }),
        duration_hours: DecimalColumn({
            label: 'Duration (Hours)',
            scale: 1
        }),
        
        // LOCATION DETAILS
        departure_location: StringColumn({
            label: 'Departure Location',
            maxLength: 300
        }),
        departure_address: StringColumn({
            label: 'Departure Address',
            maxLength: 500
        }),
        arrival_location: StringColumn({
            label: 'Arrival Location',
            maxLength: 300
        }),
        arrival_address: StringColumn({
            label: 'Arrival Address',
            maxLength: 500
        }),
        
        // BOOKING & CONFIRMATION DETAILS
        confirmation_number: StringColumn({
            label: 'Confirmation Number',
            maxLength: 100
        }),
        booking_reference: StringColumn({
            label: 'Booking Reference',
            maxLength: 100
        }),
        vendor_name: StringColumn({
            label: 'Vendor/Provider',
            maxLength: 200
        }),
        
        // COST INFORMATION
        cost: DecimalColumn({
            label: 'Cost',
            scale: 2
        }),
        currency: StringColumn({
            label: 'Currency',
            choices: {
                usd: { label: 'USD', sequence: 0 },
                eur: { label: 'EUR', sequence: 1 },
                gbp: { label: 'GBP', sequence: 2 },
                cad: { label: 'CAD', sequence: 3 },
                aud: { label: 'AUD', sequence: 4 },
                jpy: { label: 'JPY', sequence: 5 },
                inr: { label: 'INR', sequence: 6 }
            },
            defaultValue: 'usd'
        }),
        
        // FLIGHT SPECIFIC DETAILS
        flight_number: StringColumn({
            label: 'Flight Number',
            maxLength: 20
        }),
        airline: StringColumn({
            label: 'Airline',
            maxLength: 100
        }),
        seat_number: StringColumn({
            label: 'Seat Number',
            maxLength: 10
        }),
        gate: StringColumn({
            label: 'Gate',
            maxLength: 10
        }),
        terminal: StringColumn({
            label: 'Terminal',
            maxLength: 20
        }),
        
        // HOTEL SPECIFIC DETAILS
        hotel_name: StringColumn({
            label: 'Hotel Name',
            maxLength: 200
        }),
        room_type: StringColumn({
            label: 'Room Type',
            maxLength: 100
        }),
        room_number: StringColumn({
            label: 'Room Number',
            maxLength: 20
        }),
        check_in_time: StringColumn({
            label: 'Check-in Time',
            maxLength: 20
        }),
        check_out_time: StringColumn({
            label: 'Check-out Time',
            maxLength: 20
        }),
        
        // MEETING/EVENT DETAILS
        meeting_title: StringColumn({
            label: 'Meeting/Event Title',
            maxLength: 300
        }),
        attendees: StringColumn({
            label: 'Attendees',
            maxLength: 1000
        }),
        meeting_room: StringColumn({
            label: 'Meeting Room/Venue',
            maxLength: 200
        }),
        
        // STATUS & MANAGEMENT
        status: StringColumn({
            label: 'Status',
            choices: {
                planned: { label: 'Planned', sequence: 0 },
                booked: { label: 'Booked', sequence: 1 },
                confirmed: { label: 'Confirmed', sequence: 2 },
                checked_in: { label: 'Checked In', sequence: 3 },
                in_progress: { label: 'In Progress', sequence: 4 },
                completed: { label: 'Completed', sequence: 5 },
                cancelled: { label: 'Cancelled', sequence: 6 },
                delayed: { label: 'Delayed', sequence: 7 }
            },
            defaultValue: 'planned'
        }),
        
        // ADDITIONAL INFORMATION
        notes: StringColumn({
            label: 'Notes',
            maxLength: 1000
        }),
        special_instructions: StringColumn({
            label: 'Special Instructions',
            maxLength: 500
        }),
        contact_number: StringColumn({
            label: 'Contact Number',
            maxLength: 50
        }),
        
        // SEQUENCE & ORGANIZATION
        sequence: IntegerColumn({
            label: 'Sequence Order',
            mandatory: true
        }),
        
        // AUTOMATED TRACKING
        gps_coordinates: StringColumn({
            label: 'GPS Coordinates',
            maxLength: 100
        }),
        time_zone: StringColumn({
            label: 'Time Zone',
            maxLength: 50
        }),
        
        // EXPENSE TRACKING
        expense_category: StringColumn({
            label: 'Expense Category',
            choices: {
                transportation: { label: 'Transportation', sequence: 0 },
                lodging: { label: 'Lodging', sequence: 1 },
                meals: { label: 'Meals & Entertainment', sequence: 2 },
                communication: { label: 'Communication', sequence: 3 },
                other: { label: 'Other', sequence: 4 }
            }
        }),
        
        // POLICY COMPLIANCE
        policy_compliant: BooleanColumn({
            label: 'Policy Compliant',
            defaultValue: true
        }),
        policy_exception_reason: StringColumn({
            label: 'Policy Exception Reason',
            maxLength: 500
        })
    }
})