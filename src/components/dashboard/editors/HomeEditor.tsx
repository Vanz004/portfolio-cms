import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { storage, HomeContent } from '../../../utils/storage';

export function HomeEditor() {
  const [content, setContent] = useState<HomeContent>(storage.getHomeContent());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    storage.setHomeContent(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3">Home Page Editor</h1>
          <div className="w-20 h-1 bg-black mb-3"></div>
          <p className="text-gray-700">Edit the content displayed on your home page</p>
        </div>
        <button
          onClick={handleSave}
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

      <div className="space-y-8 bg-white border-2 border-black p-8">
        {/* Hero Section */}
        <div className="border-b-2 border-black pb-8">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Hero Section</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Name & Position</label>
              <input
                type="text"
                value={content.heroName}
                onChange={(e) => setContent({ ...content, heroName: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                placeholder="e.g., John Doe, Professor of Computer Science"
              />
            </div>

            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Introduction Text</label>
              <textarea
                value={content.heroIntro}
                onChange={(e) => setContent({ ...content, heroIntro: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
                placeholder="Brief introduction about yourself..."
              />
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="border-b-2 border-black pb-8">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">About Section</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Quote</label>
              <input
                type="text"
                value={content.aboutQuote}
                onChange={(e) => setContent({ ...content, aboutQuote: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                placeholder="Your favorite quote or motto"
              />
            </div>

            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">First Paragraph</label>
              <textarea
                value={content.aboutParagraph1}
                onChange={(e) => setContent({ ...content, aboutParagraph1: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Second Paragraph</label>
              <textarea
                value={content.aboutParagraph2}
                onChange={(e) => setContent({ ...content, aboutParagraph2: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Contact Section</h3>
          
          <div>
            <label className="block text-black uppercase tracking-wide text-xs mb-3">Contact Message</label>
            <textarea
              value={content.contactMessage}
              onChange={(e) => setContent({ ...content, contactMessage: e.target.value })}
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
              rows={2}
              placeholder="Call to action message..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}