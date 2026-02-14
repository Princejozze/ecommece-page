'use client'

import { useState } from 'react'

const faqs = [
    {
        question: 'What types of vessels can you design?',
        answer: 'We design a wide range of vessels including cargo ships, yachts, fishing trawlers, submarines, patrol boats, and custom marine structures. Each design is tailored to meet specific requirements and regulations.',
    },
    {
        question: 'How long does a typical vessel design project take?',
        answer: 'Project timelines vary based on complexity. A basic design can take 4-8 weeks, while complex vessels may require 3-6 months. We provide detailed timelines during the initial consultation.',
    },
    {
        question: 'Do you provide IoT installation services?',
        answer: 'Yes, we offer complete IoT solutions including design, component supply, installation, and ongoing support. Our team can handle projects of any scale.',
    },
    {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards, bank transfers, and PayPal. For large projects, we offer flexible payment plans with milestone-based billing.',
    },
    {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship IoT components and electronics worldwide. Shipping costs and delivery times vary by location. Custom vessel designs are delivered digitally.',
    },
    {
        question: 'Can I request custom modifications to standard products?',
        answer: 'Absolutely! We specialize in custom solutions. Contact us with your requirements, and our engineering team will work with you to create the perfect solution.',
    },
]

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <section id="faq" className="py-24 bg-white border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base font-semibold text-marine-600 tracking-wide uppercase mb-3">Support</h2>
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400">
                        Find answers to common questions about our services
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md"
                        >
                            <button
                                className="w-full px-8 py-6 text-left flex justify-between items-center transition"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-semibold text-gray-900 dark:text-white text-lg">{faq.question}</span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 dark:bg-gray-700 transition-colors ${openIndex === index ? 'text-marine-600 bg-marine-50' : 'text-gray-400'}`}>
                                    <svg
                                        className={`w-5 h-5 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </button>
                            {openIndex === index && (
                                <div className="px-8 pb-6 animate-fade-in">
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-4">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
