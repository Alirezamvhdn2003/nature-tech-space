import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title, number, color }) {

    return (

        <Reveal>

            <div className="mb-10 flex items-end justify-between">

                <div>

                    <span className={`mb-3 block text-[11px] font-bold tracking-[3px] ${color}`}>
                        {eyebrow}
                    </span>

                    <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                        {title}
                    </h2>

                </div>

                <span className="hidden text-xs text-gray-500 sm:block">
                    {number}
                </span>

            </div>

        </Reveal>

    )
}