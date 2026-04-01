import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, GripVertical, Award, Star } from 'lucide-react';
import { storage, Achievement, SectionVisibility } from '../../../utils/storage';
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

function SortableItem({ achievement, onEdit, onDelete }: { achievement: Achievement; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: achievement.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-4 border-2 mb-3 bg-white hover:border-red-600 transition-colors group ${achievement.isHighlighted ? 'border-red-600 ring-2 ring-red-600/10 shadow-[4px_4px_0px_0px_rgba(220,38,38,1)]' : 'border-black'}`}
    >
      <div className="flex items-center gap-4 flex-1">
        <div {...attributes} {...listeners} className="cursor-grab hover:text-red-600 transition-colors">
          <GripVertical className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-black text-white">
               {achievement.date}
             </span>
             {achievement.isHighlighted && (
               <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-red-600">
                 <Star className="w-3 h-3 fill-red-600" /> Featured
               </span>
             )}
          </div>
          <h4 className="uppercase tracking-tight font-semibold text-sm line-clamp-1">{achievement.title}</h4>
          <p className="text-xs text-gray-500 line-clamp-1">{achievement.issuer}</p>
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

export function AchievementsEditor() {
  const [achievements, setAchievements] = useState<Achievement[]>(storage.getAchievements());
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());
  const [editingItem, setEditingItem] = useState<Achievement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSave = () => {
    storage.setAchievements(achievements);
    storage.setSectionVisibility(visibility);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleVisibility = () => {
    setVisibility({ ...visibility, achievements: !visibility.achievements });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setAchievements((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openAddModal = () => {
    setEditingItem({
      id: `achievement-${Date.now()}`,
      title: '',
      description: '',
      date: '2024',
      issuer: '',
      proofLink: '',
      isHighlighted: false,
    });
    setIsModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const exists = achievements.find((a) => a.id === editingItem.id);
    if (exists) {
      setAchievements(achievements.map((a) => (a.id === editingItem.id ? editingItem : a)));
    } else {
      setAchievements([...achievements, editingItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this achievement?')) {
      setAchievements(achievements.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="max-w-5xl">
       <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3 text-3xl font-bold">Achievements</h1>
          <div className="w-20 h-1 bg-black mb-4"></div>
          <p className="text-gray-700 uppercase tracking-widest text-xs">Recognitions, certifications and milestones</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={toggleVisibility}
            className={`flex items-center gap-2 px-6 py-3 border-2 transition-colors uppercase tracking-wide text-sm ${
              visibility.achievements ? 'bg-black text-white border-black hover:bg-gray-800' : 'bg-white text-black border-black hover:bg-gray-100'
            }`}
          >
            {visibility.achievements ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {visibility.achievements ? 'Page Visible' : 'Page Hidden'}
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
          Success: Achievements records updated.
        </div>
      )}

      <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h3 className="uppercase tracking-widest font-bold text-lg">Achievement List</h3>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 hover:bg-red-600 transition-colors uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            Add Milestone
          </button>
        </div>

        {achievements.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 uppercase tracking-widest text-sm">No achievements added yet.</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={achievements.map((a) => a.id)} strategy={verticalListSortingStrategy}>
              {achievements.map((achievement) => (
                <SortableItem
                  key={achievement.id}
                  achievement={achievement}
                  onEdit={() => {
                    setEditingItem(achievement);
                    setIsModalOpen(true);
                  }}
                  onDelete={() => deleteItem(achievement.id)}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

       {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white border-4 border-black w-full max-w-xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <div className="p-6 border-b-4 border-black flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <Award className="w-6 h-6 text-red-600" />
                 <h2 className="uppercase tracking-tighter text-2xl font-black">Award Milestone</h2>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="hover:text-red-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={saveItem} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Achievement Title</label>
                <input
                  required
                  type="text"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-tight text-sm placeholder:text-gray-300"
                  placeholder="EX: OUTSTANDING RESEARCHER AWARD"
                />
              </div>

               <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Issuer / Organization</label>
                    <input
                      required
                      type="text"
                      value={editingItem.issuer}
                      onChange={(e) => setEditingItem({ ...editingItem, issuer: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs"
                      placeholder="Organization Name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Completion Date</label>
                    <input
                      required
                      type="text"
                      value={editingItem.date}
                      onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs text-center"
                      placeholder="MARCH 2024"
                    />
                  </div>
              </div>

               <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Description</label>
                <textarea
                  required
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm"
                  rows={3}
                  placeholder="Summarize the achievement..."
                />
              </div>

              <div className="grid grid-cols-2 gap-6 items-end">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Proof Link (URL)</label>
                  <input
                    type="text"
                    value={editingItem.proofLink}
                    onChange={(e) => setEditingItem({ ...editingItem, proofLink: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-[10px]"
                    placeholder="https://test.com/cert"
                  />
                </div>
                <div className="flex items-center gap-3 py-3 px-4 border-2 border-dashed border-black">
                   <input
                      type="checkbox"
                      id="highlight"
                      checked={editingItem.isHighlighted}
                      onChange={(e) => setEditingItem({ ...editingItem, isHighlighted: e.target.checked })}
                      className="w-5 h-5 accent-red-600"
                    />
                    <label htmlFor="highlight" className="text-[10px] uppercase tracking-widest font-black leading-none">Feature on Top</label>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 border-2 border-black hover:black hover:text-black hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-black text-white hover:bg-red-600 transition-colors uppercase tracking-widest text-xs font-bold border-2 border-black"
                >
                  Verify Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
