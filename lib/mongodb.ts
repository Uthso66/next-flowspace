import mongoose from 'mongoose';

// Define the connection cache type
type MongooseCache = {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

// Extend the global object to include our mongoose cache
declare global {
    var mongoose: MongooseCache | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

// Validate MongoDB URI on startup
if (!MONGODB_URI) {
    throw new Error(
        'Please define the MONGODB_URI environment variable inside .env.local'
    );
}

// Store the validated URI in a constant that TypeScript knows is defined
const DB_URI: string = MONGODB_URI;

// Initialize the cache on the global object to persist across hot reloads in development
const cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
    global.mongoose = cached;
}

/**
 * Establishes a connection to MongoDB using Mongoose.
 * Caches the connection to prevent multiple connections during development hot reloads.
 * Includes production-ready connection options and error handling.
 *
 * @returns Promise resolving to the Mongoose instance
 * @throws Error if connection fails or MONGODB_URI is not defined
 */
async function connectDB(): Promise<typeof mongoose> {
    // Return existing connection if available
    if (cached.conn) {
        console.log('✅ Using cached database connection');
        return cached.conn;
    }

    // Create new connection promise if one doesn't exist
    if (!cached.promise) {
        const options: mongoose.ConnectOptions = {
            bufferCommands: false, // Disable Mongoose buffering
            maxPoolSize: 10, // Maximum number of sockets in the connection pool
            serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
            socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
            family: 4, // Use IPv4, skip trying IPv6
        };

        console.log('🔄 Creating new database connection...');

        // Create a new connection promise using the validated URI
        cached.promise = mongoose.connect(DB_URI, options)
            .then((mongooseInstance) => {
                console.log('✅ Database connected successfully');
                return mongooseInstance;
            })
            .catch((error) => {
                // Reset promise on error to allow retry
                cached.promise = null;
                console.error('❌ Database connection failed:', error);
                throw error;
            });
    }

    try {
        // Wait for the connection to establish
        cached.conn = await cached.promise;

        // Set up connection event handlers (only once)
        mongoose.connection.on('error', (error) => {
            console.error('❌ MongoDB connection error:', error);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('⚠️ MongoDB disconnected');
            cached.conn = null;
            cached.promise = null;
        });

        // Handle application termination
        process.on('SIGINT', async () => {
            try {
                await mongoose.connection.close();
                console.log('📦 MongoDB connection closed through app termination');
                process.exit(0);
            } catch (error) {
                console.error('Error closing database connection:', error);
                process.exit(1);
            }
        });

        return cached.conn;
    } catch (error) {
        // Reset cache on connection failure
        cached.promise = null;
        throw error;
    }
}

export default connectDB;