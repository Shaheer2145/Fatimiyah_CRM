import CareerSectionHeading from './CareersPage/CareerSectionHeading';

export default function NumberedStepsSection({ eyebrow, title, steps, id, connectors = false, background = 'bg-[#f5f8fb]' }) {
    return (
        <section className={`${background} px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24`} aria-labelledby={id}>
            <div className="mx-auto max-w-[1792px]">
                <CareerSectionHeading eyebrow={eyebrow} title={title} id={id} />
                <ol className={`relative mt-12 grid gap-8 sm:grid-cols-2 ${steps.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'} lg:gap-6`}>
                    {steps.map((step, index) => (
                        <li className="relative flex min-w-0 flex-col items-center text-center" key={step.title}>
                            {connectors && index < steps.length - 1 && <span aria-hidden="true" className="absolute left-[calc(50%+2.25rem)] right-[calc(-50%+2.25rem)] top-0 hidden h-10 items-center overflow-hidden whitespace-nowrap text-[18px] font-bold leading-none tracking-[2px] text-[#b5c5cf] lg:flex">- - - - - - - - - - - - - - - - - - - - - - - - - - - -</span>}
                            <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-[#174c63] font-[family-name:var(--font-inter)] text-base font-bold text-white shadow-[0_2px_8px_#174c6325]">{index + 1}</span>
                            <h3 className="mt-4 text-base font-semibold leading-snug text-[#2b2b2b]">{step.title}</h3>
                            <p className="mt-2 max-w-[260px] text-sm leading-5 text-[#555]">{step.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
