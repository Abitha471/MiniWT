import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collegeSupportData } from '../data/facilitiesData';
import Navigation from '../components/Navigation';

export default function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check if user is logged in
  if (!localStorage.getItem('userEmail')) {
    navigate('/');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
    
    const validationErrors = {};

    if (!formData.name.trim()) {
      validationErrors.name = 'Name is required.';
    }
    if (!formData.email.trim()) {
      validationErrors.email = 'Email is required.';
    }
    if (!formData.message.trim()) {
      validationErrors.message = 'Message is required.';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/contact-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.ok) {
        console.log('Message sent successfully:', data);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 10000); // Show success for 10 seconds
      } else {
        throw new Error(data.message || 'Unable to send message');
      }
    } catch (error) {
      console.error('Contact submit error:', error.message || error);
      alert(`Failed to send message: ${error.message || 'Please try again later.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-8 mb-12">
          <h1 className="text-4xl font-bold mb-4">Help & Support</h1>
          <p className="text-lg opacity-90">
            Get in touch with us. We're here to help you navigate the campus facilities.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Campus Info Card */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Campus Information</h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">📍</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Campus Location</h3>
                    <p className="text-gray-600 mt-1">{collegeSupportData.campusLocation}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">📞</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a
                      href={`tel:${collegeSupportData.phone}`}
                      className="text-primary font-semibold hover:underline"
                    >
                      {collegeSupportData.phone}
                    </a>
                  </div>
                </div>

                {/* Emergency */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">🚨</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Emergency</h3>
                    <a
                      href={`tel:${collegeSupportData.emergencyPhone}`}
                      className="text-red-600 font-semibold hover:underline"
                    >
                      {collegeSupportData.emergencyPhone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">✉️</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <a
                      href={`mailto:${collegeSupportData.email}`}
                      className="text-primary font-semibold hover:underline"
                    >
                      {collegeSupportData.email}
                    </a>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">🌐</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Website</h3>
                    <a
                      href={`https://${collegeSupportData.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-semibold hover:underline"
                    >
                      {collegeSupportData.website}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  {/* <span className="text-3xl">⏰</span> */}
                  <div>
                    <h3 className="font-bold text-gray-900">Office Hours</h3>
                    <p className="text-gray-600 text-sm mt-1">{collegeSupportData.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Card */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h2>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Facility Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                     Booking System
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                     FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                     Report Issue
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Send us a Message</h2>
              <p className="text-gray-600 mb-8">
                Have a question or suggestion? Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {submitted && (
                <div className="mb-6 p-6 bg-green-100 border-2 border-green-300 rounded-lg shadow-md">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✅</span>
                    <div>
                      <h3 className="text-green-800 font-bold text-lg">Message Sent Successfully!</h3>
                      <p className="text-green-700 mt-1">
                        Thank you for contacting us. We'll respond within few seconds.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errors.name && <p className="text-red-600 text-sm mt-2">{errors.name}</p>}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@college.edu"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us how we can help..."
                    rows="6"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  ></textarea>
                  {errors.message && <p className="text-red-600 text-sm mt-2">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              {/* Additional Info */}
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border-l-4 border-primary">
                <h3 className="font-bold text-gray-900 mb-2">Response Time</h3>
                <p className="text-gray-600 text-sm">
                  We typically respond to inquiries within 24 hours during business hours. For urgent matters, please call our emergency line.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
