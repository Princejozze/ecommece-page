'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.1]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white/100 dark:from-gray-900/0 dark:via-gray-900/50 dark:to-gray-900 z-0 pointer-events-none" />

            {/* Floating Elements Animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-[10%] w-64 h-64 bg-marine-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }} />
                <div className="absolute top-40 right-[10%] w-72 h-72 bg-navy-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute bottom-20 left-[20%] w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-block mb-6 animate-fade-in opacity-0" style={{ animationFillMode: 'forwards' }}>
                    <span className="px-4 py-1.5 rounded-full bg-marine-50 dark:bg-marine-900/30 text-marine-700 dark:text-marine-300 text-sm font-semibold tracking-wide uppercase border border-marine-100 dark:border-marine-800">
                        Premium Marine Engineering
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight animate-fade-in opacity-0 leading-tight" style={{ animationFillMode: 'forwards', animationDelay: '0.1s' }}>
                    Engineering the Future of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-marine-600 to-navy-600 dark:from-marine-400 dark:to-navy-400">
                        Marine & IoT Innovation
                    </span>
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '0.2s' }}>
                    We combine traditional naval architecture with cutting-edge smart technology.
                    From custom vessel design to advanced industrial automation.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in opacity-0 relative z-20" style={{ animationFillMode: 'forwards', animationDelay: '0.4s' }}>
                    <Link href="/shop">
                        <Button size="lg" variant="primary" className="w-full sm:w-auto min-w-[180px] shadow-lg shadow-marine-600/30 text-lg py-6 border border-marine-500 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                            Browse Store
                        </Button>
                    </Link>
                    <Link href="#contact">
                        <Button size="lg" variant="outline" className="w-full sm:w-auto min-w-[180px] bg-white hover:bg-gray-50 text-navy-900 border-gray-200 hover:border-marine-200 text-lg py-6 shadow-md hover:shadow-lg transition-all duration-300">
                            Request Consultation
                        </Button>
                    </Link>
                </div>

                {/* Decorative Floating Cards */}
                <div className="absolute top-1/2 left-4 md:left-10 hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
                    <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/50 dark:border-gray-700/50 max-w-xs transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-marine-100 rounded-lg flex items-center justify-center text-marine-600">
                                ⚡
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">System Status</p>
                                <p className="text-navy-900 font-bold">Operational</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-20 right-4 md:right-10 hidden lg:block animate-float" style={{ animationDelay: '3s' }}>
                    <div className="bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/50 dark:border-gray-700/50 max-w-xs transform rotate-2 hover:rotate-0 transition-transform duration-500">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center text-navy-600">
                                🛠️
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Engineering</p>
                                <p className="text-navy-900 font-bold">Precision Design</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
