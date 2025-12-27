
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'Apartment',
    budget: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send data to a backend
    setTimeout(() => {
      setFormState({
        name: '', email: '', phone: '', propertyType: 'Apartment', budget: '', message: ''
      });
      setSubmitted(false);
      alert('Thank you! Your inquiry has been sent. Our advisor will call you within 24 hours.');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div>
              <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">Contact Us</span>
              <h1 className="text-5xl font-black text-gray-900 mt-4 leading-tight">Get a Personalized Property Consultation</h1>
              <p className="text-xl text-gray-500 mt-6 leading-relaxed">
                Whether you're looking to buy your first home or invest in high-yield commercial assets, our specialized team is ready to guide you.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { title: 'Mumbai Headquarters', content: 'Skyline Tower, BKC, Mumbai 400051', icon: '📍' },
                { title: 'Contact Number', content: '+91 98765 43210', icon: '📞' },
                { title: 'Email Support', content: 'support@skyline.in', icon: '✉️' }
              ].map((item) => (
                <div key={item.title} className="flex items-start">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-2xl mr-6 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 text-lg">{item.title}</h4>
                    <p className="text-gray-500 font-medium">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-indigo-100 border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-8">Inquiry Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                    placeholder="+91 00000 00000"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Property Interest</label>
                <select
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium appearance-none"
                  value={formState.propertyType}
                  onChange={(e) => setFormState({...formState, propertyType: e.target.value})}
                >
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Office</option>
                  <option>Bungalow</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Budget (Optional)</label>
                <input
                  type="text"
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium"
                  placeholder="e.g. ₹ 5 Cr"
                  value={formState.budget}
                  onChange={(e) => setFormState({...formState, budget: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Special Requirements</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-50 border-0 focus:ring-2 focus:ring-indigo-500 rounded-2xl px-5 py-4 font-medium resize-none"
                  placeholder="Tell us about your preferences..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-lg font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 disabled:opacity-50"
              >
                {submitted ? 'Submitting...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
