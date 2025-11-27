import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateBio, generatePhotoDescription } from '../services/gemini';
import { Photo } from '../types';
import { Settings, Image, FileText, LogOut, Wand2, Trash2, Plus, RefreshCw, Edit2, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Admin: React.FC = () => {
  const { config, content, photos, updateConfig, updateContent, addPhoto, deletePhoto, updatePhoto, logout, resetToDefaults } = useApp();
  const [activeTab, setActiveTab] = useState<'general' | 'portfolio' | 'pages'>('portfolio');
  const [isGenerating, setIsGenerating] = useState(false);
  const navigate = useNavigate();

  // State for photo form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [photoForm, setPhotoForm] = useState<Partial<Photo>>({ 
    category: 'Blue Style',
    title: '',
    url: '',
    description: ''
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleGenerateBio = async () => {
    setIsGenerating(true);
    const keywords = prompt("Enter keywords for your bio (e.g., street photography, emotional, 10 years experience):", "minimalist, nature lover, capturing silence");
    if (keywords) {
        const bio = await generateBio(keywords);
        updateContent('about', { content: bio });
    }
    setIsGenerating(false);
  };

  // Convert File to Base64
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Basic size check (warn if > 500KB)
      if (file.size > 500000) {
        if (!confirm("This file is large (>500KB) and might fill up your browser storage. Continue?")) {
           return;
        }
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoForm(prev => ({ ...prev, url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (photoForm.url && photoForm.title && photoForm.category) {
        
        let finalDescription = photoForm.description;
        // Optional AI generation if description is empty
        if (!finalDescription && process.env.API_KEY) {
             const gen = confirm("Description is empty. Use AI to generate one based on title?");
             if (gen) {
                 setIsGenerating(true);
                 finalDescription = await generatePhotoDescription(photoForm.title, photoForm.category);
                 setIsGenerating(false);
             }
        }

        if (editingId) {
            // Update existing
            updatePhoto(editingId, {
                ...photoForm,
                description: finalDescription
            });
            alert("Photo updated successfully!");
        } else {
            // Create new
            addPhoto({
                id: Date.now().toString(),
                date: new Date().toISOString(),
                url: photoForm.url,
                title: photoForm.title,
                category: photoForm.category,
                description: finalDescription
            } as Photo);
            alert("Photo added successfully!");
        }

        // Reset
        setEditingId(null);
        setPhotoForm({ category: 'Blue Style', title: '', url: '', description: '' });
    }
  };

  const startEdit = (photo: Photo) => {
    setEditingId(photo.id);
    setPhotoForm({
        category: photo.category,
        title: photo.title,
        url: photo.url,
        description: photo.description
    });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setPhotoForm({ category: 'Blue Style', title: '', url: '', description: '' });
  };

  const Tabs = () => (
    <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg mb-8">
      {[
        { id: 'portfolio', icon: Image, label: 'Portfolio Gallery' },
        { id: 'general', icon: Settings, label: 'General & SEO' },
        { id: 'pages', icon: FileText, label: 'Page Content' },
      ].map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id as any)}
          className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-md transition-all ${
            activeTab === tab.id
              ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          <tab.icon size={18} className="mr-2" />
          {tab.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-500 dark:text-gray-400">Manage your "Blue Style" portfolio</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
             <button onClick={resetToDefaults} className="flex items-center px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors">
              <RefreshCw size={16} className="mr-2" /> Reset Data
            </button>
            <button onClick={handleLogout} className="flex items-center px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
              <LogOut size={16} className="mr-2" /> Logout
            </button>
          </div>
        </div>

        <Tabs />

        {/* Portfolio Management */}
        {activeTab === 'portfolio' && (
          <div className="space-y-8">
            {/* Add/Edit Photo Form */}
            <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border transition-colors ${editingId ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 dark:border-gray-800'}`}>
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                   {editingId ? <><Edit2 size={20} className="mr-2 text-blue-500" /> Edit Photo</> : <><Plus size={20} className="mr-2" /> Add New Photo</>}
                 </h2>
                 {editingId && (
                   <button onClick={cancelEdit} className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                     <X size={16} className="mr-1" /> Cancel Edit
                   </button>
                 )}
               </div>
               
               <form onSubmit={handleSubmitPhoto} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="md:col-span-2">
                   <label className="label">Image Source</label>
                   <div className="flex gap-2 items-center">
                     <div className="relative flex-grow">
                        <input 
                          required 
                          className="input pl-10" 
                          placeholder="Paste URL or Upload File ->" 
                          value={photoForm.url || ''} 
                          onChange={e => setPhotoForm({...photoForm, url: e.target.value})} 
                        />
                        <Image size={18} className="absolute left-3 top-3 text-gray-400" />
                     </div>
                     <div className="relative">
                       <input 
                          type="file" 
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                       />
                       <button type="button" className="flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                         <Upload size={18} className="mr-2" /> Upload
                       </button>
                     </div>
                   </div>
                   <p className="text-xs text-gray-500 mt-1">Paste a direct link OR click Upload to pick a file (saved locally).</p>
                 </div>
                 
                 <div>
                    <label className="label">Title</label>
                    <input required className="input" placeholder="e.g. BlueStyle1" value={photoForm.title || ''} onChange={e => setPhotoForm({...photoForm, title: e.target.value})} />
                 </div>
                 <div>
                    <label className="label">Category</label>
                    <input required className="input" placeholder="Blue Style" value={photoForm.category || ''} onChange={e => setPhotoForm({...photoForm, category: e.target.value})} />
                 </div>
                 <div className="md:col-span-2">
                    <label className="label">Description (Optional)</label>
                    <input className="input" placeholder="Enter description or leave blank..." value={photoForm.description || ''} onChange={e => setPhotoForm({...photoForm, description: e.target.value})} />
                 </div>
                 <div className="md:col-span-2 pt-2">
                   <button type="submit" className={`w-full py-2.5 text-white rounded-md font-medium transition-colors ${editingId ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
                     {editingId ? 'Update Photo' : 'Add Photo to Gallery'}
                   </button>
                 </div>
               </form>
            </div>

            {/* List Photos */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300">Existing Photos ({photos.length})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Preview</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Details</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                    {photos.map(photo => (
                      <tr key={photo.id} className={editingId === photo.id ? 'bg-blue-50 dark:bg-blue-900/10' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <img src={photo.url} alt={photo.title} className="h-16 w-16 object-cover rounded-md border border-gray-200 dark:border-gray-700" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{photo.title}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{photo.category}</div>
                          <div className="text-xs text-gray-400 mt-1 truncate max-w-xs">{photo.description || 'No description'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                          <button onClick={() => startEdit(photo)} className="text-blue-600 hover:text-blue-900 dark:hover:text-blue-400 transition-colors inline-flex items-center">
                            <Edit2 size={16} className="mr-1" /> Edit
                          </button>
                          <button onClick={() => deletePhoto(photo.id)} className="text-red-600 hover:text-red-900 dark:hover:text-red-400 transition-colors inline-flex items-center">
                            <Trash2 size={16} className="mr-1" /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* General Settings */}
        {activeTab === 'general' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
              <h2 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">Branding & Theme</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Site Name</label>
                  <input 
                    className="input" 
                    value={config.siteName} 
                    onChange={(e) => updateConfig({ siteName: e.target.value })} 
                  />
                </div>
                <div>
                  <label className="label">Tagline</label>
                  <input 
                    className="input" 
                    value={config.tagline} 
                    onChange={(e) => updateConfig({ tagline: e.target.value })} 
                  />
                </div>
                <div className="flex items-center justify-between py-2">
                   <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dark Mode Default</label>
                   <button 
                     onClick={() => updateConfig({ darkMode: !config.darkMode })}
                     className={`w-12 h-6 rounded-full transition-colors relative ${config.darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
                   >
                     <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${config.darkMode ? 'translate-x-6' : ''}`} />
                   </button>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
              <h2 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2">SEO & Social</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Meta Description</label>
                  <textarea 
                    className="input min-h-[80px]" 
                    value={config.seo.metaDescription} 
                    onChange={(e) => updateConfig({ seo: { ...config.seo, metaDescription: e.target.value } })} 
                  />
                </div>
                <div>
                  <label className="label">Email Contact</label>
                  <input 
                    className="input" 
                    value={config.socialLinks.email} 
                    onChange={(e) => updateConfig({ socialLinks: { ...config.socialLinks, email: e.target.value } })} 
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Page Content */}
        {activeTab === 'pages' && (
           <div className="space-y-8">
             {/* Home Page Edit */}
             <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
               <h2 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Home Page</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Hero Title</label>
                    <input className="input" value={content.home.heroTitle} onChange={(e) => updateContent('home', { heroTitle: e.target.value })} />
                  </div>
                  <div>
                    <label className="label">Hero Subtitle</label>
                    <input className="input" value={content.home.heroSubtitle} onChange={(e) => updateContent('home', { heroSubtitle: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label">Hero Image URL</label>
                    <input className="input" value={content.home.heroImage} onChange={(e) => updateContent('home', { heroImage: e.target.value })} />
                  </div>
               </div>
             </div>

             {/* About Page Edit */}
             <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-lg font-semibold text-gray-900 dark:text-white">About Page</h2>
                 <button 
                  onClick={handleGenerateBio}
                  disabled={isGenerating}
                  className="flex items-center text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 px-3 py-1.5 rounded-full hover:bg-purple-200 transition-colors"
                 >
                   <Wand2 size={14} className={`mr-1.5 ${isGenerating ? 'animate-spin' : ''}`} />
                   {isGenerating ? 'Generating...' : 'AI Generate Bio'}
                 </button>
               </div>
               <div className="space-y-4">
                  <div>
                    <label className="label">Biography Text</label>
                    <textarea 
                      className="input min-h-[200px]" 
                      value={content.about.content} 
                      onChange={(e) => updateContent('about', { content: e.target.value })} 
                    />
                  </div>
                  <div>
                    <label className="label">Profile Image URL</label>
                    <input className="input" value={content.about.profileImage} onChange={(e) => updateContent('about', { profileImage: e.target.value })} />
                  </div>
               </div>
             </div>
           </div>
        )}

      </div>
      
      {/* Styles Helper */}
      <style>{`
        .label {
          @apply block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1;
        }
        .input {
          @apply w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-colors text-gray-900 dark:text-white text-sm;
        }
      `}</style>
    </div>
  );
};

export default Admin;
