import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, GripVertical, Link as LinkIcon, Download } from 'lucide-react';
import { storage, ResourceMaterial, SectionVisibility } from '../../../utils/storage';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableItem({ resource, onEdit, onDelete }: { resource: ResourceMaterial; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: resource.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between p-4 border-2 border-black mb-3 bg-white hover:border-red-600 transition-colors group"
    >
      <div className="flex items-center gap-4 flex-1">
        <div {...attributes} {...listeners} className="cursor-grab hover:text-red-600 transition-colors">
          <GripVertical className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-black text-white">
               {resource.type}
             </span>
          </div>
          <h4 className="uppercase tracking-tight font-semibold text-sm line-clamp-1">{resource.title}</h4>
          <p className="text-xs text-gray-500 line-clamp-1 italic">{resource.linkOrFile}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onEdit} className="p-2 bg-black text-white hover:bg-red-600 transition-colors">
          <Edit2 className="w-4 h-4" />
        </button>
        <button onClick={onDelete} className="p-2 border-2 border-black hover:border-red-600 hover:text-red-600 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ResourcesEditor() {
  const [resources, setResources] = useState<ResourceMaterial[]>(storage.getResources());
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());
  const [editingItem, setEditingItem] = useState<ResourceMaterial | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSave = () => {
    storage.setResources(resources);
    storage.setSectionVisibility(visibility);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleVisibility = () => {
    setVisibility({ ...visibility, resources: !visibility.resources });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setResources((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openAddModal = () => {
    setEditingItem({
      id: `resource-${Date.now()}`,
      title: '',
      type: 'PDF',
      description: '',
      linkOrFile: '',
      thumbnail: '',
    });
    setIsModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const exists = resources.find((r) => r.id === editingItem.id);
    if (exists) {
      setResources(resources.map((r) => (r.id === editingItem.id ? editingItem : r)));
    } else {
      setResources([...resources, editingItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this resource?')) {
      setResources(resources.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3 text-3xl font-bold">Resource Materials</h1>
          <div className="w-20 h-1 bg-black mb-4"></div>
          <p className="text-gray-700 uppercase tracking-widest text-xs">Share your libraries, tools and datasets</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={toggleVisibility}
            className={`flex items-center gap-2 px-6 py-3 border-2 transition-colors uppercase tracking-wide text-sm ${
              visibility.resources ? 'bg-black text-white border-black hover:bg-gray-800' : 'bg-white text-black border-black hover:bg-gray-100'
            }`}
          >
            {visibility.resources ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {visibility.resources ? 'Page Visible' : 'Page Hidden'}
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 hover:bg-red-700 transition-colors border-2 border-red-600 uppercase tracking-wide text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {saved && (
        <div className="mb-6 bg-black text-white px-6 py-4 border-2 border-black uppercase tracking-widest text-xs">
          Success: Resources database updated.
        </div>
      )}

      <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h3 className="uppercase tracking-widest font-bold text-lg">Resource List</h3>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 hover:bg-red-600 transition-colors uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            Add Resource
          </button>
        </div>

        {resources.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 uppercase tracking-widest text-sm">No resources added yet.</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={resources.map((r) => r.id)} strategy={verticalListSortingStrategy}>
              {resources.map((resource) => (
                <SortableItem
                  key={resource.id}
                  resource={resource}
                  onEdit={() => {
                    setEditingItem(resource);
                    setIsModalOpen(true);
                  }}
                  onDelete={() => deleteItem(resource.id)}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

      {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white border-4 border-black w-full max-w-2xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <div className="p-6 border-b-4 border-black flex justify-between items-center">
              <h2 className="uppercase tracking-tighter text-2xl font-black">Resource Details</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-red-600 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={saveItem} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Resource Title</label>
                <input
                  required
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-tight text-sm placeholder:text-gray-300"
                  placeholder="EX: LATEST DATASET ON HCI"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Content Type</label>
                    <select
                      value={editingItem.type}
                      onChange={(e) => setEditingItem({ ...editingItem, type: e.target.value as any })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-widest text-xs appearance-none bg-white cursor-pointer"
                    >
                      <option value="PDF">PDF Document</option>
                      <option value="Article">External Article</option>
                      <option value="Tool">Software Tool</option>
                      <option value="Dataset">Research Dataset</option>
                      <option value="Video">Video Resource</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">External Link / URL</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        {editingItem.type === 'Article' ? <LinkIcon className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                      </div>
                      <input
                        required
                        type="text"
                        value={editingItem.linkOrFile}
                        onChange={(e) => setEditingItem({ ...editingItem, linkOrFile: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Short Description</label>
                <textarea
                  required
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm"
                  rows={3}
                  placeholder="Describe what this resource provides..."
                />
              </div>

               <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Thumbnail Image URL (Optional)</label>
                <input
                  type="text"
                  value={editingItem.thumbnail}
                  onChange={(e) => setEditingItem({ ...editingItem, thumbnail: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs"
                  placeholder="https://..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 border-2 border-black hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-black text-white hover:bg-red-600 transition-colors uppercase tracking-widest text-xs font-bold border-2 border-black"
                >
                  Add to Repository
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
