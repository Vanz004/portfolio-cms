import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, ChevronDown, ChevronUp } from 'lucide-react';
import { storage, JournalYear, JournalPaper } from '../../../utils/storage';

export function JournalsEditor() {
  const [journals, setJournals] = useState<JournalYear[]>(
    storage.getJournals().sort((a, b) => b.year - a.year)
  );
  const [expandedYear, setExpandedYear] = useState<number | null>(null);
  const [showYearForm, setShowYearForm] = useState(false);
  const [showPaperForm, setShowPaperForm] = useState<number | null>(null);
  const [editingPaper, setEditingPaper] = useState<{ year: number; paper: JournalPaper } | null>(null);

  const handleSave = () => {
    storage.setJournals(journals);
    alert('Journals saved successfully!');
  };

  const addYear = (year: number) => {
    if (journals.some(j => j.year === year)) {
      alert('This year already exists!');
      return;
    }
    const newJournals = [...journals, { year, papers: [] }].sort((a, b) => b.year - a.year);
    setJournals(newJournals);
    setShowYearForm(false);
  };

  const deleteYear = (year: number) => {
    if (confirm(`Delete all papers from ${year}?`)) {
      setJournals(journals.filter(j => j.year !== year));
    }
  };

  const addPaper = (year: number, paper: Omit<JournalPaper, 'id'>) => {
    const newPaper = { ...paper, id: Date.now().toString() };
    setJournals(journals.map(j => 
      j.year === year 
        ? { ...j, papers: [...j.papers, newPaper] }
        : j
    ));
    setShowPaperForm(null);
  };

  const updatePaper = (year: number, paperId: string, updatedPaper: Omit<JournalPaper, 'id'>) => {
    setJournals(journals.map(j => 
      j.year === year
        ? { ...j, papers: j.papers.map(p => p.id === paperId ? { ...updatedPaper, id: paperId } : p) }
        : j
    ));
    setEditingPaper(null);
  };

  const deletePaper = (year: number, paperId: string) => {
    if (confirm('Delete this paper?')) {
      setJournals(journals.map(j => 
        j.year === year
          ? { ...j, papers: j.papers.filter(p => p.id !== paperId) }
          : j
      ));
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Journals & Conferences Editor</h1>
          <p className="text-gray-600">Manage your publications by year</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowYearForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Year
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            <Save className="w-4 h-4" />
            Save All
          </button>
        </div>
      </div>

      {showYearForm && (
        <YearForm
          onSave={addYear}
          onCancel={() => setShowYearForm(false)}
        />
      )}

      <div className="space-y-4">
        {journals.map((journalYear) => (
          <div key={journalYear.year} className="bg-white rounded-lg border border-gray-200">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <button
                onClick={() => setExpandedYear(expandedYear === journalYear.year ? null : journalYear.year)}
                className="flex items-center gap-3 flex-1 text-left"
              >
                <span className="text-2xl font-light text-gray-900">{journalYear.year}</span>
                <span className="text-gray-500">({journalYear.papers.length} papers)</span>
                {expandedYear === journalYear.year ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPaperForm(journalYear.year)}
                  className="flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1 rounded hover:bg-blue-100 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Paper
                </button>
                <button
                  onClick={() => deleteYear(journalYear.year)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {expandedYear === journalYear.year && (
              <div className="p-4">
                {showPaperForm === journalYear.year && (
                  <PaperForm
                    onSave={(paper) => addPaper(journalYear.year, paper)}
                    onCancel={() => setShowPaperForm(null)}
                  />
                )}

                <div className="space-y-3">
                  {journalYear.papers.map((paper) => (
                    <div key={paper.id} className="bg-gray-50 rounded-lg p-3">
                      {editingPaper?.year === journalYear.year && editingPaper?.paper.id === paper.id ? (
                        <PaperForm
                          paper={editingPaper.paper}
                          onSave={(updated) => updatePaper(journalYear.year, paper.id, updated)}
                          onCancel={() => setEditingPaper(null)}
                        />
                      ) : (
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-gray-900">{paper.title}</p>
                            <p className="text-gray-600 text-sm mt-1">PDF: {paper.pdfUrl}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingPaper({ year: journalYear.year, paper })}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deletePaper(journalYear.year, paper.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {journalYear.papers.length === 0 && showPaperForm !== journalYear.year && (
                  <p className="text-gray-500 text-center py-4">No papers added for this year</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function YearForm({ onSave, onCancel }: { onSave: (year: number) => void; onCancel: () => void }) {
  const [year, setYear] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const yearNum = parseInt(year);
    if (yearNum && yearNum > 1900 && yearNum <= 2100) {
      onSave(yearNum);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-4 mb-4">
      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <label className="block text-gray-700 mb-2">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="e.g., 2024"
            required
            min="1900"
            max="2100"
          />
        </div>
        <button
          type="submit"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Save className="w-4 h-4" />
          Add
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </form>
  );
}

function PaperForm({ 
  paper, 
  onSave, 
  onCancel 
}: { 
  paper?: JournalPaper; 
  onSave: (paper: Omit<JournalPaper, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    title: paper?.title || '',
    pdfUrl: paper?.pdfUrl || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 mb-4 border border-gray-300">
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">Paper Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2">PDF URL</label>
          <input
            type="text"
            value={formData.pdfUrl}
            onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
