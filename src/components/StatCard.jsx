import Reveal from './Reveal'

export default function StatCard({ item, accent }) {

    return (

        <Reveal>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center transition duration-300 hover:-translate-y-2 hover:bg-white/[0.07]">

                <strong className={`block text-4xl font-extrabold md:text-5xl ${accent}`}>
                    {item.value}
                </strong>

                <span className="mt-4 block text-xs text-gray-400">
                    {item.label}
                </span>

            </div>

        </Reveal>

    )
}