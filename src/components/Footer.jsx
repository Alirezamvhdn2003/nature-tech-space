import { Link } from 'react-router-dom'
import { ArrowUpRight, Code } from 'lucide-react'
import { Instagram, Github } from 'lucide-brands'

export default function Footer({ theme }) {

    const themes = {
        nature: {
            name: 'NATURE',
            color: 'text-emerald-400',
            icon: '✦'
        },

        technology: {
            name: 'TECHVISION',
            color: 'text-blue-400',
            icon: '⌘'
        },

        space: {
            name: 'COSMOS',
            color: 'text-violet-400',
            icon: '✧'
        }
    }

    const current = themes[theme]

    return (

        <footer className="border-t border-white/10 bg-[#080b14] px-6 py-12 text-white">

            <div className="mx-auto max-w-7xl">

                <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 pb-10 md:flex-row">

                    <Link to="/" className="flex items-center gap-3">

                        <span className={`text-3xl ${current.color}`}>
                            {current.icon}
                        </span>

                        <span className="text-xl font-extrabold">
                            {current.name}
                        </span>

                    </Link>

                    <div className="flex flex-wrap justify-center gap-7">

                        <Link to="/" className="text-sm text-gray-400 transition hover:text-white">
                            Nature
                        </Link>

                        <Link to="/technology" className="text-sm text-gray-400 transition hover:text-white">
                            Technology
                        </Link>

                        <Link to="/space" className="text-sm text-gray-400 transition hover:text-white">
                            Space
                        </Link>

                    </div>

                    <div className="flex gap-5 text-gray-400">

                        <a href="#" aria-label="Instagram" className="transition hover:text-white">
                            <Instagram size={19} />
                        </a>

                        <a href="#" aria-label="Github" className="transition hover:text-white">
                            <Github size={19} />
                        </a>

                        <a href="#top" aria-label="Back to top" className="transition hover:text-white">
                            <ArrowUpRight size={19} />
                        </a>

                    </div>

                </div>

                <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center md:flex-row">

                    <p className="text-xs text-gray-500">
                        © 2026 {current.name}. All rights reserved.
                    </p>

                    <p className="text-[10px] text-gray-500">
                        Created by Alireza Movahedian
                    </p>

                </div>

            </div>

        </footer>

    )
}