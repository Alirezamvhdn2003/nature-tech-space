import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ImageCard({ item, accent }) {

    return (

        <Reveal className="h-full">

            <article className="group relative h-[410px] overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">

                <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

                <div className="absolute right-6 bottom-7 left-6 text-white">

                    <span className={`text-[10px] font-bold tracking-widest ${accent}`}>
                        {item.category}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold">
                        {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-gray-300">
                        {item.description}
                    </p>

                    <a
                        href="#about"
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold transition group-hover:gap-4"
                    >
                        Discover
                        <ArrowUpRight size={16} />
                    </a>

                </div>

            </article>

        </Reveal>

    )
}