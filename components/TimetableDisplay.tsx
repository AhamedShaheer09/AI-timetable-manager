
import React from 'react';
import { TimetableEntry } from '../types';
import EventCard from './EventCard';

interface TimetableDisplayProps {
  entries: TimetableEntry[];
  onEdit: (entry: TimetableEntry) => void;
  onDelete: (id: string) => void;
}

const TimetableDisplay: React.FC<TimetableDisplayProps> = ({ entries, onEdit, onDelete }) => {
    
    const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() || a.startTime.localeCompare(b.startTime));

    const groupedEntries = sortedEntries.reduce<Record<string, TimetableEntry[]>>((acc, entry) => {
        const date = entry.date;
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(entry);
        return acc;
    }, {});

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString + 'T00:00:00').toLocaleDateString(undefined, options);
    };

    return (
        <div className="space-y-8">
            {Object.keys(groupedEntries).map(date => (
                <div key={date}>
                    <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-border text-primary">
                        {formatDate(date)}
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {groupedEntries[date].map(entry => (
                            <EventCard key={entry.id} entry={entry} onEdit={onEdit} onDelete={onDelete} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TimetableDisplay;
