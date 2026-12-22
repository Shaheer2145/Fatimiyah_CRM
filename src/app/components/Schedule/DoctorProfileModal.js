'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MapPin, Star, X } from 'lucide-react';
import SiteImage from '../SiteImage';
import Button from '../Button';

function asList(value) {
    if (Array.isArray(value)) return value.map((item) => typeof item === 'string' ? item : item?.title || item?.name || '').filter(Boolean);
    if (typeof value === 'string') return value.split(/\n|;|•/).map((item) => item.trim()).filter(Boolean);
    return [];
}

export default function DoctorProfileModal({ doctor, onClose }) {
    const [isVisible, setIsVisible] = useState(false);
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);
    const returnFocusRef = useRef(null);
    const closeTimerRef = useRef(null);
    const closeWithTransition = useCallback(() => {
        setIsVisible(false);
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = window.setTimeout(onClose, 240);
    }, [onClose]);

    useEffect(() => {
        if (!doctor) return undefined;
        returnFocusRef.current = document.activeElement;
        document.documentElement.classList.add('overflow-hidden', 'overscroll-none');
        document.body.classList.add('overflow-hidden', 'overscroll-none');
        const frame = window.requestAnimationFrame(() => setIsVisible(true));
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeWithTransition();
                return;
            }
            if (event.key !== 'Tab' || !dialogRef.current) return;
            const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')];
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            window.cancelAnimationFrame(frame);
            document.removeEventListener('keydown', handleKeyDown);
            document.documentElement.classList.remove('overflow-hidden', 'overscroll-none');
            document.body.classList.remove('overflow-hidden', 'overscroll-none');
            window.clearTimeout(closeTimerRef.current);
            returnFocusRef.current?.focus?.();
        };
    }, [doctor, closeWithTransition]);

    if (!doctor) return null;

    const qualifications = asList(doctor.qualifications || doctor.qualification || doctor.title);
    const experience = asList(doctor.experience);
    const services = doctor.services?.length ? doctor.services : [doctor.specialty].filter(Boolean);
    const reviews = Array.isArray(doctor.reviews) ? doctor.reviews : [];
    const rating = doctor.rating;
    const reviewCount = doctor.reviewCount;
    const schedule = (doctor.schedule || []).flatMap((slot) => {
        const days = Array.isArray(slot.days) ? slot.days : [slot.days].filter(Boolean);
        return days.map((day) => ({ ...slot, days: day }));
    });
    const appointmentMessage = encodeURIComponent(`Hello Fatimiyah Hospital, I would like to book an appointment with ${doctor.name}.`);

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/55 p-3 transition-opacity duration-200 sm:p-6 motion-reduce:transition-none ${isVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeWithTransition();
            }}
            aria-hidden={!isVisible}
        >
            <section
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="doctor-profile-title"
                className={`relative my-auto w-[88vw] max-w-[1588px] overflow-hidden rounded-2xl border border-[#dbe4e9] bg-white shadow-2xl transition-[transform,opacity] duration-200 motion-reduce:transition-none sm:rounded-[22px] ${isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-[0.99] opacity-0'}`}
            >
                <button ref={closeButtonRef} type="button" onClick={closeWithTransition} aria-label="Close doctor profile" className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-[#174c63] text-white transition-colors hover:bg-[#123d50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d0474f] sm:right-6 sm:top-6">
                    <X size={22} aria-hidden="true" />
                </button>

                <div className="grid max-h-[92vh] overflow-y-auto md:grid-cols-[minmax(250px,0.5fr)_1fr] md:gap-0">
                    <div className="flex items-start justify-center p-4 sm:p-5">
                        <div className="relative aspect-[45/58] w-full max-w-[450px] overflow-hidden rounded-lg bg-[#d9e7ec]">
                            <SiteImage src={doctor.image} alt={doctor.profileImageAlt || `${doctor.name} portrait`} fill sizes="(max-width: 767px) 100vw, 30vw" className="object-contain object-bottom" />
                        </div>
                    </div>

                    <div className="space-y-5 p-5 sm:space-y-6 sm:p-7 lg:p-9">
                        <header className="rounded-2xl border border-[#dbe4e9] bg-[#f7f9fa] p-5 pr-14 sm:p-6 sm:pr-16">
                            <h2 id="doctor-profile-title" className="text-2xl font-bold leading-tight text-[#174c63] sm:text-[30px]">{doctor.name}</h2>
                            {doctor.title && <p className="mt-2 text-sm font-medium leading-6 text-[#65727e] sm:text-base">{doctor.title}</p>}
                            {services.length > 0 && <ul className="mt-3 flex flex-wrap gap-2" aria-label="Services and specialties">{services.map((service) => <li key={service} className="rounded-full bg-[#e7f2f5] px-3 py-1 text-xs font-semibold text-[#174c63]">{service}</li>)}</ul>}
                        </header>

                        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                            <section aria-labelledby="doctor-qualifications-title">
                                <h3 id="doctor-qualifications-title" className="text-base font-bold text-[#292929]">Qualifications</h3>
                                {qualifications.length > 0 ? <ul className="mt-2 space-y-2 text-sm leading-6 text-[#30363b]">{qualifications.map((item, index) => <li key={`${item}-${index}`}>• {item}</li>)}</ul> : <p className="mt-2 text-sm leading-6 text-[#65727e]">Qualification details will be updated soon.</p>}
                            </section>
                            <section aria-labelledby="doctor-experience-title">
                                <h3 id="doctor-experience-title" className="text-base font-bold text-[#292929]">Professional Experience</h3>
                                {experience.length > 0 ? <ul className="mt-2 space-y-2 text-sm leading-6 text-[#30363b]">{experience.map((item, index) => <li key={`${item}-${index}`}>• {item}</li>)}</ul> : <p className="mt-2 text-sm leading-6 text-[#65727e]">For experience details, please contact the hospital.</p>}
                            </section>
                        </div>

                        <section className="rounded-2xl border border-[#dbe4e9] bg-[#f7f9fa] p-4 sm:p-5" aria-labelledby="doctor-availability-title">
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <h3 id="doctor-availability-title" className="text-base font-bold text-[#151d2b]">Availability</h3>
                                <span className="rounded-full bg-[#e5efff] px-3 py-1.5 text-xs font-bold text-[#174c63]">Consultation Timings</span>
                            </div>
                            {schedule.length ? <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">{schedule.map((slot, index) => <div key={`${slot.days}-${slot.time}-${index}`} className="min-h-[92px] rounded-xl border border-[#dbe4e9] bg-white p-3"><p className="text-sm font-bold text-[#151d2b]">{slot.days || 'By appointment'}</p><p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-[#65727e]"><MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />{slot.clinic || slot.location || 'Fatimiyah Hospital'}</p><p className="mt-1 text-xs font-semibold text-[#00a9b4]">{slot.time || 'Please confirm timing'}</p></div>)}</div> : <p className="text-sm leading-6 text-[#65727e]">Please contact the hospital to confirm current consultation timings.</p>}
                        </section>

                        <Button href={`https://wa.me/9221111012014?text=${appointmentMessage}`} target="_blank" rel="noreferrer" aria-label={`Book an appointment with ${doctor.name} on WhatsApp`} className="!min-h-[50px] w-full !rounded-lg !border-[#09b200] !bg-[#09b200] px-6 py-3 !text-sm hover:!border-[#078f00] hover:!bg-[#078f00] focus-visible:!outline-[#174c63] sm:w-[255px]">Book Appointment</Button>

                        <section aria-labelledby="doctor-reviews-title">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <h3 id="doctor-reviews-title" className="text-base font-bold text-[#151d2b]">Patient Reviews</h3>
                                {rating && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5efff] px-3 py-1.5 text-xs font-bold text-[#174c63]"><Star size={14} className="fill-[#ffb22e] text-[#ffb22e]" aria-hidden="true" />{rating}{reviewCount ? ` (${reviewCount} reviews)` : ''}</span>}
                            </div>
                            {reviews.length ? <ul className="grid gap-2.5 md:grid-cols-3">{reviews.slice(0, 3).map((review, index) => <li key={review.id || index} className="rounded-xl border border-[#dbe4e9] bg-white p-4 text-sm leading-6 text-[#30363b]"><p>{review.comment || review.text || review.title}</p>{(review.author || review.name) && <p className="mt-2 font-semibold text-[#65727e]">– {review.author || review.name}</p>}</li>)}</ul> : <p className="rounded-xl border border-[#dbe4e9] bg-white p-4 text-sm leading-6 text-[#65727e]">Patient feedback will be added here when available.</p>}
                        </section>
                    </div>
                </div>
            </section>
        </div>
    );
}
