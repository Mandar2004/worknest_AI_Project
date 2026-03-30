import React, { useState } from 'react';
import {
    HelpCircle,
    Search,
    ChevronDown,
    ChevronUp,
    MessageSquare,
    Mail,
    Phone,
    BookOpen,
    ShieldCheck,
    Package,
    CreditCard,
    Users,
    Send
} from 'lucide-react';

const HelpCenter = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedFaq, setExpandedFaq] = useState(null);
    const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

    const categories = [
        { icon: ShieldCheck, title: 'Verification', description: 'Product authenticity & verification process' },
        { icon: Package, title: 'Orders', description: 'Placing orders, tracking & delivery' },
        { icon: CreditCard, title: 'Payments', description: 'Payment methods, refunds & billing' },
        { icon: Users, title: 'Account', description: 'Profile settings, security & roles' },
    ];

    const faqs = [
        {
            question: 'How does AI product verification work?',
            answer: 'Our AI verification system analyzes product images and metadata to detect counterfeit materials. Simply upload a photo of the product or scan the barcode, and our system will check authenticity against our verified database.',
            category: 'verification'
        },
        {
            question: 'How do I become a verified dealer?',
            answer: 'To become a verified dealer, go to Settings > Get Verified and submit your business documentation including tax ID, business license, and supplier certifications. Our team will review and approve within 2-3 business days.',
            category: 'account'
        },
        {
            question: 'What payment methods are accepted?',
            answer: 'We accept all major credit cards (Visa, MasterCard, Amex), bank transfers, and PayPal. For large orders, we also offer NET 30 payment terms for verified businesses.',
            category: 'payments'
        },
        {
            question: 'How can I track my order?',
            answer: 'You can track your order by going to Dashboard > Track Order and entering your order ID. You\'ll see real-time status updates including shipping location and estimated delivery time.',
            category: 'orders'
        },
        {
            question: 'What is your return policy?',
            answer: 'We offer a 30-day return policy for unopened construction materials. Defective products can be returned within 60 days. Contact our support team to initiate a return and receive a prepaid shipping label.',
            category: 'orders'
        },
        {
            question: 'How do I report a counterfeit product?',
            answer: 'If you suspect a counterfeit product, use our Verify Product feature to scan it. If confirmed fake, click "Report Issue" and our team will investigate. Reports are confidential and help protect the community.',
            category: 'verification'
        },
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSubmitContact = (e) => {
        e.preventDefault();
        // In real app, this would send to API
        alert('Message sent! We\'ll get back to you within 24 hours.');
        setContactForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl lg:text-4xl font-bold text-heading mb-3">Help Center</h1>
                <p className="text-muted text-lg">Find answers to common questions or contact our support team</p>
            </div>

            {/* Search */}
            <div className="card p-6">
                <div className="relative max-w-2xl mx-auto">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
                    <input
                        type="text"
                        placeholder="Search for help..."
                        className="input pl-12 py-4 text-lg"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((cat, index) => (
                    <button
                        key={index}
                        className="card card-hover p-6 text-center"
                        onClick={() => setSearchQuery(cat.title.toLowerCase())}
                    >
                        <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mx-auto mb-4">
                            <cat.icon className="w-6 h-6 text-primary-600" />
                        </div>
                        <h3 className="font-semibold text-heading mb-1">{cat.title}</h3>
                        <p className="text-sm text-muted">{cat.description}</p>
                    </button>
                ))}
            </div>

            {/* FAQs */}
            <div className="card p-6">
                <h2 className="text-xl font-bold text-heading mb-6 flex items-center gap-2">
                    <BookOpen size={24} />
                    Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                    {filteredFaqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-slate-200 rounded-xl overflow-hidden"
                        >
                            <button
                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50"
                            >
                                <span className="font-medium text-heading pr-4">{faq.question}</span>
                                {expandedFaq === index ? (
                                    <ChevronUp size={20} className="text-muted flex-shrink-0" />
                                ) : (
                                    <ChevronDown size={20} className="text-muted flex-shrink-0" />
                                )}
                            </button>
                            {expandedFaq === index && (
                                <div className="px-4 pb-4">
                                    <p className="text-body leading-relaxed">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {filteredFaqs.length === 0 && (
                    <div className="text-center py-8">
                        <HelpCircle className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                        <p className="text-muted">No FAQs found matching your search.</p>
                    </div>
                )}
            </div>

            {/* Contact Section */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Contact Form */}
                <div className="card p-6">
                    <h2 className="text-xl font-bold text-heading mb-6 flex items-center gap-2">
                        <MessageSquare size={24} />
                        Contact Support
                    </h2>
                    <form onSubmit={handleSubmitContact} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Your name"
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-heading mb-2">Email</label>
                                <input
                                    type="email"
                                    className="input"
                                    placeholder="your@email.com"
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-heading mb-2">Subject</label>
                            <select
                                className="input"
                                value={contactForm.subject}
                                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                                required
                            >
                                <option value="">Select a topic</option>
                                <option value="verification">Product Verification</option>
                                <option value="order">Order Issue</option>
                                <option value="payment">Payment Problem</option>
                                <option value="account">Account Help</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-heading mb-2">Message</label>
                            <textarea
                                className="input min-h-[120px]"
                                placeholder="Describe your issue..."
                                value={contactForm.message}
                                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary w-full py-3">
                            <Send size={18} className="mr-2" />
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <div className="card p-6">
                        <h3 className="font-bold text-heading mb-4">Other Ways to Reach Us</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                                    <Mail className="w-6 h-6 text-primary-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted">Email</p>
                                    <p className="font-medium text-heading">support@worknest.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-success-100 flex items-center justify-center">
                                    <Phone className="w-6 h-6 text-success-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted">Phone</p>
                                    <p className="font-medium text-heading">+1 (800) 555-0199</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-6 bg-gradient-to-br from-primary-600 to-primary-700">
                        <h3 className="font-bold text-white mb-2">Need Urgent Help?</h3>
                        <p className="text-primary-100 text-sm mb-4">
                            For urgent issues related to counterfeit products or security concerns, contact our priority line.
                        </p>
                        <button className="bg-white text-primary-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-primary-50 transition-all">
                            Priority Support
                        </button>
                    </div>

                    <div className="card p-6">
                        <h3 className="font-bold text-heading mb-2">Support Hours</h3>
                        <div className="text-sm text-muted space-y-1">
                            <p><span className="text-heading font-medium">Mon-Fri:</span> 8:00 AM - 8:00 PM EST</p>
                            <p><span className="text-heading font-medium">Sat-Sun:</span> 10:00 AM - 6:00 PM EST</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpCenter;
