import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
    { name: 'Nature', path: '/' },
    { name: 'Technology', path: '/technology' },
    { name: 'Space', path: '/space' }
]

export default function Navbar({ theme }) {

    const [isOpen, setIsOpen] = useState(false)

    const colors = {
        nature: 'text-emerald-400',
        technology: 'text-blue-400',
        space: 'text-violet-400'
    }

    const accent = colors[theme]

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">

            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">

                    <span className={`text-3xl font-bold ${accent}`}>
                        ✦
                    </span>

                    <span className="text-xl font-extrabold tracking-wider text-white">
                        {theme === 'nature' && 'NATURE'}
                        {theme === 'technology' && 'TECHVISION'}
                        {theme === 'space' && 'COSMOS'}
                    </span>

                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-10 md:flex">

                    {links.map(link => (

                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            className={({ isActive }) =>
                                `text-sm font-semibold transition ${
                                    isActive
                                        ? accent
                                        : 'text-gray-400 hover:text-white'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>

                    ))}

                </nav>

                {/* Desktop Button */}
                <a
                    href="#discover"
                    className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-black transition hover:-translate-y-1 hover:bg-gray-200 md:flex"
                >
                    Explore More
                    <ArrowUpRight size={15} />
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-white md:hidden"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>

            {/* Mobile Navigation */}
            <div className={`overflow-hidden bg-[#080d18] transition-all duration-300 md:hidden ${
                isOpen ? 'max-h-64 border-t border-white/10' : 'max-h-0'
            }`}>

                <nav className="flex flex-col px-6 py-3">

                    {links.map(link => (

                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === '/'}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `border-b border-white/5 py-4 text-sm font-semibold ${
                                    isActive ? accent : 'text-gray-400'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>

                    ))}

                </nav>

            </div>

        </header>
    )
}