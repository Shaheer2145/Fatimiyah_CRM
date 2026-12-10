'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, UserRound } from 'lucide-react';
import styles from './Hero.module.css';
import ui from './BookingControls.module.css';

const services = ['Sinovac', 'General Consultation', 'Laboratory', 'X-Ray'];
const consultants = ['Dr. Ahmed Khan', 'Dr. Fatima Ali', 'Dr. Sara Ahmed', 'Dr. Ali Raza'];
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dateLabel = (date) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);

function Field({ id, label, value, icon, open, onToggle, children }) {
    return (
        <div className={`${styles.formGroup} ${ui.field}`}>
            <span id={`${id}-label`} className={styles.label}>{label}</span>
            <button type="button" className={ui.trigger} onClick={onToggle} aria-labelledby={`${id}-label ${id}-value`} aria-expanded={open} aria-controls={`${id}-panel`}>
                <span className={ui.icon} aria-hidden="true">{icon}</span>
                <span id={`${id}-value`} className={ui.value}>{value}</span>
                <ChevronDown size={18} strokeWidth={2} className={`${ui.chevron} ${open ? ui.chevronOpen : ''}`} aria-hidden="true" />
            </button>
            <div id={`${id}-panel`} className={`${ui.panel} ${open ? ui.panelOpen : ''}`} aria-hidden={!open} inert={!open ? true : undefined}>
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
                <div className={ui.options} role="group" aria-label="Service Type options">
                    {services.map((item) => <button type="button" key={item} className={`${ui.option} ${service === item ? ui.selectedOption : ''}`} onClick={() => selectAndClose(setService, item, 'service')}><span>{item}</span>{service === item && <Check size={17} aria-hidden="true" />}</button>)}
                </div>
            </Field>
            <span className={styles.line} aria-hidden="true" />
            <Field id="booking-consultant" label="Consultant" value={consultant || 'Select Consultant'} icon={<UserRound size={20} />} open={open === 'consultant'} onToggle={() => toggle('consultant')}>
                <div className={ui.options} role="group" aria-label="Consultant options">
                    {consultants.map((item) => <button type="button" key={item} className={`${ui.option} ${consultant === item ? ui.selectedOption : ''}`} onClick={() => selectAndClose(setConsultant, item, 'consultant')}><span>{item}</span>{consultant === item && <Check size={17} aria-hidden="true" />}</button>)}
                </div>
            </Field>
            <span className={styles.line} aria-hidden="true" />
            <Field id="booking-date" label="Date" value={date ? dateLabel(date) : 'Select Date'} icon={<CalendarDays size={22} />} open={open === 'date'} onToggle={() => toggle('date')}>
                {month && <div className={ui.calendar}>
                    <div className={ui.calendarHeader}>
                        <button type="button" className={ui.monthButton} aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={18} /></button>
                        <strong aria-live="polite">{new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(month)}</strong>
                        <button type="button" className={ui.monthButton} aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={18} /></button>
                    </div>
                    <div className={ui.grid}>
                        {weekdays.map((day) => <span key={day} className={ui.weekday}>{day}</span>)}
                        {Array.from({ length: firstDay }, (_, index) => <span key={`empty-${index}`} />)}
                        {Array.from({ length: days }, (_, index) => {
                            const candidate = new Date(month.getFullYear(), month.getMonth(), index + 1);
                            const selected = date && candidate.toDateString() === date.toDateString();
                            return <button type="button" key={index} className={`${ui.day} ${selected ? ui.selectedDay : ''}`} aria-label={dateLabel(candidate)} aria-pressed={!!selected} onClick={() => selectAndClose(setDate, candidate, 'date')}>{index + 1}</button>;
                        })}
                    </div>
                </div>}
            </Field>
        </div>
    );
}
