import { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, GripVertical, Image as ImageIcon } from 'lucide-react';
import { storage, CaseStudy, SectionVisibility } from '../../../utils/storage';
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

function SortableItem({ study, onEdit, onDelete }: { study: CaseStudy; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: study.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-4 border-2 border-black mb-3 bg-white hover:border-red-600 transition-colors group`}
    >
      <div className="flex items-center gap-4 flex-1">
        <div {...attributes} {...listeners} className="cursor-grab hover:text-red-600 transition-colors">
          <GripVertical className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-black text-white">
               Timeline: {study.timeline}
             </span>
             <span className="text-[10px] uppercase tracking-widest text-gray-500">{study.tools.length} Tools Used</span>
          </div>
          <h4 className="uppercase tracking-tight font-semibold text-sm line-clamp-1">{study.title}</h4>
          <p className="text-xs text-gray-500 line-clamp-1 italic">{study.problemStatement}</p>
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

export function CaseStudiesEditor() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(storage.getCaseStudies());
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());
  const [editingItem, setEditingItem] = useState<CaseStudy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSave = () => {
    storage.setCaseStudies(caseStudies);
    storage.setSectionVisibility(visibility);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleVisibility = () => {
    setVisibility({ ...visibility, caseStudies: !visibility.caseStudies });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setCaseStudies((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openAddModal = () => {
    setEditingItem({
      id: `case-study-${Date.now()}`,
      title: '',
      problemStatement: '',
      process: [{ title: 'Research', content: '' }, { title: 'Execution', content: '' }],
      images: [],
      outcome: '',
      tools: [],
      timeline: '',
    });
    setIsModalOpen(true);
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const exists = caseStudies.find((c) => c.id === editingItem.id);
    if (exists) {
      setCaseStudies(caseStudies.map((c) => (c.id === editingItem.id ? editingItem : c)));
    } else {
      setCaseStudies([...caseStudies, editingItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm('Delete this case study?')) {
      setCaseStudies(caseStudies.filter((c) => c.id !== id));
    }
  };

  const addProcessStep = () => {
    if (!editingItem) return;
    setEditingItem({
      ...editingItem,
      process: [...editingItem.process, { title: 'New Step', content: '' }]
    });
  };

  return (
    <div className="max-w-5xl">
       <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3 text-3xl font-bold">Case Studies</h1>
          <div className="w-20 h-1 bg-black mb-4"></div>
          <p className="text-gray-700 uppercase tracking-widest text-xs">Present your complex project journeys</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={toggleVisibility}
            className={`flex items-center gap-2 px-6 py-3 border-2 transition-colors uppercase tracking-wide text-sm ${
              visibility.caseStudies ? 'bg-black text-white border-black hover:bg-gray-800' : 'bg-white text-black border-black hover:bg-gray-100'
            }`}
          >
            {visibility.caseStudies ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {visibility.caseStudies ? 'Page Visible' : 'Page Hidden'}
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
        <div className="mb-6 bg-black text-white px-6 py-4 border-2 border-black uppercase tracking-widest text-xs font-bold ring-2 ring-white">
          Database Updated Successfully.
        </div>
      )}

      <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h3 className="uppercase tracking-widest font-bold text-lg text-black">Project Repository</h3>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 hover:bg-red-600 transition-colors uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            Construct Study
          </button>
        </div>

        {caseStudies.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">Structural Repository Empty.</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={caseStudies.map((c) => c.id)} strategy={verticalListSortingStrategy}>
              {caseStudies.map((study) => (
                <SortableItem
                  key={study.id}
                  study={study}
                  onEdit={() => {
                    setEditingItem(study);
                    setIsModalOpen(true);
                  }}
                  onDelete={() => deleteItem(study.id)}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

       {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white border-4 border-black w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <div className="sticky top-0 bg-white border-b-4 border-black p-6 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                 <Rocket className="w-6 h-6 text-red-600" />
                 <h2 className="uppercase tracking-tighter text-2xl font-black">Build Case Study</h2>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="hover:text-red-600 transition-colors"
                title="Discard Changes"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <form onSubmit={saveItem} className="p-10 space-y-12">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Study Title</label>
                      <input
                        required
                        type="text"
                        value={editingItem.title}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-tight text-lg placeholder:text-gray-300 font-bold"
                        placeholder="ENTER PROJECT NAME"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Problem Statement</label>
                      <textarea
                        required
                        value={editingItem.problemStatement}
                        onChange={(e) => setEditingItem({ ...editingItem, problemStatement: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm"
                        rows={3}
                        placeholder="What core problem did this project address?"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Timeline</label>
                        <input
                          required
                          type="text"
                          value={editingItem.timeline}
                          onChange={(e) => setEditingItem({ ...editingItem, timeline: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs font-bold"
                          placeholder="EX: AUG - NOV 2023"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Tools (Comma separated)</label>
                        <input
                          required
                          type="text"
                          value={editingItem.tools.join(', ')}
                          onChange={(e) => setEditingItem({ ...editingItem, tools: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                          className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-widest text-[10px]"
                          placeholder="FIGMA, REACT, PYTHON"
                        />
                      </div>
                    </div>
                    <div>
                       <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Gallery Image URLs (Space separated)</label>
                       <textarea
                          value={editingItem.images.join(' ')}
                          onChange={(e) => setEditingItem({ ...editingItem, images: e.target.value.split(' ').filter(Boolean) })}
                          className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-[10px] font-mono"
                          rows={2}
                          placeholder="https://img1.jpg https://img2.jpg"
                        />
                    </div>
                  </div>
               </div>

               <div>
                 <div className="flex items-center justify-between mb-6 pb-2 border-b-2 border-black">
                    <h3 className="uppercase tracking-[0.2em] font-bold text-xs text-red-600 flex items-center gap-2">
                       Execution Process Overview
                    </h3>
                    <button 
                      type="button" 
                      onClick={addProcessStep}
                      className="px-3 py-1 border-2 border-black hover:bg-black hover:text-white transition-colors text-[10px] font-bold"
                    >
                      ADD PHASE +
                    </button>
                 </div>
                 <div className="space-y-6">
                    {editingItem.process.map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-start">
                         <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-bold text-xs bg-black text-white shrink-0">
                               {idx + 1}
                            </div>
                            <div className="w-0.5 h-full bg-black min-h-[40px] mt-2 last:hidden"></div>
                         </div>
                         <div className="flex-1 space-y-4">
                            <input
                              type="text"
                              value={step.title}
                              onChange={(e) => {
                                const newProcess = [...editingItem.process];
                                newProcess[idx].title = e.target.value;
                                setEditingItem({ ...editingItem, process: newProcess });
                              }}
                              className="w-full px-4 py-2 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-widest font-black text-sm"
                            />
                            <textarea
                              value={step.content}
                              onChange={(e) => {
                                const newProcess = [...editingItem.process];
                                newProcess[idx].content = e.target.value;
                                setEditingItem({ ...editingItem, process: newProcess });
                              }}
                              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm italic"
                              rows={3}
                              placeholder="Describe the details of this project phase..."
                            />
                            <button 
                              type="button" 
                              onClick={() => {
                                setEditingItem({
                                  ...editingItem,
                                  process: editingItem.process.filter((_, i) => i !== idx)
                                });
                              }}
                              className="text-[10px] font-bold uppercase text-red-600 hover:underline"
                            >
                              Remove Step
                            </button>
                         </div>
                      </div>
                    ))}
                 </div>
               </div>

               <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 border-b border-black pb-2">Final Outcome & Metrics</label>
                <textarea
                  required
                  value={editingItem.outcome}
                  onChange={(e) => setEditingItem({ ...editingItem, outcome: e.target.value })}
                  className="w-full px-6 py-6 border-2 border-black focus:outline-none focus:border-red-600 text-lg leading-relaxed italic bg-gray-50/50"
                  rows={4}
                  placeholder="What was the final result? (Impact, user metrics, launch details...)"
                />
              </div>

              <div className="flex justify-end gap-4 pt-10 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 border-2 border-black hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  ABANDON BUILD
                </button>
                <button
                  type="submit"
                  className="px-8 py-4 bg-black text-white hover:bg-red-600 transition-colors uppercase tracking-widest text-xs font-bold border-2 border-black shadow-[6px_6px_0px_0px_rgba(220,38,38,1)]"
                >
                  DEPLOY CASE STUDY
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import { Rocket } from 'lucide-react';
