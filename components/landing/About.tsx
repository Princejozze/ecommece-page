'use client'

export function About() {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-marine-50 rounded-full blur-3xl opacity-50"></div>
                        <h2 className="relative text-base font-semibold text-marine-600 tracking-wide uppercase mb-3">Who We Are</h2>
                        <h2 className="relative text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                            Pioneering the Future of <br className="hidden lg:block" /> Marine Engineering
                        </h2>
                        <p className="relative text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            We are a leading marine engineering and smart electronics firm specializing in custom vessel design
                            and cutting-edge IoT solutions. With years of experience in the maritime industry, we deliver
                            innovative engineering solutions that meet the highest standards of quality and performance.
                        </p>
                        <p className="relative text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                            Our team of expert engineers combines traditional naval architecture with modern technology to
                            create vessels that are efficient, safe, and built to last. From cargo ships to luxury yachts,
                            we bring your vision to life with precision and expertise.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mt-10 p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800">
                            <div>
                                <div className="text-4xl font-bold text-marine-600 mb-1">50+</div>
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Vessels Designed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-marine-600 mb-1">100+</div>
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">IoT Projects</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-marine-600 mb-1">15+</div>
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Years Experience</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-marine-600 mb-1">98%</div>
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Client Satisfaction</div>
                            </div>
                        </div>
                    </div>

                    <div className="relative lg:ml-auto">
                        <div className="aspect-square bg-gray-50 dark:bg-gray-800 rounded-[2rem] p-12 flex items-center justify-center text-marine-600 text-9xl shadow-2xl shadow-marine-900/5 border border-gray-100 dark:border-gray-700 relative z-10">
                            ⚓
                        </div>
                        <div className="absolute -bottom-8 -right-8 -z-10 w-full h-full border-2 border-marine-100 rounded-[2rem]"></div>
                        <div className="absolute -top-8 -left-8 -z-10 w-full h-full border-2 border-gray-100 rounded-[2rem]"></div>

                        <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-sm border border-gray-100 dark:border-gray-700 z-20">
                            <p className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Our Mission</p>
                            <p className="text-gray-600 dark:text-gray-400">
                                To deliver world-class marine engineering and smart IoT solutions that exceed expectations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
