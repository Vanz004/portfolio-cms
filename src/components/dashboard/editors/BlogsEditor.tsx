import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, GripVertical } from 'lucide-react';
import { storage, BlogPost, SectionVisibility } from '../../../utils/storage';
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

function SortableItem({ post, onEdit, onDelete }: { post: BlogPost; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: post.id });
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
             <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 border ${post.published ? 'border-black bg-black text-white' : 'border-gray-400 text-gray-400'}`}>
               {post.published ? 'Published' : 'Draft'}
             </span>
             <span className="text-[10px] uppercase tracking-widest text-gray-500">{post.date}</span>
          </div>
          <h4 className="uppercase tracking-tight font-semibold text-sm line-clamp-1">{post.title}</h4>
          <p className="text-xs text-gray-600 line-clamp-1 italic">{post.subtitle}</p>
        </div>
      </div>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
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

export function BlogsEditor() {
  const [blogs, setBlogs] = useState<BlogPost[]>(storage.getBlogs());
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSave = () => {
    storage.setBlogs(blogs);
    storage.setSectionVisibility(visibility);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleVisibility = () => {
    setVisibility({ ...visibility, blogs: !visibility.blogs });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setBlogs((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const openAddModal = () => {
    setEditingPost({
      id: `post-${Date.now()}`,
      title: '',
      subtitle: '',
      coverImage: '',
      content: '',
      tags: [],
      readTime: '5 min read',
      published: true,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    });
    setIsModalOpen(true);
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    const exists = blogs.find((b) => b.id === editingPost.id);
    if (exists) {
      setBlogs(blogs.map((b) => (b.id === editingPost.id ? editingPost : b)));
    } else {
      setBlogs([editingPost, ...blogs]);
    }
    setIsModalOpen(false);
    setEditingPost(null);
  };

  const deletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      setBlogs(blogs.filter((b) => b.id !== id));
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3 text-3xl font-bold">Blogs Management</h1>
          <div className="w-20 h-1bg-black mb-4"></div>
          <p className="text-gray-700 uppercase tracking-widest text-xs">Configure your articles and thoughts</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={toggleVisibility}
            className={`flex items-center gap-2 px-6 py-3 border-2 transition-colors uppercase tracking-wide text-sm ${
              visibility.blogs ? 'bg-black text-white border-black hover:bg-gray-800' : 'bg-white text-black border-black hover:bg-gray-100'
            }`}
          >
            {visibility.blogs ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {visibility.blogs ? 'Page Visible' : 'Page Hidden'}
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
        <div className="mb-6 bg-black text-white px-6 py-4 border-2 border-black uppercase tracking-widest text-xs animate-in fade-in slide-in-from-top-4">
          Success: Blog visibility and posts updated in local storage.
        </div>
      )}

      <div className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
          <h3 className="uppercase tracking-widest font-bold text-lg">Article List</h3>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 hover:bg-red-600 transition-colors uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            Write New Post
          </button>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-300">
            <p className="text-gray-500 uppercase tracking-widest text-sm">No articles found. Start writing to populate your blog.</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={blogs.map((b) => b.id)} strategy={verticalListSortingStrategy}>
              {blogs.map((post) => (
                <SortableItem
                  key={post.id}
                  post={post}
                  onEdit={() => {
                    setEditingPost(post);
                    setIsModalOpen(true);
                  }}
                  onDelete={() => deletePost(post.id)}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingPost && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white border-4 border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <div className="sticky top-0 bg-white border-b-4 border-black p-6 flex justify-between items-center z-10">
              <h2 className="uppercase tracking-tighter text-2xl font-black">Compose Article</h2>
              <button onClick={() => setIsModalOpen(false)} className="hover:text-red-600 transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>

            <form onSubmit={savePost} className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Article Title</label>
                    <input
                      required
                      type="text"
                      value={editingPost.title}
                      onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 uppercase tracking-tight text-sm"
                      placeholder="ENTER IMPACTFUL TITLE"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Subtitle / Summary</label>
                    <textarea
                      value={editingPost.subtitle}
                      onChange={(e) => setEditingPost({ ...editingPost, subtitle: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-sm"
                      rows={2}
                      placeholder="Brief overview of the article..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Read Time</label>
                      <input
                        type="text"
                        value={editingPost.readTime}
                        onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-black focus:outline-none focus:border-red-600 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Date</label>
                      <input
                        type="text"
                        value={editingPost.date}
                        className="w-full px-4 py-2 border-2 border-black bg-gray-50 text-xs cursor-not-allowed"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Cover Image URL</label>
                    <input
                      type="text"
                      value={editingPost.coverImage}
                      onChange={(e) => setEditingPost({ ...editingPost, coverImage: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Tags (Space separated)</label>
                    <input
                      type="text"
                      value={editingPost.tags.join(' ')}
                      onChange={(e) => setEditingPost({ ...editingPost, tags: e.target.value.split(' ') })}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600 text-xs uppercase"
                      placeholder="DESIGN RESEARCH ACADEMIA"
                    />
                  </div>
                  <div className="flex items-center gap-3 py-2">
                    <input
                      type="checkbox"
                      id="published"
                      checked={editingPost.published}
                      onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked })}
                      className="w-5 h-5 accent-black border-2 border-black"
                    />
                    <label htmlFor="published" className="text-[10px] uppercase tracking-widest font-bold">Instantly Publish to Frontend</label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2 text-red-600 border-b border-red-600 pb-2">Main Content Body (supports markdown patterns)</label>
                <textarea
                  required
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  className="w-full px-6 py-6 border-2 border-black focus:outline-none focus:border-red-600 min-h-[300px] text-lg leading-relaxed font-serif bg-gray-50/50"
                  placeholder="START WRITING YOUR THOUGHTS HERE..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-8 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 border-2 border-black hover:bg-gray-100 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className="px-8 py-4 bg-black text-white hover:bg-red-600 transition-colors uppercase tracking-widest text-xs font-bold border-2 border-black"
                >
                  Validate & Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
