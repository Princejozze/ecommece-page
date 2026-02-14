import Link from 'next/link'

export function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 text-navy-900 dark:text-white border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="text-3xl text-marine-600">⚓</div>
                            <span className="text-xl font-bold text-navy-900 dark:text-white">Marine Design</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                            Professional marine engineering and smart IoT solutions for modern applications.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-navy-900 dark:text-white uppercase tracking-wider text-sm">Services</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/#services" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Vessel Design</Link></li>
                            <li><Link href="/#services" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Marine Engineering</Link></li>
                            <li><Link href="/#services" className="hover:text-marine-600 dark:hover:text-marine-400 transition">IoT Solutions</Link></li>
                            <li><Link href="/#services" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Automation Systems</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-navy-900 dark:text-white uppercase tracking-wider text-sm">Company</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/#about" className="hover:text-marine-600 dark:hover:text-marine-400 transition">About Us</Link></li>
                            <li><Link href="/#portfolio" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Portfolio</Link></li>
                            <li><Link href="/#contact" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Contact</Link></li>
                            <li><Link href="/#faq" className="hover:text-marine-600 dark:hover:text-marine-400 transition">FAQ</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-navy-900 dark:text-white uppercase tracking-wider text-sm">Shop</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/shop" className="hover:text-marine-600 dark:hover:text-marine-400 transition">All Products</Link></li>
                            <li><Link href="/shop?category=iot" className="hover:text-marine-600 dark:hover:text-marine-400 transition">IoT Components</Link></li>
                            <li><Link href="/shop?category=sensors" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Sensors</Link></li>
                            <li><Link href="/shop?category=arduino" className="hover:text-marine-600 dark:hover:text-marine-400 transition">Arduino Modules</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                        © {new Date().getFullYear()} Marine Design & Smart IoT. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="text-sm text-gray-500 hover:text-marine-600 dark:text-gray-400 dark:hover:text-marine-400 transition">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-sm text-gray-500 hover:text-marine-600 dark:text-gray-400 dark:hover:text-marine-400 transition">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
