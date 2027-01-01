'use client';

import { useState } from 'react';
import Image from '../SiteImage';
import HeartbeatIcon from '../HeartbeatIcon';
import Button from '../Button';

function fieldKey(field) {
    return field.blockName || field.name || field.id;
}

function usableAlt(value) {
    return value && !/image$/i.test(value.trim())
        ? value
        : 'Contact the Fatimiyah Hospital care team';
}

export default function ContactUs({ form, eyebrow, title, description, cover }) {
    const fields = Array.isArray(form?.fields) ? form.fields : [];
    const [formData, setFormData] = useState(() => Object.fromEntries(
        fields.map((field) => [fieldKey(field), '']),
    ));
    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        setError('Online message delivery is not configured yet. Please contact the hospital by phone or email.');
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    return <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24" aria-labelledby="contact-inquiry-heading">
        <div className="mx-auto grid w-full max-w-[1792px] grid-cols-1 items-stretch gap-6 min-[901px]:grid-cols-[1.15fr_1fr] min-[901px]:gap-7">
            <div className="flex min-w-0 flex-col justify-center rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_10px_30px_#0000000d] sm:p-8 lg:p-9">
                {eyebrow && <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-[#d0474f] sm:text-base">
                    {eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" />
                </p>}
                {title && <h2 id="contact-inquiry-heading" className="mb-2.5 text-2xl font-semibold leading-tight tracking-tight text-[#0f172a] sm:text-3xl">{title}</h2>}
                {description && <p className="mb-6 max-w-[540px] text-sm leading-6 text-slate-600">{description}</p>}

                {fields.length > 0 ? <form onSubmit={handleSubmit} className="min-w-0">
                    <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                        {fields.map((field) => {
                            const name = fieldKey(field);
                            if (!name || !field.label) return null;
                            const isTextarea = field.blockType === 'textarea';
                            const inputType = field.blockType === 'email'
                                ? 'email'
                                : /phone|mobile/i.test(name)
                                    ? 'tel'
                                    : 'text';
                            const fieldClass = 'h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#174c63] focus-visible:ring-2 focus-visible:ring-[#174c63]/20';

                            return <div key={field.id || name} className={`flex min-w-0 flex-col ${isTextarea ? 'sm:col-span-2' : ''}`}>
                                <label htmlFor={`contact-${name}`} className="mb-1.5 text-sm font-medium text-slate-800">
                                    {field.label}{field.required && <span aria-hidden="true" className="ml-1 text-[#d0474f]">*</span>}
                                </label>
                                {isTextarea ? <textarea
                                    id={`contact-${name}`}
                                    name={name}
                                    value={formData[name] ?? ''}
                                    onChange={handleChange}
                                    placeholder={field.placeholder || field.label}
                                    required={Boolean(field.required)}
                                    rows={5}
                                    className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#174c63] focus-visible:ring-2 focus-visible:ring-[#174c63]/20"
                                /> : <input
                                    id={`contact-${name}`}
                                    name={name}
                                    type={inputType}
                                    value={formData[name] ?? ''}
                                    onChange={handleChange}
                                    placeholder={field.placeholder || field.label}
                                    required={Boolean(field.required)}
                                    autoComplete={/fullname|full-name/i.test(name) ? 'name' : inputType === 'email' ? 'email' : inputType === 'tel' ? 'tel' : undefined}
                                    className={fieldClass}
                                />}
                            </div>;
                        })}
                    </div>

                    {error && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800">{error}</p>}
                    <Button type="submit" variant="accent" className="mt-5 w-full cursor-pointer sm:w-fit">
                        {form.submitButtonLabel || 'Send Message'}
                    </Button>
                </form> : <p role="status" className="text-sm text-slate-600">The contact form is currently unavailable.</p>}
            </div>

            {cover?.url && <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-slate-100 sm:min-h-[380px] lg:min-h-[480px]">
                <Image
                    src={cover.url}
                    alt={usableAlt(cover.alt)}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover object-top"
                />
            </div>}
        </div>
    </section>;
}
