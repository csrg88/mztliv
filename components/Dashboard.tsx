import React, { useState } from 'react';
import { User, UserRole, Property, Language, PropertyType } from '../types';
import { TRANSLATIONS } from '../constants';
import { Button, Input, Select, TextArea } from './UI';
import { generatePropertyDescription } from '../services/geminiService';

interface DashboardProps {
  user: User;
  properties: Property[];
  addProperty: (p: Property) => void;
  language: Language;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, properties, addProperty, language }) => {
  const t = TRANSLATIONS[language].dashboard;
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New Property State
  const [newProp, setNewProp] = useState<Partial<Property>>({
    type: PropertyType.APARTMENT,
    bedrooms: 1,
    bathrooms: 1,
    size: 0,
    price: 0,
    location: '',
    neighborhood: '',
    title: '',
    description: '',
    images: ['https://picsum.photos/800/600'],
    agentId: user.id,
    featuredImageIndex: 0
  });
  const [generating, setGenerating] = useState(false);

  const handleGenerateDescription = async () => {
    setGenerating(true);
    const desc = await generatePropertyDescription(
      newProp.type as PropertyType,
      newProp.bedrooms || 0,
      newProp.bathrooms || 0,
      newProp.size || 0,
      `${newProp.neighborhood}, ${newProp.location}`,
      newProp.price || 0,
      newProp.title || "Great investment",
      language
    );
    setNewProp({ ...newProp, description: desc });
    setGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProp.title && newProp.price && newProp.location) {
      addProperty({
        ...newProp,
        id: `prop_${Date.now()}`,
        agentId: user.id,
        createdAt: Date.now()
      } as Property);
      setShowAddForm(false);
    }
  };

  // --- Role Based Render ---

  // ADMIN VIEW
  if (user.role === UserRole.ADMIN) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">{t.title} - Admin</h1>
          <Button><i className="fas fa-plus mr-2"></i> {t.createAgency}</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h3 className="text-lg font-bold mb-2 text-secondary">Statistics</h3>
            <p className="text-3xl font-bold text-primary">12</p>
            <p className="text-gray-500 text-sm">{t.agencies}</p>
          </div>
          {/* More Admin Cards... */}
        </div>
      </div>
    );
  }

  // AGENT VIEW
  if (user.role === UserRole.AGENT) {
    const myProperties = properties.filter(p => p.agentId === user.id);

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">{t.title}</h1>
          <Button onClick={() => setShowAddForm(true)}><i className="fas fa-plus mr-2"></i> {t.addProperty}</Button>
        </div>

        {/* Add Property Modal/Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl w-full max-w-2xl p-6 m-auto">
              <h2 className="text-xl font-bold mb-4">{t.formTitle}</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Title" required value={newProp.title} onChange={e => setNewProp({...newProp, title: e.target.value})} className="md:col-span-2" />
                
                <Select label="Type" value={newProp.type} onChange={e => setNewProp({...newProp, type: e.target.value as PropertyType})}>
                  {Object.values(PropertyType).map(pt => <option key={pt} value={pt}>{pt}</option>)}
                </Select>

                <Input label="Price ($)" type="number" required value={newProp.price || ''} onChange={e => setNewProp({...newProp, price: Number(e.target.value)})} />
                <Input label="Size (sq ft)" type="number" required value={newProp.size || ''} onChange={e => setNewProp({...newProp, size: Number(e.target.value)})} />
                <Input label="Location (City)" required value={newProp.location} onChange={e => setNewProp({...newProp, location: e.target.value})} />
                <Input label="Neighborhood" required value={newProp.neighborhood} onChange={e => setNewProp({...newProp, neighborhood: e.target.value})} />
                <Input label="Bedrooms" type="number" required value={newProp.bedrooms || ''} onChange={e => setNewProp({...newProp, bedrooms: Number(e.target.value)})} />
                <Input label="Bathrooms" type="number" required value={newProp.bathrooms || ''} onChange={e => setNewProp({...newProp, bathrooms: Number(e.target.value)})} />

                <div className="md:col-span-2">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <button 
                      type="button" 
                      onClick={handleGenerateDescription}
                      disabled={generating}
                      className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 flex items-center gap-1"
                    >
                      {generating ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                      {t.generateAI}
                    </button>
                  </div>
                  <TextArea 
                    rows={4}
                    required 
                    value={newProp.description} 
                    onChange={e => setNewProp({...newProp, description: e.target.value})}
                  />
                </div>
                
                <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                  <Button type="button" variant="secondary" onClick={() => setShowAddForm(false)}>{t.cancel}</Button>
                  <Button type="submit">{t.save}</Button>
                </div>
              </form>
            </div>
          </div>
        )}

        <h2 className="text-lg font-bold mb-4 text-gray-700">{t.myProperties}</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                 <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
                {myProperties.map(p => (
                  <tr key={p.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded-full object-cover" src={p.images[0]} alt="" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{p.title}</div>
                          <div className="text-sm text-gray-500">{p.neighborhood}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${p.price.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <a href="#" className="text-secondary hover:text-blue-900">Edit</a>
                    </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      </div>
    );
  }

  // Fallback for others (Agency/Buyer if implemented)
  return <div>Role dashboard not implemented for this demo.</div>;
};