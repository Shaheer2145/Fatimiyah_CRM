'use client';

import { useState } from 'react';
import Button from '../Button';
import HeartbeatIcon from '../HeartbeatIcon';

const inputClassName = 'mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none transition-colors placeholder:text-[#7a858b] focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15';

function getFieldType(field) {
    const type = field.blockType || field.type || 'text';
    if (type === 'number' && /phone|mobile|telephone/i.test(field.label || field.name || '')) return 'tel';
    return ['text', 'email', 'number', 'tel', 'url', 'date'].includes(type) ? type : 'text';
}

function fieldId(field, index) {
    const source = field.name || field.label || `donation-field-${index}`;
    return `donation-${source.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function DonationField({ field, index }) {
    const id = fieldId(field, index);
    const label = field.label?.trim() || field.name?.trim() || 'Information';
    const blockType = field.blockType || field.type;
    const isTextarea = blockType === 'textarea';
    const isWide = isTextarea || /message|point|note/i.test(label);
    const autoComplete = /full.?name|name/i.test(label)
        ? 'name'
        : /email/i.test(label)
            ? 'email'
            : /phone|mobile/i.test(label)
                ? 'tel'
                : undefined;

    return (
        <label htmlFor={id} className={`block text-xs font-medium text-[#40484d] ${isWide ? 'sm:col-span-2' : ''}`}>
            {label}{field.required && <span className="ml-1 text-[#d0474f]" aria-hidden="true">*</span>}
            {isTextarea ? (
                <textarea
                    id={id}
                    name={field.name || id}
                    required={Boolean(field.required)}
                    rows={3}
                    placeholder={field.defaultValue || ''}
                    className={`${inputClassName} resize-y`}
                />
            ) : (
                <input
                    id={id}
                    name={field.name || id}
                    type={getFieldType(field)}
                    required={Boolean(field.required)}
                    autoComplete={autoComplete}
                    min={getFieldType(field) === 'number' ? 1 : undefined}
                    placeholder={field.defaultValue || ''}
                    className={inputClassName}
                />
            )}
        </label>
    );
}

export default function DonationForm({ form, submitLabel, eyebrow, title, description }) {
    const [submitted, setSubmitted] = useState(false);
    const fields = Array.isArray(form?.fields) ? form.fields : [];
    const buttonLabel = submitLabel?.trim() || form?.submitButtonLabel?.trim() || form?.submitButtonText?.trim() || 'Submit';

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <section className="bg-[#fbfbfb] px-5 py-16 sm:px-8 sm:py-20 lg:px-16" aria-labelledby="donation-form-heading">
            <div className="mx-auto max-w-[1180px]">
                <header className="mb-7 text-center">
                    {eyebrow && <p className="inline-flex items-center text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">{eyebrow}<HeartbeatIcon className="h-3 w-8 shrink-0" /></p>}
                    {title && <h2 id="donation-form-heading" className="mt-2 text-2xl font-semibold text-[#2b2b2b] sm:text-3xl">{title}</h2>}
                    {description && <p className="mt-2 text-sm text-[#555] sm:text-base">{description}</p>}
                </header>
                <form onSubmit={handleSubmit} className="mx-auto max-w-[820px] rounded-xl border border-[#edf0f2] bg-white p-5 shadow-[0_8px_28px_rgba(23,76,99,.06)] sm:p-8">
                    {fields.length > 0 ? (
                        <div className="grid gap-4 sm:grid-cols-2">
                            {fields.map((field, index) => <DonationField key={field.id || field.name || index} field={field} index={index} />)}
                        </div>
                    ) : (
                        <p className="rounded-md bg-[#f7f9fa] px-4 py-3 text-sm text-[#59666d]">Donation form fields are temporarily unavailable.</p>
                    )}
                    {submitted && <p role="status" className="mt-4 rounded-md bg-[#fff6e8] px-4 py-3 text-sm text-[#735315]">Your details have not been submitted. Online donation processing is not connected yet; please contact the donation team for assistance.</p>}
                    <Button type="submit" variant="accent" className="mt-5 min-h-12 min-w-28" disabled={fields.length === 0}>{buttonLabel}</Button>
                </form>
            </div>
        </section>
    );
}
