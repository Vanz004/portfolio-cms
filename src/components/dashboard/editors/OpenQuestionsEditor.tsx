import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, GripVertical, HelpCircle, Inbox, Send, CheckCircle2 } from 'lucide-react';
import { storage, OpenQuestion, SectionVisibility } from '../../../utils/storage';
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

function SortableItem({ question, onEdit, onDelete }: { question: OpenQuestion; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: question.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getStatusIcon = () => {
     switch (question.status) {
        case 'Exploring': return <Inbox className="w-3 h-3 text-blue-500" />;
        case 'In Progress': return <Send className="w-3 h-3 text-orange-500" />;
        case 'Answered': return <CheckCircle2 className="w-3 h-3 text-green-500" />;
     }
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
             <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 border border-black">
               {getStatusIcon()} {question.status}
             </span>
             <span className="text-[10px] uppercase tracking-widest text-gray-500">{question.tags.join(' · ')}</span>
          </div>
          <h4 className="uppercase tracking-tight font-black text-sm line-clamp-1">{question.question}</h4>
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

export function OpenQuestionsEditor() {
  const [questions, setQuestions] = useState<OpenQuestion[]>(storage.getOpenQuestions());
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());
  const [editingItem, setEditingItem] = useState<OpenQuestion | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSave = () => {
    storage.setOpenQuestions(questions);
    storage.setSectionVisibility(visibility);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleVisibility = () => {
    setVisibility({ ...visibility, openQuestions: !visibility.openQuestions });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setQuestions((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openAddModal = () => {
    setEditingItem({
      id: `question-${Date.now()}`,
      question: '',
      description: '',
      tags: [],
      status: 'Exploring',
    });
    setIsModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const exists = questions.find((q) => q.id === editingItem.id);
    if (exists) {
      setQuestions(questions.map((q) => (q.id === editingItem.id ? editingItem : q)));
    } else {
      setQuestions([...questions, editingItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this question?')) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  return (
    <div className="max-w-5xl">
       <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3 text-3xl font-bold">Open Questions</h1>
          <div className="w-20 h-1 bg-black mb-4"></div>
          <p className="text-gray-700 uppercase tracking-widest text-xs">A vault of curiosities and research inquiries</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={toggleVisibility}
            className={`flex items-center gap-2 px-6 py-3 border-2 transition-colors uppercase tracking-wide text-sm ${
              visibility.openQuestions ? 'bg-black text-white border-black hover:bg-gray-800' : 'bg-white text-black border-black hover:bg-gray-100'
            }`}
          >
            {visibility.openQuestions ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {visibility.openQuestions ? 'Page Visible' : 'Page Hidden'}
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
        <div className="mb-6 bg-black text-white px-4 py-3 border-2 border-black uppercase tracking-widest text-[10px]">
          Vault Synchronized.
        </div>
      )}

      <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h3 className="uppercase tracking-widest font-bold text-lg">Question Board</h3>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 hover:bg-red-600 transition-colors uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            Pose Question
          </button>
        </div>

        {questions.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 uppercase tracking-widest text-sm">No inquiries in the vault.</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={questions.map((q) => q.id)} strategy={verticalListSortingStrategy}>
              {questions.map((question) => (
                <SortableItem
                  key={question.id}
                  question={question}
                  onEdit={() => {
                    setEditingItem(question);
                    setIsModalOpen(true);
                  }}
                  onDelete={() => deleteItem(question.id)}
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
                 <HelpCircle className="w-6 h-6" />
                 <h2 className="uppercase tracking-tighter text-2xl font-black">Inquiry Details</h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="hover:text-red-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={saveItem} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">The Question</label>
                <input
                  required
                  type="text"
                  value={editingItem.question}
                  onChange={(e) => setEditingItem({ ...editingItem, question: e.target.value })}
                  className="w-full px-4 py-4 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-tight text-lg font-black placeholder:text-gray-200 bg-gray-50/30"
                  placeholder="EX: CAN DESIGN BE BIAS-FREE?"
                />
              </div>

               <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Current Status</label>
                    <select
                      value={editingItem.status}
                      onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-widest text-xs appearance-none bg-white font-bold"
                    >
                      <option value="Exploring">Exploring</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Answered">Answered</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Subject Domains</label>
                    <input
                      type="text"
                      value={editingItem.tags.join(', ')}
                      onChange={(e) => setEditingItem({ ...editingItem, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-widest text-[10px] font-bold"
                      placeholder="PHILOSOPHY, AI, ETHICS"
                    />
                  </div>
              </div>

               <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-gray-500 italic pb-2 inline-block">Provide more context for this inquiry</label>
                <textarea
                  required
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm"
                  rows={4}
                  placeholder="Elaborate on why this question matters..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 border-2 border-black hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-black text-white hover:bg-black/80 transition-colors uppercase tracking-widest text-xs font-bold border-2 border-black"
                >
                  Commit to Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
