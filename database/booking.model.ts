import { Schema, model, models, Document, Types, Model } from 'mongoose';
import Event from './event.model';

// TypeScript interface for Booking document
export interface IBooking extends Document {
    eventId: Types.ObjectId;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
    {
        eventId: {
            type: Schema.Types.ObjectId,
            ref: 'Event',
            required: [true, 'Event ID is required'],
            index: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            validate: {
                validator: function (email: string) {
                    // Simple email validation regex (more reliable than complex ones)
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return emailRegex.test(email);
                },
                message: 'Please provide a valid email address',
            },
        },
    },
    {
        timestamps: true, // Auto-generate createdAt and updatedAt
    }
);

// Pre-save hook to validate event exists before creating booking
BookingSchema.pre('save', async function (next) {
    const booking = this as IBooking;

    // Only validate eventId if it's new or modified
    if (booking.isModified('eventId') || this.isNew) {
        try {
            const eventExists = await Event.findById(booking.eventId).select('_id');

            if (!eventExists) {
                const error = new Error(`Event with ID ${booking.eventId} does not exist`);
                return next(error);
            }
        } catch (error) {
            return next(error as Error);
        }
    }

    next();
});

// Create index on eventId for faster queries (already defined in schema, but explicit)
BookingSchema.index({ eventId: 1 });

// Create compound index for common queries (event bookings by date)
BookingSchema.index({ eventId: 1, createdAt: -1 });

// Create index on email for user booking lookups
BookingSchema.index({ email: 1 });

// Enforce one booking per event per email
BookingSchema.index({ eventId: 1, email: 1 }, { unique: true });

// Fix: Proper type for model
const Booking: Model<IBooking> = models.Booking || model<IBooking>('Booking', BookingSchema);

export default Booking;