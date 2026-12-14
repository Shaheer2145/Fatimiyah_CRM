'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, UserRound } from 'lucide-react';
import styles from './heroStyles';

const services = ['Sinovac', 'General Consultation', 'Laboratory', 'X-Ray'];
const consultants = ['Dr. Ahmed Khan', 'Dr. Fatima Ali', 'Dr. Sara Ahmed', 'Dr. Ali Raza'];
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dateLabel = (date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);

function Field({ id, label, value, icon, open, onToggle, children }) {
    return (
        <div className={`${styles.formGroup} relative`}>
            <span id={`${id}-label`} className={styles.label}>{label}</span>
            <button type="button" className="flex min-h-10 w-full min-w-0 font-[family-name:var(--font-poppins)] cursor-pointer items-center gap-3 border-0 bg-transparent text-left text-[clamp(15px,1.2vw,20px)] leading-[1.4] text-[#202020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] max-[768px]:text-[16px]" onClick={onToggle} aria-labelledby={`${id}-label ${id}-value`} aria-expanded={open} aria-controls={`${id}-panel`}>
                <span className="flex flex-none items-center justify-center text-[#d0474f]" aria-hidden="true">{icon}</span>
                <span id={`${id}-value`} className="min-w-0 flex-1 truncate">{value}</span>
                <ChevronDown size={18} strokeWidth={2} className={`flex-none text-[#174c63] transition-transform duration-[180ms] motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <div id={`${id}-panel`} className={`absolute top-[calc(100%+14px)] left-6 z-40 w-[max(calc(100%_-_48px),240px)] max-w-[min(340px,calc(100vw-48px))] rounded-[10px] border border-[#e4edf1] bg-white shadow-[0_12px_35px_rgba(23,76,99,.16)] transition-[opacity,transform,visibility] duration-[180ms] max-[1024px]:left-2 max-[768px]:top-[calc(100%+3px)] max-[768px]:left-0 max-[768px]:w-full max-[768px]:max-w-full motion-reduce:transition-none ${open ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-2 opacity-0'}`} aria-hidden={!open} inert={!open ? true : undefined}>
                {children}
            </div>
        </div>
    );
}

export default function BookingControls({ serviceIcon }) {
    const root = useRef(null);
    const [open, setOpen] = useState(null);
    const [service, setService] = useState(services[0]);
    const [consultant, setConsultant] = useState('');
    const [date, setDate] = useState(null);
    const [month, setMonth] = useState(null);

    useEffect(() => {
        function outside(event) { if (!root.current?.contains(event.target)) setOpen(null); }
        function escape(event) {
            if (event.key === 'Escape' && open) {
                root.current?.querySelector(`[aria-controls="booking-${open}-panel"]`)?.focus();
                setOpen(null);
            }
        }
        document.addEventListener('pointerdown', outside);
        document.addEventListener('keydown', escape);
        return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
    }, [open]);

    function selectAndClose(setValue, value, field) {
        setValue(value);
        root.current?.querySelector(`[aria-controls="booking-${field}-panel"]`)?.focus();
        setOpen(null);
    }

    function toggle(name) {
        if (name === 'date' && open !== 'date') {
            const start = date || new Date();
            setMonth(new Date(start.getFullYear(), start.getMonth(), 1));
        }
        setOpen((current) => current === name ? null : name);
    }

    const firstDay = month ? month.getDay() : 0;
    const days = month ? new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() : 0;
    return (
        <div className={styles.formBox} ref={root}>
            <Field id="booking-service" label="Service Type" value={service} icon={serviceIcon} open={open === 'service'} onToggle={() => toggle('service')}>
                <div className="p-[6px]" role="group" aria-label="Service Type options">
                    {services.map((item) => <button type="button" key={item} className={`flex min-h-[42px] w-full font-[family-name:var(--font-poppins)] cursor-pointer items-center justify-between gap-[10px] rounded-md border-0 px-3 py-[9px] text-left text-[14px] leading-[1.4] hover:bg-[#edf5f8] hover:text-[#174c63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] ${service === item ? 'bg-[#edf5f8] text-[#174c63]' : 'bg-transparent text-[#243d49]'}`} onClick={() => selectAndClose(setService, item, 'service')}><span>{item}</span>{service === item && <Check size={17} aria-hidden="true" />}</button>)}
                </div>
            </Field>
            <span className={styles.line} aria-hidden="true" />
            <Field id="booking-consultant" label="Consultant" value={consultant || 'Select Consultant'} icon={<UserRound size={20} />} open={open === 'consultant'} onToggle={() => toggle('consultant')}>
                <div className="p-[6px]" role="group" aria-label="Consultant options">
                    {consultants.map((item) => <button type="button" key={item} className={`flex min-h-[42px] w-full font-[family-name:var(--font-poppins)] cursor-pointer items-center justify-between gap-[10px] rounded-md border-0 px-3 py-[9px] text-left text-[14px] leading-[1.4] hover:bg-[#edf5f8] hover:text-[#174c63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] ${consultant === item ? 'bg-[#edf5f8] text-[#174c63]' : 'bg-transparent text-[#243d49]'}`} onClick={() => selectAndClose(setConsultant, item, 'consultant')}><span>{item}</span>{consultant === item && <Check size={17} aria-hidden="true" />}</button>)}
                </div>
            </Field>
            <span className={styles.line} aria-hidden="true" />
            <Field id="booking-date" label="Date" value={date ? dateLabel(date) : 'Select Date'} icon={<CalendarDays size={22} />} open={open === 'date'} onToggle={() => toggle('date')}>
                {month && <div className="p-[14px] text-[#174c63]">
                    <div className="mb-3 flex items-center justify-between gap-2 text-[14px]">
                        <button type="button" className="grid h-[34px] w-[34px] font-[family-name:var(--font-poppins)] cursor-pointer place-items-center rounded-md border-0 bg-[#f1f6f8] text-[#174c63] hover:bg-[#dcecf1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63]" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={18} /></button>
                        <strong aria-live="polite">{new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(month)}</strong>
                        <button type="button" className="grid h-[34px] w-[34px] font-[family-name:var(--font-poppins)] cursor-pointer place-items-center rounded-md border-0 bg-[#f1f6f8] text-[#174c63] hover:bg-[#dcecf1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63]" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={18} /></button>
                    </div>
                    <div className="grid grid-cols-7 gap-[3px] text-center">
                        {weekdays.map((day) => <span key={day} className="py-[6px] text-[11px] font-semibold text-[#71828a]">{day}</span>)}
                        {Array.from({ length: firstDay }, (_, index) => <span key={`empty-${index}`} />)}
                        {Array.from({ length: days }, (_, index) => {
                            const candidate = new Date(month.getFullYear(), month.getMonth(), index + 1);
                            const selected = date && candidate.toDateString() === date.toDateString();
                            return <button type="button" key={index} className={`aspect-square w-full font-[family-name:var(--font-poppins)] cursor-pointer rounded-full border-0 text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] ${selected ? 'bg-[#174c63] text-white' : 'bg-transparent text-[#263d48] hover:bg-[#e6f1f5]'}`} aria-label={dateLabel(candidate)} aria-pressed={!!selected} onClick={() => selectAndClose(setDate, candidate, 'date')}>{index + 1}</button>;
                        })}
                    </div>
                </div>}
            </Field>
        </div>
    );
}


