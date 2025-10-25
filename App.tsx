
import React, { useState, useCallback } from 'react';
import { TimetableEntry } from './types';
import { extractTimetableFromImage } from './services/geminiService';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import TimetableDisplay from './components/TimetableDisplay';
import Spinner from './components/Spinner';
import Modal from './components/Modal';
import { PlusIcon } from './components/icons/PlusIcon';

const App: React.FC = () => {
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingEntry, setEditingEntry] = useState<TimetableEntry | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result?.toString().split(',')[1];
        if (base64String) {
          try {
            const data = await extractTimetableFromImage(base64String, file.type);
            setTimetable(data);
          } catch (err) {
             setError(err instanceof Error ? err.message : 'An unknown error occurred during processing.');
          } finally {
            setIsLoading(false);
          }
        } else {
            setError('Could not read the image file.');
            setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setIsLoading(false);
    }
  }, []);

  const handleOpenAddModal = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (entry: TimetableEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEntry(null);
  };

  const handleSaveEntry = (entry: TimetableEntry) => {
    if (editingEntry) {
      setTimetable(timetable.map(e => (e.id === entry.id ? entry : e)));
    } else {
      setTimetable([...timetable, { ...entry, id: crypto.randomUUID() }]);
    }
    handleCloseModal();
  };
  
  const handleDeleteEntry = (id: string) => {
    setTimetable(timetable.filter(e => e.id !== id));
  };
  
  const handleReset = () => {
    setTimetable([]);
    setError(null);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-background text-text-primary font-sans">
      <Header onReset={handleReset} hasData={timetable.length > 0} />
      <main className="container mx-auto p-4 md:p-8">
        {isLoading ? (
          <Spinner />
        ) : error ? (
          <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg">
            <h2 className="text-2xl font-bold text-red-400">Error</h2>
            <p className="mt-2 text-red-300">{error}</p>
            <button
                onClick={handleReset}
                className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
            >
                Try Again
            </button>
          </div>
        ) : timetable.length === 0 ? (
          <FileUpload onImageUpload={handleImageUpload} />
        ) : (
          <div>
            <TimetableDisplay
              entries={timetable}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteEntry}
            />
             <div className="fixed bottom-8 right-8">
                <button
                onClick={handleOpenAddModal}
                className="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary transition-transform hover:scale-110"
                aria-label="Add new timetable entry"
                >
                <PlusIcon />
                </button>
            </div>
          </div>
        )}
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onSave={handleSaveEntry}
            entry={editingEntry}
          />
        )}
      </main>
    </div>
  );
};

export default App;
