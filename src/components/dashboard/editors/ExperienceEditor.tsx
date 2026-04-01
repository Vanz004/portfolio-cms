import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { storage, Experience } from '../../../utils/storage';

export function ExperienceEditor() {
  const [experiences, setExperiences] = useState<Experience[]>(storage.getExperiences());
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = () => {
    storage.setExperiences(experiences);
    alert('Experiences saved successfully!');
  };

  const addExperience = (experience: Omit<Experience, 'id'>) => {
    const newExperience = { ...experience, id: Date.now().toString() };
    // Add to the beginning of the array (top)
    setExperiences([newExperience, ...experiences]);
    setShowForm(false);
  };

  const updateExperience = (id: string, updatedExperience: Omit<Experience, 'id'>) => {
    setExperiences(experiences.map(e => e.id === id ? { ...updatedExperience, id } : e));
    setEditingExperience(null);
  };

  const deleteExperience = (id: string) => {
    if (confirm('Are you sure you want to delete this experience?')) {
      setExperiences(experiences.filter(e => e.id !== id));
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Work Experience Editor</h1>
          <p className="text-gray-600">Manage your work experience timeline</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Experience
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

      {showForm && (
        <ExperienceForm
          onSave={addExperience}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="space-y-4">
        {experiences.map((experience) => (
          <div key={experience.id} className="bg-white rounded-lg border border-gray-200 p-6">
            {editingExperience?.id === experience.id ? (
              <ExperienceForm
                experience={editingExperience}
                onSave={(updated) => updateExperience(experience.id, updated)}
                onCancel={() => setEditingExperience(null)}
              />
            ) : (
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      {experience.image && (
                        <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                          <img src={experience.image} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-2">{experience.position}</h3>
                        <p className="text-gray-700 mb-1">{experience.institute}</p>
                        <p className="text-gray-600 text-sm mb-2">{experience.years}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingExperience(experience)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteExperience(experience.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div>
                    <span className="text-gray-700 font-medium">Courses Taught: </span>
                    <span className="text-gray-600">{experience.courses}</span>
                  </div>
                  <div>
                    <span className="text-gray-700 font-medium">Work Done:</span>
                    <p className="text-gray-600 mt-1">{experience.workDone}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {experiences.length === 0 && !showForm && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No experiences added yet. Click "Add Experience" to get started.</p>
        </div>
      )}
    </div>
  );
}

function ExperienceForm({ 
  experience, 
  onSave, 
  onCancel 
}: { 
  experience?: Experience; 
  onSave: (experience: Omit<Experience, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    years: experience?.years || '',
    institute: experience?.institute || '',
    position: experience?.position || '',
    courses: experience?.courses || '',
    workDone: experience?.workDone || '',
    image: experience?.image || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-4">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">Year Range</label>
            <input
              type="text"
              value={formData.years}
              onChange={(e) => setFormData({ ...formData, years: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="e.g., 2020 - Present"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2">Position</label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="e.g., Associate Professor"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Institution Name</label>
          <input
            type="text"
            value={formData.institute}
            onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="e.g., University of Technology"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Courses Taught</label>
          <input
            type="text"
            value={formData.courses}
            onChange={(e) => setFormData({ ...formData, courses: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="e.g., Data Structures, Algorithms, Machine Learning"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Work Description</label>
          <textarea
            value={formData.workDone}
            onChange={(e) => setFormData({ ...formData, workDone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            rows={4}
            placeholder="Describe your work, responsibilities, and achievements..."
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Photo URL (Optional)</label>
          <input
            type="text"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="Enter image URL"
          />
          {formData.image && (
            <div className="mt-2">
              <img src={formData.image} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-4">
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
