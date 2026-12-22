'use client';

import { ArrowUpRight, MapPin, Clock3 } from 'lucide-react';
import SiteImage from '../SiteImage';
import Button from '../Button';

export default function DoctorCard({ doctor, onViewProfile }) {
    const services = doctor.services?.length ? doctor.services : [doctor.specialty].filter(Boolean);
    const schedule = doctor.schedule?.slice(0, 2) || [];
    const appointmentMessage = encodeURIComponent(`Hello Fatimiyah Hospital, I would like to book an appointment with ${doctor.name}.`);
    const appointmentLink = `https://wa.me/9221111012014?text=${appointmentMessage}`;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_rgba(19,58,75,0.09)] transition-[transform,box-shadow] duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(19,58,75,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
            <div className="relative aspect-[2.14/1] overflow-hidden bg-[#d9e7ec]">
                <SiteImage
                    src={doctor.image}
                    alt={doctor.profileImageAlt || `${doctor.name} portrait`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain object-bottom transition-transform duration-300 ease-in-out group-hover:scale-[1.025] motion-reduce:transition-none"
                />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-base font-bold leading-6 text-[#174c63]">{doctor.name}</h3>
                {doctor.title && <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#65727e]">{doctor.title}</p>}

                {services.length > 0 && (
                    <ul className="mt-3 flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg bg-[#f6f8f9] px-3 py-2" aria-label="Services and specialties">
                        {services.slice(0, 3).map((service) => (
                            <li key={service} className="text-[11px] font-semibold leading-4 text-[#174c63]">{service}{services.indexOf(service) < Math.min(services.length, 3) - 1 ? ' ·' : ''}</li>
                        ))}
                    </ul>
                )}

                <div className="mt-3 min-h-[44px] space-y-1.5 text-xs leading-5 text-[#30363b]">
                    {schedule.length ? schedule.map((slot, index) => (
                        <p key={`${slot.days}-${slot.time}-${index}`} className="flex gap-1.5">
                            {index === 0 ? <Clock3 className="mt-1 size-3.5 shrink-0 text-[#174c63]" aria-hidden="true" /> : <MapPin className="mt-1 size-3.5 shrink-0 text-[#174c63]" aria-hidden="true" />}
                            <span>{[slot.cardDays || slot.days, slot.time].filter(Boolean).join(': ')}{slot.clinic ? ` (${slot.clinic})` : ''}</span>
                        </p>
                    )) : <p className="text-[#65727e]">Contact the hospital for current consultation timings.</p>}
                </div>

                {doctor.notice && <p className="mt-2 text-xs leading-5 text-[#d0474f]">{doctor.notice}</p>}

                <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4">
                    <Button type="button" variant="secondary" onClick={() => onViewProfile(doctor)} aria-label={`View ${doctor.name}'s profile`} className="!min-h-11 !rounded-md !px-2 !text-xs sm:!text-sm">
                        View Profile <ArrowUpRight size={14} aria-hidden="true" />
                    </Button>
                    <Button href={appointmentLink} target="_blank" rel="noreferrer" aria-label={`Book an appointment with ${doctor.name} on WhatsApp`} className="!min-h-11 !rounded-md !border-[#09b200] !bg-[#09b200] !px-2 !text-xs hover:!border-[#078f00] hover:!bg-[#078f00] sm:!text-sm">
                        Book Appointment
                    </Button>
                </div>
            </div>
        </article>
    );
}
