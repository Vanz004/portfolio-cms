import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Mail, Linkedin, Twitter, Github, Phone, Globe } from 'lucide-react';
import { storage, CTAButton } from '../../../utils/storage';

export function CTAEditor() {
  const [buttons, setButtons] = useState<CTAButton[]>(storage.getCTAButtons());
  const [editingButton, setEditingButton] = useState<CTAButton | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = () => {
    storage.setCTAButtons(buttons);
    alert('CTA buttons saved successfully!');
  };

  const addButton = (button: Omit<CTAButton, 'id'>) => {
    const newButton = { ...button, id: Date.now().toString() };
    setButtons([...buttons, newButton]);
    setShowForm(false);
  };

  const updateButton = (id: string, updatedButton: Omit<CTAButton, 'id'>) => {
    setButtons(buttons.map(b => b.id === id ? { ...updatedButton, id } : b));
    setEditingButton(null);
  };

  const deleteButton = (id: string) => {
    if (confirm('Are you sure you want to delete this CTA button?')) {
      setButtons(buttons.filter(b => b.id !== id));
    }
  };

  const toggleEnabled = (id: string) => {
    setButtons(buttons.map(b => b.id === id ? { ...b, enabled: !b.enabled } : b));
  };

  const iconMap = {
    Mail,
    Linkedin,
    Twitter,
    Github,
    Phone,
    Globe,
  };

  return (
    <div className="max-w-6xl space-y-12">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="uppercase tracking-tight text-black mb-3">CTA Buttons & Links</h2>
            <div className="w-20 h-1 bg-black mb-2"></div>
            <p className="text-gray-700">Manage call-to-action buttons and social links displayed on your website</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Button
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-white text-black px-5 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>

        {showForm && (
          <CTAForm
            onSave={addButton}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="grid gap-4">
          {buttons.map((button) => {
            const Icon = iconMap[button.icon];
            return (
              <div key={button.id} className="bg-white border-2 border-black p-6">
                {editingButton?.id === button.id ? (
                  <CTAForm
                    button={editingButton}
                    onSave={(updated) => updateButton(button.id, updated)}
                    onCancel={() => setEditingButton(null)}
                  />
                ) : (
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-12 h-12 flex items-center justify-center border-2 border-black ${button.enabled ? 'bg-white' : 'bg-gray-200'}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-black uppercase tracking-wide">{button.label}</h3>
                          <span className={`px-3 py-1 text-xs uppercase tracking-wide border ${button.type === 'primary' ? 'border-red-600 text-red-600' : 'border-black text-black'}`}>
                            {button.type}
                          </span>
                          <span className={`px-3 py-1 text-xs uppercase tracking-wide ${button.enabled ? 'bg-green-600 text-white' : 'bg-gray-400 text-white'}`}>
                            {button.enabled ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-1">URL: {button.url}</p>
                        <p className="text-gray-600 text-sm">Icon: {button.icon}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleEnabled(button.id)}
                        className={`px-4 py-2 border-2 transition-colors uppercase tracking-wide text-xs ${
                          button.enabled 
                            ? 'border-gray-400 text-gray-600 hover:bg-gray-400 hover:text-white' 
                            : 'border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
                        }`}
                      >
                        {button.enabled ? 'Disable' : 'Enable'}
                      </button>
                      <button
                        onClick={() => setEditingButton(button)}
                        className="p-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteButton(button.id)}
                        className="p-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// CTA Form Component
function CTAForm({ 
  button, 
  onSave, 
  onCancel 
}: { 
  button?: CTAButton; 
  onSave: (button: Omit<CTAButton, 'id'>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    label: button?.label || '',
    url: button?.url || '',
    type: button?.type || 'social' as 'primary' | 'social',
    icon: button?.icon || 'Mail' as CTAButton['icon'],
    enabled: button?.enabled ?? true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-black p-6 mb-4">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-black uppercase tracking-wide text-xs mb-3">Button Label</label>
            <input
              type="text"
              value={formData.label}
              onChange={(e) => setFormData({ ...formData, label: e.target.value })}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
              placeholder="e.g., Get in Touch, Email Me"
              required
            />
          </div>
          <div>
            <label className="block text-black uppercase tracking-wide text-xs mb-3">URL</label>
            <input
              type="text"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
              placeholder="mailto:, https://, tel:"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-black uppercase tracking-wide text-xs mb-3">Button Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as 'primary' | 'social' })}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            >
              <option value="primary">Primary (Large Button)</option>
              <option value="social">Social (Icon Button)</option>
            </select>
          </div>
          <div>
            <label className="block text-black uppercase tracking-wide text-xs mb-3">Icon</label>
            <select
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value as CTAButton['icon'] })}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
            >
              <option value="Mail">Mail</option>
              <option value="Linkedin">LinkedIn</option>
              <option value="Twitter">Twitter</option>
              <option value="Github">GitHub</option>
              <option value="Phone">Phone</option>
              <option value="Globe">Website/Globe</option>
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.enabled}
              onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
              className="w-5 h-5 border-2 border-black"
            />
            <span className="text-black uppercase tracking-wide text-xs">Enable this button</span>
          </label>
        </div>

        <div className="flex gap-3 pt-4">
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
