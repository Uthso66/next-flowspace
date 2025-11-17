"use client"
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Clock } from "lucide-react";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export default function EventCard({ title, image, slug, location, date, time }: Props) {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <Link
            href={`/events/${slug}`}
            className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
        >
            {/* Image */}
            <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/images/event-placeholder.jpg';
                    }}
                />
            </div>

            <div className="p-4">
                {/* Location */}
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                    <MapPin size={16} className="flex-shrink-0" />
                    <span className="truncate">{location}</span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-lg mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {title}
                </h3>

                {/* Date and Time */}
                <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} className="flex-shrink-0" />
                        <span>{formattedDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="flex-shrink-0" />
                        <span>{time}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}