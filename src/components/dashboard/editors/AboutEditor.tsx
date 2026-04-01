import { useState } from 'react';
import { Save } from 'lucide-react';
import { storage, AboutContent } from '../../../utils/storage';

export function AboutEditor() {
  const [content, setContent] = useState<AboutContent>(storage.getAboutContent());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    storage.setAboutContent(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateResearchInterest = (index: number, value: string) => {
    const newInterests = [...content.researchInterests];
    newInterests[index] = value;
    setContent({ ...content, researchInterests: newInterests });
  };

  const updateOfficeHour = (index: number, field: 'day' | 'time', value: string) => {
    const newHours = [...content.officeHours];
    newHours[index] = { ...newHours[index], [field]: value };
    setContent({ ...content, officeHours: newHours });
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const newEducation = [...content.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    setContent({ ...content, education: newEducation });
  };

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="uppercase tracking-tight text-black mb-3">About Me Editor</h1>
          <div className="w-20 h-1 bg-black mb-3"></div>
          <p className="text-gray-700">Edit the content of your About page</p>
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

      <div className="space-y-8">
        {/* Biography Section */}
        <div className="bg-white border-2 border-black p-6">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Biography</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">First Paragraph</label>
              <textarea
                value={content.bioParagraph1}
                onChange={(e) => setContent({ ...content, bioParagraph1: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Second Paragraph</label>
              <textarea
                value={content.bioParagraph2}
                onChange={(e) => setContent({ ...content, bioParagraph2: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Third Paragraph</label>
              <textarea
                value={content.bioParagraph3}
                onChange={(e) => setContent({ ...content, bioParagraph3: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white border-2 border-black p-6">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Contact Information</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Email</label>
              <input
                type="email"
                value={content.email}
                onChange={(e) => setContent({ ...content, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Phone</label>
              <input
                type="text"
                value={content.phone}
                onChange={(e) => setContent({ ...content, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
              />
            </div>
            <div>
              <label className="block text-black uppercase tracking-wide text-xs mb-3">Office Address</label>
              <textarea
                value={content.officeAddress}
                onChange={(e) => setContent({ ...content, officeAddress: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-black uppercase tracking-wide text-xs mb-3">LinkedIn URL</label>
                <input
                  type="text"
                  value={content.linkedinUrl}
                  onChange={(e) => setContent({ ...content, linkedinUrl: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                />
              </div>
              <div>
                <label className="block text-black uppercase tracking-wide text-xs mb-3">GitHub URL</label>
                <input
                  type="text"
                  value={content.githubUrl}
                  onChange={(e) => setContent({ ...content, githubUrl: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Research Interests */}
        <div className="bg-white border-2 border-black p-6">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Research Interests</h3>
          <div className="space-y-4">
            {content.researchInterests.map((interest, index) => (
              <div key={index}>
                <label className="block text-black uppercase tracking-wide text-xs mb-3">Interest {index + 1}</label>
                <input
                  type="text"
                  value={interest}
                  onChange={(e) => updateResearchInterest(index, e.target.value)}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Office Hours */}
        <div className="bg-white border-2 border-black p-6">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Office Hours</h3>
          <div className="space-y-4">
            {content.officeHours.map((hour, index) => (
              <div key={index} className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-black uppercase tracking-wide text-xs mb-3">Day</label>
                  <input
                    type="text"
                    value={hour.day}
                    onChange={(e) => updateOfficeHour(index, 'day', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="block text-black uppercase tracking-wide text-xs mb-3">Time</label>
                  <input
                    type="text"
                    value={hour.time}
                    onChange={(e) => updateOfficeHour(index, 'time', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-white border-2 border-black p-6">
          <h3 className="text-black uppercase tracking-wide text-sm mb-6">Education</h3>
          <div className="space-y-8">
            {content.education.map((edu, index) => (
              <div key={edu.id} className="border-b-2 border-black pb-8 last:border-0 last:pb-0">
                <h4 className="text-black uppercase tracking-wide text-xs mb-4">Education {index + 1}</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-black uppercase tracking-wide text-xs mb-3">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="block text-black uppercase tracking-wide text-xs mb-3">Field</label>
                      <input
                        type="text"
                        value={edu.field}
                        onChange={(e) => updateEducation(index, 'field', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">University</label>
                    <input
                      type="text"
                      value={edu.university}
                      onChange={(e) => updateEducation(index, 'university', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-black uppercase tracking-wide text-xs mb-3">Start Year</label>
                      <input
                        type="text"
                        value={edu.yearStart}
                        onChange={(e) => updateEducation(index, 'yearStart', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="block text-black uppercase tracking-wide text-xs mb-3">End Year</label>
                      <input
                        type="text"
                        value={edu.yearEnd}
                        onChange={(e) => updateEducation(index, 'yearEnd', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-black uppercase tracking-wide text-xs mb-3">Details</label>
                    <textarea
                      value={edu.details}
                      onChange={(e) => updateEducation(index, 'details', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-red-600"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}