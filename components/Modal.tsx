
import React, { useState, useEffect } from 'react';
import { TimetableEntry } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (entry: TimetableEntry) => void;
  entry: TimetableEntry | null;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onSave, entry }) => {
  const [formData, setFormData] = useState<TimetableEntry>({
    id: '',
    date: '',
    subjectCode: '',
    subjectName: '',
    startTime: '',
    endTime: '',
  });

  useEffect(() => {
    if (entry) {
      setFormData(entry);
    } else {
      setFormData({
        id: '',
        date: new Date().toISOString().split('T')[0],
        subjectCode: '',
        subjectName: '',
        startTime: '',
        endTime: '',
      });
    }
  }, [entry, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity" onClick={onClose}>
      <div className="bg-card rounded-lg shadow-xl p-8 w-full max-w-md mx-4 transform transition-all" onClick={e => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-6">{entry ? 'Edit Entry' : 'Add New Entry'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="subjectName" className="block text-sm font-medium text-text-secondary">Subject Name</label>
            <input type="text" name="subjectName" id="subjectName" value={formData.subjectName} onChange={handleChange} className="mt-1 block w-full bg-secondary border-border rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="subjectCode" className="block text-sm font-medium text-text-secondary">Subject Code</label>
            <input type="text" name="subjectCode" id="subjectCode" value={formData.subjectCode} onChange={handleChange} className="mt-1 block w-full bg-secondary border-border rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-text-secondary">Date</label>
            <input type="date" name="date" id="date" value={formData.date} onChange={handleChange} className="mt-1 block w-full bg-secondary border-border rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="startTime" className="block text-sm font-medium text-text-secondary">Start Time</label>
              <input type="time" name="startTime" id="startTime" value={formData.startTime} onChange={handleChange} className="mt-1 block w-full bg-secondary border-border rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
            </div>
            <div>
              <label htmlFor="endTime" className="block text-sm font-medium text-text-secondary">End Time</label>
              <input type="time" name="endTime" id="endTime" value={formData.endTime} onChange={handleChange} className="mt-1 block w-full bg-secondary border-border rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
            </div>
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md border border-border hover:bg-secondary transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-hover transition-colors">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
