import { useState } from 'react';
import { Save, Plus, Trash2, Edit2, GripVertical, Settings } from 'lucide-react';
import { storage, CustomPage, PageBlock } from '../../../utils/storage';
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

// --- Subcomponent: SortableBlockItem ---
function SortableBlockItem({
  block,
  isActive,
  onSelect,
  onRemove,
}: {
  block: PageBlock;
  isActive: boolean;
  onSelect: () => void;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-4 border-2 mb-3 bg-white ${
        isActive ? 'border-red-600 shadow-md' : 'border-black hover:border-gray-500'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          {...attributes}
          {...listeners}
          className="cursor-move text-gray-400 hover:text-black p-1"
        >
          <GripVertical className="w-5 h-5" />
        </div>
        <div>
          <span className="uppercase tracking-wide text-sm font-semibold block">
            {block.type} Block
          </span>
          <span className="text-xs text-gray-500 line-clamp-1 max-w-[200px]">
            {block.content?.title || block.content?.text || 'Empty content'}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onSelect} className="p-2 bg-black text-white hover:bg-gray-800 transition-colors">
          <Settings className="w-4 h-4" />
        </button>
        <button onClick={onRemove} className="p-2 border-2 border-black hover:border-red-600 hover:text-red-600 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// --- Main Editor Component ---
export function CustomPagesEditor() {
  const [pages, setPages] = useState<CustomPage[]>(storage.getCustomPages());
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  // New Page State
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const activePage = pages.find((p) => p.id === activePageId);
  const activeBlock = activePage?.blocks.find((b) => b.id === activeBlockId);

  const handleSaveAll = () => {
    storage.setCustomPages(pages);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCreatePage = () => {
    if (!newPageTitle || !newPageSlug) return;
    
    // Check for duplicate slug
    if (pages.some(p => p.id === newPageSlug)) {
        alert("A page with this slug already exists.");
        return;
    }

    const newPage: CustomPage = {
      id: newPageSlug.toLowerCase().replace(/\s+/g, '-'),
      title: newPageTitle,
      enabled: true,
      blocks: [],
    };
    
    setPages([...pages, newPage]);
    setNewPageTitle('');
    setNewPageSlug('');
    setActivePageId(newPage.id);
  };

  const handleDeletePage = (id: string) => {
    setPages(pages.filter((p) => p.id !== id));
    if (activePageId === id) setActivePageId(null);
  };

  const handleAddBlock = (type: PageBlock['type']) => {
    if (!activePage) return;
    const newBlock: PageBlock = {
      id: `block-${Date.now()}`,
      type,
      content: getDefaultContentForType(type),
    };
    
    updateActivePage({
      blocks: [...activePage.blocks, newBlock]
    });
    setActiveBlockId(newBlock.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || !activePage) return;

    if (active.id !== over.id) {
      const oldIndex = activePage.blocks.findIndex((b) => b.id === active.id);
      const newIndex = activePage.blocks.findIndex((b) => b.id === over.id);

      updateActivePage({
        blocks: arrayMove(activePage.blocks, oldIndex, newIndex)
      });
    }
  };

  const updateActivePage = (updates: Partial<CustomPage>) => {
    setPages((prev) =>
      prev.map((page) => (page.id === activePageId ? { ...page, ...updates } : page))
    );
  };

  const updateActiveBlock = (updates: any) => {
    if (!activePage || !activeBlockId) return;
    updateActivePage({
      blocks: activePage.blocks.map((block) =>
        block.id === activeBlockId ? { ...block, content: { ...block.content, ...updates } } : block
      ),
    });
  };

  // --- Views ---
  if (!activePageId) {
    return (
      <div className="max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="uppercase tracking-tight text-black mb-3">Custom Pages Builder</h1>
            <div className="w-20 h-1 bg-black mb-3"></div>
            <p className="text-gray-700">Create and manage your custom template pages</p>
          </div>
          <button
            onClick={handleSaveAll}
            className="flex items-center gap-2 bg-black text-white px-6 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>

        {saved && (
          <div className="mb-6 bg-black text-white px-6 py-4 border-2 border-black uppercase tracking-wide text-sm">
            Changes saved successfully!
          </div>
        )}

        <div className="bg-white border-2 border-black p-8 mb-8">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Create New Page</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Page Title</label>
              <input
                type="text"
                value={newPageTitle}
                onChange={(e) => {
                  setNewPageTitle(e.target.value);
                  setNewPageSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
                }}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                placeholder="e.g. My New Project"
              />
            </div>
            <div className="flex-1">
              <label className="block text-black uppercase tracking-wide text-xs mb-3">URL Slug</label>
              <div className="flex items-center border-2 border-black focus-within:border-red-600">
                <span className="px-3 text-gray-500 border-r-2 border-black bg-gray-50">/custom-</span>
                <input
                  type="text"
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  className="w-full px-4 py-3 focus:outline-none"
                  placeholder="my-new-project"
                />
              </div>
            </div>
            <button
              onClick={handleCreatePage}
              className="px-6 py-3 bg-black text-white border-2 border-black hover:bg-white hover:text-black transition-colors uppercase tracking-wide text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Create
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-black uppercase tracking-wide text-sm">Existing Pages</h3>
          {pages.length === 0 ? (
            <p className="text-gray-500 italic">No custom pages created yet.</p>
          ) : (
            pages.map((page) => (
              <div key={page.id} className="flex items-center justify-between bg-white border-2 border-black p-6 hover:border-red-600 transition-colors">
                <div>
                  <h4 className="font-semibold text-lg">{page.title}</h4>
                  <p className="text-gray-500 text-sm">/custom-{page.id}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wide">Enabled</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={page.enabled}
                        onChange={(e) => {
                          setPages(pages.map(p => p.id === page.id ? {...p, enabled: e.target.checked} : p));
                        }}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                    </label>
                  </div>
                  <button
                    onClick={() => setActivePageId(page.id)}
                    className="p-2 bg-black text-white hover:bg-gray-800 transition-colors"
                    title="Edit Page"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeletePage(page.id)}
                    className="p-2 border-2 border-black hover:border-red-600 hover:text-red-600 transition-colors"
                    title="Delete Page"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // --- Page Editor View ---
  return (
    <div className="max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button 
            onClick={() => setActivePageId(null)}
            className="text-sm uppercase tracking-wide text-gray-500 hover:text-black mb-2 flex items-center gap-1"
          >
            ← Back to Pages
          </button>
          <h1 className="uppercase tracking-tight text-black mb-3">Editing: {activePage?.title}</h1>
          <div className="w-20 h-1 bg-black mb-3"></div>
          <p className="text-gray-700">Add, reorder, and configure blocks</p>
        </div>
        <button
          onClick={handleSaveAll}
          className="flex items-center gap-2 bg-black text-white px-6 py-3 hover:bg-red-600 transition-colors border-2 border-black uppercase tracking-wide text-sm"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>
      
      {saved && (
          <div className="mb-6 bg-black text-white px-6 py-4 border-2 border-black uppercase tracking-wide text-sm">
            Changes saved successfully!
          </div>
        )}

      <div className="flex gap-8 items-start">
        {/* Available Blocks Sidebar */}
        <div className="w-64 flex-shrink-0 bg-white border-2 border-black p-6 sticky top-8">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Available Blocks</h3>
          <div className="space-y-3">
            {[
              { type: 'hero', label: 'Hero Section' },
              { type: 'about', label: 'About Text' },
              { type: 'text', label: 'Simple Text' },
              { type: 'image', label: 'Large Image' },
              { type: 'services', label: 'Services Grid' },
              { type: 'contact', label: 'Contact CTA' },
            ].map((bt) => (
              <button
                key={bt.type}
                onClick={() => handleAddBlock(bt.type as PageBlock['type'])}
                className="w-full text-left px-4 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-xs flex justify-between items-center"
              >
                {bt.label}
                <Plus className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-gray-50 border-2 border-dashed border-gray-300 p-8 min-h-[500px]">
          {activePage?.blocks.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <p>No blocks added yet.</p>
              <p className="text-sm">Click a block on the left to add it here.</p>
            </div>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={activePage?.blocks.map(b => b.id) || []} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {activePage?.blocks.map((block) => (
                    <SortableBlockItem
                      key={block.id}
                      block={block}
                      isActive={activeBlockId === block.id}
                      onSelect={() => setActiveBlockId(block.id)}
                      onRemove={() => {
                        updateActivePage({ blocks: activePage.blocks.filter(b => b.id !== block.id) });
                        if (activeBlockId === block.id) setActiveBlockId(null);
                      }}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>

        {/* Configurator Sidebar */}
        {activeBlock && (
          <div className="w-80 flex-shrink-0 bg-white border-2 border-black p-6 sticky top-8 max-h-[80vh] overflow-y-auto">
            <h3 className="text-black uppercase tracking-wide text-sm mb-6 pb-4 border-b-2 border-black flex justify-between items-center">
              Configure {activeBlock.type}
              <button onClick={() => setActiveBlockId(null)} className="text-gray-500 hover:text-black">&times;</button>
            </h3>
            
            <div className="space-y-6">
              {/* Type specific fields */}
              {activeBlock.type === 'hero' && (
                <>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Title</label>
                    <input
                      type="text"
                      value={activeBlock.content.title}
                      onChange={(e) => updateActiveBlock({ title: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Subtitle</label>
                    <textarea
                      value={activeBlock.content.subtitle}
                      onChange={(e) => updateActiveBlock({ subtitle: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                      rows={3}
                    />
                  </div>
                </>
              )}

              {activeBlock.type === 'text' && (
                <>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Heading</label>
                    <input
                      type="text"
                      value={activeBlock.content.heading}
                      onChange={(e) => updateActiveBlock({ heading: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Paragraph</label>
                    <textarea
                      value={activeBlock.content.text}
                      onChange={(e) => updateActiveBlock({ text: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                      rows={5}
                    />
                  </div>
                </>
              )}

              {activeBlock.type === 'image' && (
                <>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Image URL</label>
                    <input
                      type="text"
                      value={activeBlock.content.url}
                      onChange={(e) => updateActiveBlock({ url: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Caption (Optional)</label>
                    <input
                      type="text"
                      value={activeBlock.content.caption}
                      onChange={(e) => updateActiveBlock({ caption: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                </>
              )}
                
              {activeBlock.type === 'about' && (
                <>
                   <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Quote/Highlight</label>
                    <input
                      type="text"
                      value={activeBlock.content.quote}
                      onChange={(e) => updateActiveBlock({ quote: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Main Text</label>
                    <textarea
                      value={activeBlock.content.text}
                      onChange={(e) => updateActiveBlock({ text: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                      rows={4}
                    />
                  </div>
                </>
              )}

               {activeBlock.type === 'contact' && (
                <>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Title</label>
                    <input
                      type="text"
                      value={activeBlock.content.title}
                      onChange={(e) => updateActiveBlock({ title: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Message</label>
                    <textarea
                      value={activeBlock.content.message}
                      onChange={(e) => updateActiveBlock({ message: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                      rows={3}
                    />
                  </div>
                </>
              )}
              
               {activeBlock.type === 'services' && (
                <>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Section Title</label>
                    <input
                      type="text"
                      value={activeBlock.content.title}
                      onChange={(e) => updateActiveBlock({ title: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Services List</label>
                    <textarea
                      value={activeBlock.content.items}
                      onChange={(e) => updateActiveBlock({ items: e.target.value })}
                      placeholder="One service per line"
                      className="w-full px-3 py-2 border-2 border-black"
                      rows={5}
                    />
                  </div>
                </>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getDefaultContentForType(type: PageBlock['type']) {
  switch (type) {
    case 'hero':
      return { title: 'New Custom Page', subtitle: 'A brief description goes here.' };
    case 'text':
      return { heading: 'Section Heading', text: 'Write your paragraph here.' };
    case 'image':
      return { url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2940&auto=format&fit=crop', caption: '' };
    case 'about':
      return { quote: 'Innovative vision meets execution.', text: 'Provide some background or context here.' };
    case 'contact':
      return { title: 'Get in Touch', message: 'Let\'s collaborate on this custom page topic.' };
    case 'services':
      return { title: 'What I Offer', items: 'Service 1\nService 2\nService 3' };
    default:
      return {};
  }
}
