
import React from 'react';
import { TimetableEntry } from '../types';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';

interface EventCardProps {
  entry: TimetableEntry;
  onEdit: (entry: TimetableEntry) => void;
  onDelete: (id: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ entry, onEdit, onDelete }) => {
  return (
    <div className="bg-card rounded-lg shadow-lg p-5 flex flex-col justify-between border border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
      <div>
        <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-semibold text-primary bg-primary/10 px-2 py-1 rounded">{entry.subjectCode}</p>
            <p className="text-sm font-bold text-text-primary">{entry.startTime} - {entry.endTime}</p>
        </div>
        <h3 className="text-lg font-bold text-text-primary truncate">{entry.subjectName}</h3>
      </div>
      <div className="flex justify-end items-center mt-4 pt-4 border-t border-border/50 space-x-2">
        <button
          onClick={() => onEdit(entry)}
          className="p-2 text-text-secondary hover:text-primary transition-colors rounded-full hover:bg-secondary"
          aria-label="Edit entry"
        >
          <EditIcon />
        </button>
        <button
          onClick={() => onDelete(entry.id)}
          className="p-2 text-text-secondary hover:text-red-500 transition-colors rounded-full hover:bg-secondary"
          aria-label="Delete entry"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
};

export default EventCard;
