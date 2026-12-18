import CareerSectionHeading from './CareersPage/CareerSectionHeading';

export default function NumberedStepsSection({ eyebrow, title, steps, id, connectors = false, connectorStyle = 'dashed', background = 'bg-[#f5f8fb]', layout = 'timeline', align = 'center', itemAlign = 'center', spacing = 'py-16 sm:py-20 lg:py-24', horizontalPadding = 'px-5 sm:px-8 lg:px-16', className = '', containerClassName = 'mx-auto max-w-[1792px]', headingClassName }) {
    return (
        <section className={`${background} ${horizontalPadding} ${spacing} ${className}`} aria-labelledby={id}>
            <div className={containerClassName}>
                <CareerSectionHeading eyebrow={eyebrow} title={title} id={id} align={align} titleClassName={headingClassName} />
                <ol className={`relative mt-10 grid gap-3 sm:grid-cols-2 ${steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} ${layout === 'cards' ? 'lg:gap-4' : 'lg:gap-6'}`}>
                    {steps.map((step, index) => (
                        <li className={layout === 'cards' ? 'flex min-w-0 flex-col items-start rounded-lg border border-[#e4e9ed] bg-white p-4 text-left shadow-[0_3px_12px_rgba(23,76,99,.04)]' : `relative flex min-w-0 flex-col ${itemAlign === 'start' ? 'items-start text-left' : 'items-center text-center'}`} key={step.title}>
                            {layout === 'timeline' && connectors && index < steps.length - 1 && connectorStyle === 'solid' && <span aria-hidden="true" className={`absolute top-5 hidden h-px bg-[#d8e2e7] lg:block ${itemAlign === 'start' ? 'left-10 -right-6' : 'left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)]'}`} />}
                            {layout === 'timeline' && connectors && index < steps.length - 1 && connectorStyle === 'dashed' && <span aria-hidden="true" className="absolute left-[calc(50%+2.25rem)] right-[calc(-50%+2.25rem)] top-0 hidden h-10 items-center overflow-hidden whitespace-nowrap text-[18px] font-bold leading-none tracking-[2px] text-[#b5c5cf] lg:flex">- - - - - - - - - - - - - - - - - - - - - - - - - - - -</span>}
                            {layout === 'cards' ? (
                                <div className="flex w-full items-center justify-between">
                                    <span className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-[#d0474f] font-[family-name:var(--font-inter)] text-xs font-bold text-white">{index + 1}</span>
                                    <span className="text-xs font-semibold uppercase tracking-[.08em] text-[#d0474f]">Step</span>
                                </div>
                            ) : (
                                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-[#174c63] font-[family-name:var(--font-inter)] text-base font-bold text-white shadow-[0_2px_8px_#174c6325]">{index + 1}</span>
                            )}
                            <h3 className={`${layout === 'cards' ? 'mt-2 text-2xl' : 'mt-4 text-base'} font-semibold leading-snug text-[#2b2b2b]`}>{step.title}</h3>
                            {step.description && <p className={`${layout === 'cards' ? 'mt-1 text-xs leading-[1.45]' : 'mt-2 max-w-[260px] text-sm leading-5'} text-[#555]`}>{step.description}</p>}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
