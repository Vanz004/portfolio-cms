import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { storage, Project } from '../../../utils/storage';

export function ProjectsEditor() {
  const [projects, setProjects] = useState<Project[]>(storage.getProjects());
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = () => {
    storage.setProjects(projects);
    alert('Projects saved successfully!');
  };

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = { ...project, id: Date.now().toString() };
    setProjects([...projects, newProject]);
    setShowForm(false);
  };

  const updateProject = (id: string, updatedProject: Omit<Project, 'id'>) => {
    setProjects(projects.map(p => p.id === id ? { ...updatedProject, id } : p));
    setEditingProject(null);
  };

  const deleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-2">Open Projects Editor</h1>
          <p className="text-gray-600">Manage your open projects and opportunities</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Add Project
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
        <ProjectForm
          onSave={addProject}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="grid gap-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg border border-gray-200 p-6">
            {editingProject?.id === project.id ? (
              <ProjectForm
                project={editingProject}
                onSave={(updated) => updateProject(project.id, updated)}
                onCancel={() => setEditingProject(null)}
              />
            ) : (
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="text-gray-600 text-sm whitespace-pre-line">
                        {project.dateRange}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-2">{project.projectName}</h3>
                        <p className="text-gray-600 mb-3">{project.description}</p>
                        <div>
                          <span className="text-gray-700 font-medium text-sm">Tech Stack: </span>
                          <span className="text-gray-600 text-sm">{project.techStack}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingProject(project)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {projects.length === 0 && !showForm && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500">No projects added yet. Click "Add Project" to get started.</p>
        </div>
      )}
    </div>
  );
}

function ProjectForm({ 
  project, 
  onSave, 
  onCancel 
}: { 
  project?: Project; 
  onSave: (project: Omit<Project, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    dateRange: project?.dateRange || '',
    projectName: project?.projectName || '',
    description: project?.description || '',
    techStack: project?.techStack || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-4">
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">Project Name</label>
          <input
            type="text"
            value={formData.projectName}
            onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="e.g., Machine Learning Research Project"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Date Range</label>
          <textarea
            value={formData.dateRange}
            onChange={(e) => setFormData({ ...formData, dateRange: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            rows={2}
            placeholder="e.g., January - June&#10;2024"
            required
          />
          <p className="text-gray-500 text-sm mt-1">Use line breaks for multi-line date ranges</p>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            rows={4}
            placeholder="Describe the project, its goals, and expected outcomes..."
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Tech Stack</label>
          <input
            type="text"
            value={formData.techStack}
            onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            placeholder="e.g., Python, TensorFlow, React, Node.js"
            required
          />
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
