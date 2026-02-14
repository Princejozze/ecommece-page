'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Modal } from '@/components/ui/Modal'

const portfolioItems = [
    {
        id: 1,
        title: 'MV Kazi Cargo Vessel',
        category: 'Cargo Ship',
        description: 'Complete technical drawings and 3D model for a modern cargo vessel with optimized hull design.',
        image: '/portfolio/mv-kazi.jpg',
        specs: ['Length: 85m', 'Capacity: 2500 DWT', 'Speed: 12 knots'],
    },
    {
        id: 2,
        title: 'Luxury Yacht Design',
        category: 'Yacht',
        description: 'Custom luxury yacht with state-of-the-art amenities and hydrodynamic efficiency.',
        image: '/portfolio/yacht.jpg',
        specs: ['Length: 45m', 'Cabins: 6', 'Speed: 25 knots'],
    },
    {
        id: 3,
        title: 'Research Submarine',
        category: 'Submarine',
        description: 'Deep-sea research submarine with advanced sensor systems and safety features.',
        image: '/portfolio/submarine.jpg',
        specs: ['Depth: 500m', 'Crew: 4', 'Duration: 72hrs'],
    },
    {
        id: 4,
        title: 'Fishing Trawler',
        category: 'Fishing Vessel',
        description: 'Efficient fishing trawler design with modern refrigeration and processing facilities.',
        image: '/portfolio/trawler.jpg',
        specs: ['Length: 32m', 'Capacity: 150 tons', 'Range: 2000nm'],
    },
]

export function Portfolio() {
    const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

    return (
        <section id="portfolio" className="py-24 bg-white border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base font-semibold text-marine-600 tracking-wide uppercase mb-3">Our Work</h2>
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        Explore our marine vessel designs and engineering projects
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                    {portfolioItems.map((item) => (
                        <div
                            key={item.id}
                            className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-gray-900 relative"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-marine-50/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />

                            <div className="relative h-72 bg-gray-50 dark:bg-gray-800 group-hover:scale-105 transition-transform duration-500">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-300 dark:text-gray-700 text-6xl group-hover:text-marine-200 transition-colors duration-300">
                                    {item.category === 'Cargo Ship' && '🚢'}
                                    {item.category === 'Yacht' && '⛵'}
                                    {item.category === 'Submarine' && '🔬'}
                                    {item.category === 'Fishing Vessel' && '🎣'}
                                </div>
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <span className="inline-block text-xs font-bold text-white bg-marine-600/90 backdrop-blur-sm px-3 py-1 rounded-full uppercase tracking-wider mb-2 shadow-lg">
                                        {item.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8 relative z-20 bg-white dark:bg-gray-900">
                                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-3 group-hover:text-marine-600 transition-colors flex items-center justify-between">
                                    {item.title}
                                    <svg className="w-5 h-5 text-gray-400 group-hover:text-marine-500 transform group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed border-l-2 border-marine-100 pl-4">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Modal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                title={selectedItem?.title}
                size="lg"
            >
                {selectedItem && (
                    <div>
                        <div className="relative h-96 bg-gradient-to-br from-navy-500 to-marine-500 rounded-lg mb-6 flex items-center justify-center text-white text-9xl">
                            {selectedItem.category === 'Cargo Ship' && '🚢'}
                            {selectedItem.category === 'Yacht' && '⛵'}
                            {selectedItem.category === 'Submarine' && '🔬'}
                            {selectedItem.category === 'Fishing Vessel' && '🎣'}
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">{selectedItem.description}</p>
                        <div className="border-t pt-4">
                            <h4 className="font-semibold mb-2">Specifications:</h4>
                            <ul className="space-y-1">
                                {selectedItem.specs.map((spec, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">• {spec}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </Modal>
        </section>
    )
}
