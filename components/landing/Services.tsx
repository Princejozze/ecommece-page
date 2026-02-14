'use client'

import { Card } from '@/components/ui/Card'

const services = [
    {
        icon: '🚢',
        title: 'Custom Marine Vessel Drawings',
        description: 'Professional technical drawings for boats, ships, yachts, submarines, and cargo vessels like MV Kazi.',
        features: ['2D Technical Drawings', '3D Modeling', 'Blueprint Generation', 'CAD Files'],
    },
    {
        icon: '⚙️',
        title: 'Vessel Design & Modeling',
        description: 'Complete vessel design services from concept to detailed engineering specifications.',
        features: ['Hull Design', 'Structural Analysis', 'Performance Optimization', 'Compliance Review'],
    },
    {
        icon: '🤖',
        title: 'Electronics Automation',
        description: 'Advanced automation systems for marine and industrial applications.',
        features: ['PLC Programming', 'SCADA Systems', 'Control Panels', 'System Integration'],
    },
    {
        icon: '📡',
        title: 'IoT Components & Smart Kits',
        description: 'Arduino-compatible modules, sensors, and complete IoT solutions for smart systems.',
        features: ['Arduino Modules', 'Sensor Arrays', 'Smart Controllers', 'Custom PCBs'],
    },
]

export function Services() {
    return (
        <section id="services" className="py-24 bg-white border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-base font-semibold text-marine-600 tracking-wide uppercase mb-3">What We Do</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                        Comprehensive Solutions
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        From conceptual vessel design to deploying smart IoT networks.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {services.map((service, index) => (
                        <Card key={index} className="group relative border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-900 overflow-hidden rounded-2xl h-full flex flex-col hover:-translate-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-marine-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-marine-400 to-navy-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                            <div className="p-8 flex-1 flex flex-col relative z-10">
                                <div className="relative h-48 mb-6 overflow-hidden rounded-xl bg-gray-50 border border-gray-100 group-hover:border-marine-100 transition-colors">
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                                        {/* Placeholder for real images - using professional generated SVGs */}
                                        {index === 0 && (
                                            <svg className="w-full h-full text-marine-100" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="400" height="300" fill="#F8FAFC" />
                                                <path d="M50 150 C 100 250, 300 250, 350 150 L 350 120 L 50 120 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                                                <path d="M50 120 L 350 120" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                                                <rect x="150" y="80" width="100" height="40" stroke="currentColor" strokeWidth="2" fill="none" />
                                                <line x1="200" y1="80" x2="200" y2="40" stroke="currentColor" strokeWidth="2" />
                                                <circle cx="200" cy="40" r="5" fill="currentColor" />
                                                <text x="50" y="280" fontFamily="monospace" fontSize="12" fill="currentColor">DWG-2024-001 // HULL SCHEMATIC</text>
                                            </svg>
                                        )}
                                        {index === 1 && (
                                            <svg className="w-full h-full text-marine-100" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="400" height="300" fill="#F8FAFC" />
                                                <path d="M50 150 Q 200 250 350 150" stroke="currentColor" strokeWidth="2" fill="none" />
                                                <line x1="50" y1="50" x2="50" y2="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
                                                <line x1="350" y1="50" x2="350" y2="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
                                                <path d="M50 150 C 100 200, 300 200, 350 150" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                                                <rect x="100" y="80" width="200" height="140" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" fill="none" />
                                                <text x="280" y="280" fontFamily="monospace" fontSize="12" fill="currentColor">STRUCTURAL ANALYSIS</text>
                                            </svg>
                                        )}
                                        {index === 2 && (
                                            <svg className="w-full h-full text-marine-100" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="400" height="300" fill="#F8FAFC" />
                                                <rect x="80" y="60" width="240" height="180" rx="10" stroke="currentColor" strokeWidth="2" />
                                                <circle cx="150" cy="150" r="40" stroke="currentColor" strokeWidth="2" />
                                                <path d="M150 150 L 170 130" stroke="currentColor" strokeWidth="2" />
                                                <rect x="230" y="100" width="60" height="20" fill="currentColor" fillOpacity="0.2" />
                                                <rect x="230" y="140" width="60" height="20" fill="currentColor" fillOpacity="0.2" />
                                                <rect x="230" y="180" width="60" height="20" fill="currentColor" fillOpacity="0.2" />
                                                <text x="80" y="40" fontFamily="monospace" fontSize="12" fill="currentColor">SYSTEM: AUTOMATION_V1</text>
                                            </svg>
                                        )}
                                        {index === 3 && (
                                            <svg className="w-full h-full text-marine-100" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect width="400" height="300" fill="#F8FAFC" />
                                                <rect x="100" y="50" width="200" height="200" stroke="currentColor" strokeWidth="2" />
                                                <circle cx="200" cy="150" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                                                <circle cx="200" cy="150" r="30" fill="currentColor" fillOpacity="0.2" />
                                                <path d="M200 50 L 200 120" stroke="currentColor" strokeWidth="2" />
                                                <path d="M200 180 L 200 250" stroke="currentColor" strokeWidth="2" />
                                                <path d="M100 150 L 170 150" stroke="currentColor" strokeWidth="2" />
                                                <path d="M230 150 L 300 150" stroke="currentColor" strokeWidth="2" />
                                                <text x="100" y="280" fontFamily="monospace" fontSize="12" fill="currentColor">IOT SENSOR ARRAY</text>
                                            </svg>
                                        )}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-3 group-hover:text-marine-600 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed flex-1">
                                    {service.description}
                                </p>

                                <ul className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-marine-500 mr-3 shadow-sm shadow-marine-500/50" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
