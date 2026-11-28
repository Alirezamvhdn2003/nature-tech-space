import Navbar from './Navbar'
import Footer from './Footer'
import Hero from './Hero'
import SectionTitle from './SectionTitle'
import ImageCard from './ImageCard'
import StatCard from './StatCard'
import Reveal from './Reveal'

export default function PageLayout({ data }) {

    return (

        <div id="top" className={`min-h-screen ${data.background}`}>

            {/* Navbar */}
            <Navbar theme={data.theme} />

            <main>

                {/* Hero */}
                <Hero data={data} />

                {/* About Section */}
                <section
                    id="about"
                    className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2"
                >

                    <Reveal>

                        <span className={`text-xs font-bold tracking-[3px] ${data.accent}`}>
                            {data.aboutEyebrow}
                        </span>

                        <h2 className="mt-5 text-4xl leading-tight font-extrabold text-white md:text-5xl">
                            {data.aboutTitle}
                        </h2>

                        <p className="mt-6 max-w-lg text-sm leading-8 text-gray-400">
                            {data.aboutDescription}
                        </p>

                    </Reveal>

                    <Reveal>

                        <div className="group h-[280px] overflow-hidden rounded-3xl border border-white/10 md:h-[360px]">

                            <img
                                src={data.banner}
                                alt={data.aboutTitle}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                            />

                        </div>

                    </Reveal>

                </section>


                {/* Discover Section */}
                <section
                    id="discover"
                    className="mx-auto max-w-7xl px-6 py-20"
                >

                    <SectionTitle
                        eyebrow={data.sectionEyebrow}
                        title={data.sectionTitle}
                        number={`${data.number}`}
                        color={data.accent}
                    />

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                        {data.cards.map((item, index) => (

                            <ImageCard
                                key={index}
                                item={item}
                                accent={data.accent}
                            />

                        ))}

                    </div>

                </section>


                {/* Quote Section */}
                <section className="border-y border-white/10 bg-white/[0.03] px-6 py-28 text-center">

                    <Reveal>

                        <span className={`text-xs font-bold tracking-[3px] ${data.accent}`}>
                            {data.quoteEyebrow}
                        </span>

                        <h2 className="mx-auto mt-8 max-w-4xl text-3xl leading-relaxed font-extrabold text-white md:text-5xl">
                            {data.quote}
                        </h2>

                        <p className={`mt-8 text-xs font-bold tracking-[3px] ${data.accent}`}>
                            {data.quoteFooter}
                        </p>

                    </Reveal>

                </section>


                {/* Statistics */}
                <section className="mx-auto max-w-7xl px-6 py-24">

                    <SectionTitle
                        eyebrow="DID YOU KNOW?"
                        title="Interesting Facts"
                        number="FACTS / 03"
                        color={data.accent}
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                        {data.stats.map((item, index) => (

                            <StatCard
                                key={index}
                                item={item}
                                accent={data.accent}
                            />

                        ))}

                    </div>

                </section>

            </main>

            {/* Footer */}
            <Footer theme={data.theme} />

        </div>

    )
}