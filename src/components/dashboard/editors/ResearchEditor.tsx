import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { storage, Book, ResearchInterest } from '../../../utils/storage';

export function ResearchEditor() {
  const [books, setBooks] = useState<Book[]>(storage.getBooks());
  const [interests, setInterests] = useState<ResearchInterest[]>(storage.getResearchInterests());
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [editingInterest, setEditingInterest] = useState<ResearchInterest | null>(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const [showInterestForm, setShowInterestForm] = useState(false);

  const handleSaveBooks = () => {
    storage.setBooks(books);
    alert('Books saved successfully!');
  };

  const handleSaveInterests = () => {
    storage.setResearchInterests(interests);
    alert('Research interests saved successfully!');
  };

  // Book operations
  const addBook = (book: Omit<Book, 'id'>) => {
    const newBook = { ...book, id: Date.now().toString() };
    setBooks([...books, newBook]);
    setShowBookForm(false);
  };

  const updateBook = (id: string, updatedBook: Omit<Book, 'id'>) => {
    setBooks(books.map(b => b.id === id ? { ...updatedBook, id } : b));
    setEditingBook(null);
  };

  const deleteBook = (id: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(b => b.id !== id));
    }
  };

  // Interest operations
  const addInterest = (interest: Omit<ResearchInterest, 'id'>) => {
    const newInterest = { ...interest, id: Date.now().toString() };
    setInterests([...interests, newInterest]);
    setShowInterestForm(false);
  };

  const updateInterest = (id: string, updatedInterest: Omit<ResearchInterest, 'id'>) => {
    setInterests(interests.map(i => i.id === id ? { ...updatedInterest, id } : i));
    setEditingInterest(null);
  };

  const deleteInterest = (id: string) => {
    if (confirm('Are you sure you want to delete this research interest?')) {
      setInterests(interests.filter(i => i.id !== id));
    }
  };

  return (
    <div className="max-w-6xl space-y-12">
      {/* Books Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="uppercase tracking-tight text-black mb-3">Publications & Books</h2>
            <div className="w-20 h-1 bg-black mb-2"></div>
            <p className="text-gray-700">Manage your publications and books</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowBookForm(true)}
              className="flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Book
            </button>
            <button
              onClick={handleSaveBooks}
              className="flex items-center gap-2 bg-white text-black px-5 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm"
            >
              <Save className="w-4 h-4" />
              Save Books
            </button>
          </div>
        </div>

        {showBookForm && (
          <BookForm
            onSave={addBook}
            onCancel={() => setShowBookForm(false)}
          />
        )}

        <div className="grid gap-4">
          {books.map((book) => (
            <div key={book.id} className="bg-white border-2 border-black p-6">
              {editingBook?.id === book.id ? (
                <BookForm
                  book={editingBook}
                  onSave={(updated) => updateBook(book.id, updated)}
                  onCancel={() => setEditingBook(null)}
                />
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-black uppercase tracking-wide mb-3">{book.title}</h3>
                    <p className="text-gray-600 text-sm mb-1">Year: {book.year}</p>
                    <p className="text-gray-600 text-sm">PDF: {book.pdfUrl}</p>
                    {book.coverImage && (
                      <p className="text-gray-600 text-sm">Cover: {book.coverImage}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingBook(book)}
                      className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteBook(book.id)}
                      className="p-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Research Interests Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="uppercase tracking-tight text-black mb-3">Research Interests</h2>
            <div className="w-20 h-1 bg-black mb-2"></div>
            <p className="text-gray-700">Manage your research interest areas</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowInterestForm(true)}
              className="flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Interest
            </button>
            <button
              onClick={handleSaveInterests}
              className="flex items-center gap-2 bg-white text-black px-5 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm"
            >
              <Save className="w-4 h-4" />
              Save Interests
            </button>
          </div>
        </div>

        {showInterestForm && (
          <InterestForm
            onSave={addInterest}
            onCancel={() => setShowInterestForm(false)}
          />
        )}

        <div className="grid gap-4">
          {interests.map((interest) => (
            <div key={interest.id} className="bg-white border-2 border-black p-6">
              {editingInterest?.id === interest.id ? (
                <InterestForm
                  interest={editingInterest}
                  onSave={(updated) => updateInterest(interest.id, updated)}
                  onCancel={() => setEditingInterest(null)}
                />
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-black uppercase tracking-wide mb-3">{interest.title}</h3>
                    <p className="text-gray-600 text-sm">{interest.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingInterest(interest)}
                      className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteInterest(interest.id)}
                      className="p-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Book Form Component
function BookForm({ 
  book, 
  onSave, 
  onCancel 
}: { 
  book?: Book; 
  onSave: (book: Omit<Book, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    title: book?.title || '',
    year: book?.year || '',
    pdfUrl: book?.pdfUrl || '',
    coverImage: book?.coverImage || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-black p-6 mb-4">
      <div className="space-y-6">
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">Book Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            required
          />
        </div>
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">Year</label>
          <input
            type="text"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            required
          />
        </div>
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">PDF URL</label>
          <input
            type="text"
            value={formData.pdfUrl}
            onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            required
          />
        </div>
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">Cover Image URL (Optional)</label>
          <input
            type="text"
            value={formData.coverImage}
            onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 bg-white text-black px-5 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}

// Interest Form Component
function InterestForm({ 
  interest, 
  onSave, 
  onCancel 
}: { 
  interest?: ResearchInterest; 
  onSave: (interest: Omit<ResearchInterest, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    title: interest?.title || '',
    description: interest?.description || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-black p-6 mb-4">
      <div className="space-y-6">
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">Interest Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            required
          />
        </div>
        <div>
          <label className="block text-black uppercase tracking-wide text-xs mb-3">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            rows={3}
            required
          />
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 bg-white text-black px-5 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}