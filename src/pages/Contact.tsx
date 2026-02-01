import React, { useState } from 'react';
import { MapPin, Mail, Phone, Send, Clock } from 'lucide-react';
import { Layout } from '../components/layout';

export const ContactUsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage: ${formData.message}`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Layout>
      <div className="bg-white">
      <div className="relative h-[200px] sm:h-[250px] flex flex-col items-center justify-center bg-[#222]">
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-2">Contact Us</h1>
        <p className="text-white/70 text-xs font-bold uppercase tracking-[0.3em]">Home / Contact Us</p>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div>
            <div className="bg-gray-50 p-10 rounded-sm mb-8">
              <h2 className="text-2xl font-black uppercase mb-6">Send Us Message</h2>
              <p className="text-gray-500 text-sm mb-8">Contact us to get any support or help.</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your Name (required)" className="w-full bg-white border-none p-4 text-sm outline-none focus:ring-1 focus:ring-blue-600" />
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Your Email (required)" className="w-full bg-white border-none p-4 text-sm outline-none focus:ring-1 focus:ring-blue-600" />
                <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} placeholder="Subject" className="w-full bg-white border-none p-4 text-sm outline-none focus:ring-1 focus:ring-blue-600" />
                <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Your Message" rows={6} className="w-full bg-white border-none p-4 text-sm outline-none focus:ring-1 focus:ring-blue-600"></textarea>
                <button type="submit" className="bg-blue-600 text-white font-bold uppercase py-4 px-10 text-xs tracking-widest hover:bg-black transition-all flex items-center gap-2">
                  SEND MESSAGE <Send size={14} />
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-black uppercase mb-6">Get In Touch</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pretium nisi feugiat nisi gravida, eget rutrum ligula placerat. Aenean id elit dolor. Suspendisse malesuada varius odio.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Praesent efficitur, odio at dictum fringilla, leo dolor ornare nulla, quis condimentum enim arcu id magna. Phasellus congue hendrerit dolor id commodo. Suspendisse potenti.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-black uppercase mb-4">Our Office</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin size={16} className="text-blue-600 mt-1" />
                  <div>
                    <p className="text-sm font-bold">Address:</p>
                    <p className="text-gray-500 text-sm">Kn 2 Street, Kigali, Kigali 4814, Rwanda</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone size={16} className="text-blue-600 mt-1" />
                  <div>
                    <p className="text-sm font-bold">Phone:</p>
                    <p className="text-gray-500 text-sm">+250 123 456 789</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail size={16} className="text-blue-600 mt-1" />
                  <div>
                    <p className="text-sm font-bold">Email:</p>
                    <p className="text-gray-500 text-sm">contact@bigecommerce.rw</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black uppercase mb-4">Working Hours</h3>
              <div className="flex gap-3">
                <Clock size={16} className="text-blue-600 mt-1" />
                <div className="text-sm text-gray-500">
                  <p>Monday - Friday 9am to 7pm</p>
                  <p>Saturday - 9am to 2pm</p>
                  <p>Sunday - Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-12">
          <div className="h-64 bg-gray-200 rounded-sm overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.497!2d30.0619!3d-1.9441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dba7b9c237d6b9%3A0x4b5c5c5c5c5c5c5c!2sKigali%2C%20Rwanda!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kigali, Rwanda Map"
            ></iframe>
          </div>
        </div>

        {/* Want To Work With Us Section */}
        <div className="mt-20 text-center">
          <div className="mb-6">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop" alt="BigEcommerce Logo" className="mx-auto rounded-full" />
          </div>
          <h2 className="text-3xl font-black uppercase mb-6">Want To Work With Us?</h2>
          <p className="text-gray-500 text-sm mb-8">Feel free to reach us with the contact form!</p>
          <button className="bg-blue-600 text-white font-bold uppercase py-4 px-10 text-xs tracking-widest hover:bg-black transition-all">
            CONTACT US
          </button>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default ContactUsPage;
