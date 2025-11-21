import React, { useState } from 'react';
import { Button, Input, TextArea } from './UI';
import { Inquiry, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { sendNotification } from '../services/notificationService';

interface ContactFormProps {
  propertyId: string;
  agentId: string;
  language: Language;
  onClose: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ propertyId, agentId, language, onClose }) => {
  const t = TRANSLATIONS[language].property;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    offer: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate sending data
    console.log('Inquiry sent:', { ...formData, propertyId, agentId });
    
    // Simulate Notification for the Agent (In a real app, this goes to backend, backend sends push)
    // For demo: We trigger it here to show capability
    sendNotification("New Property Inquiry", `Offer of $${formData.offer} from ${formData.name}`);

    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="p-6 text-center bg-green-50 rounded-lg">
        <i className="fas fa-check-circle text-green-500 text-4xl mb-3"></i>
        <h3 className="text-xl font-bold text-green-700">{t.inquirySent}</h3>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h3 className="text-xl font-bold mb-4 text-primary">{t.contact}</h3>
      <Input 
        label={t.name} 
        required 
        value={formData.name} 
        onChange={e => setFormData({...formData, name: e.target.value})}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label={t.phone} 
          type="tel"
          required 
          value={formData.phone} 
          onChange={e => setFormData({...formData, phone: e.target.value})}
        />
         <Input 
          label="Email (Optional)" 
          type="email"
          value={formData.email} 
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
      </div>
      <Input 
        label={t.offer} 
        type="number" 
        required 
        value={formData.offer} 
        onChange={e => setFormData({...formData, offer: e.target.value})}
      />
      <TextArea 
        label={t.message}
        rows={4}
        value={formData.message}
        onChange={e => setFormData({...formData, message: e.target.value})}
      />
      <Button type="submit" className="w-full mt-2">
        <i className="fas fa-paper-plane"></i> {t.sendInquiry}
      </Button>
    </form>
  );
};