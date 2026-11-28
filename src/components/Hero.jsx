import { ArrowRight, Play } from 'lucide-react'
import Reveal from './Reveal'

export default function Hero({ data }) {

    return (

        <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#080d18]">

            {/* Background Image */}
            <img
                src={data.image}
                alt={data.imageAlt}
                className="hero-image absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28">

                <Reveal>

                    <span className={`mb-7 inline-block text-xs font-bold tracking-[4px] ${data.accent}`}>
                        {data.eyebrow}
                    </span>

                    <h1 className="max-w-3xl text-5xl leading-tight font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl">

                        {data.title}

                        <br />

                        <span className={data.accent}>
                            {data.highlight}
                        </span>

                    </h1>

                    <p className="mt-7 max-w-lg text-sm leading-8 text-gray-300 md:text-base">
                        {data.description}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">

                        <a
                            href="#discover"
                            className={`flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 ${data.buttonColor}`}
                        >
                            {data.buttonText}
                            <ArrowRight size={18} />
                        </a>

                        <a
                            href="#about"
                            className="flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                        >
                            <Play size={15} />
                            Learn More
                        </a>

                    </div>

                </Reveal>

            </div>

            <div className="absolute right-8 bottom-8 left-8 flex justify-between text-[10px] tracking-widest text-white/70 md:right-20 md:left-20">
                <span>{data.number}</span>
                <span>{data.caption}</span>
            </div>

        </section>

    )
}