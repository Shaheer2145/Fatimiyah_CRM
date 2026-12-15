'use client';

import { useState } from 'react';
import Button from '../Button';

const amounts = ['500', '1000', '5000', 'Other'];

export default function DonationForm() {
    const [frequency, setFrequency] = useState('One-time');
    const [amount, setAmount] = useState('500');
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <section className="bg-[#fbfbfb] px-5 py-14 sm:px-8 sm:py-16 lg:px-16" aria-labelledby="donation-form-heading">
            <div className="mx-auto max-w-[1180px]">
                <header className="mb-7 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#d0474f]">One Donation - One Life</p>
                    <h2 id="donation-form-heading" className="mt-2 text-2xl font-semibold text-[#2b2b2b] sm:text-3xl">Make a Secure Online Donation</h2>
                    <p className="mt-2 text-sm text-[#555] sm:text-base">Your contribution helps Fatimiyah Hospital provide affordable and accessible healthcare to those in need.</p>
                </header>
                <form onSubmit={handleSubmit} className="mx-auto max-w-[820px] rounded-xl border border-[#edf0f2] bg-white p-5 shadow-[0_8px_28px_rgba(23,76,99,.06)] sm:p-8">
                    <div className="mb-6 flex flex-wrap justify-center gap-2" aria-label="Donation frequency">
                        {['One-time', 'Monthly', 'General Donation', 'Other'].map((option) => <button key={option} type="button" onClick={() => setFrequency(option)} aria-pressed={frequency === option} className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] ${frequency === option ? 'border-[#174c63] bg-[#174c63] text-white' : 'border-[#dce3e7] bg-white text-[#40484d] hover:border-[#174c63]'}`}>{option}</button>)}
                    </div>
                    <div className="mb-6 flex items-center justify-center gap-3 text-xs font-medium text-[#6b7880]" aria-label="Donation form progress">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#174c63] text-white" aria-current="step">1</span><span className="h-px w-10 bg-[#dce3e7]" /><span className="grid h-7 w-7 place-items-center rounded-full border border-[#dce3e7]">2</span>
                    </div>
                    <fieldset className="m-0 min-w-0 border-0 p-0">
                        <legend className="mb-3 text-sm font-semibold text-[#2b2b2b]">Choose a donation amount</legend>
                        <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {amounts.map((value) => <button type="button" key={value} onClick={() => setAmount(value)} aria-pressed={amount === value} className={`rounded-md border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174c63] ${amount === value ? 'border-[#d0474f] bg-[#fff4f4] text-[#c83d48]' : 'border-[#dce3e7] text-[#40484d] hover:border-[#174c63]'}`}>{value === 'Other' ? 'Other Amount' : `PKR ${value}`}</button>)}
                        </div>
                    </fieldset>
                    {amount === 'Other' && <label className="mb-5 block text-sm font-medium text-[#40484d]">Your amount (PKR)<input required min="1" type="number" className="mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" /></label>}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="text-xs font-medium text-[#40484d]">Full Name<input required autoComplete="name" className="mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" placeholder="Enter your full name" /></label>
                        <label className="text-xs font-medium text-[#40484d]">Email Address<input required type="email" autoComplete="email" className="mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" placeholder="Enter your email address" /></label>
                        <label className="text-xs font-medium text-[#40484d]">Phone Number<input required type="tel" autoComplete="tel" className="mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" placeholder="+92 3XX XXXXXXX" /></label>
                        <label className="text-xs font-medium text-[#40484d]">CNIC Number <span className="font-normal text-[#7a858b]">(optional)</span><input className="mt-2 w-full rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" placeholder="XXXXX-XXXXXXX-X" /></label>
                    </div>
                    <label className="mt-4 block text-xs font-medium text-[#40484d]">Additional Note <span className="font-normal text-[#7a858b]">(optional)</span><textarea rows="3" className="mt-2 w-full resize-y rounded-md border border-[#dce3e7] px-3 py-2.5 text-sm font-normal outline-none focus:border-[#174c63] focus:ring-2 focus:ring-[#174c63]/15" placeholder="Any specific instructions or prayers?" /></label>
                    {submitted && <p role="status" className="mt-4 rounded-md bg-[#eff8f2] px-4 py-3 text-sm text-[#24633d]">Thank you. Your donation details are ready. Online payment processing will be connected soon.</p>}
                    <Button type="submit" variant="accent" className="mt-5 min-h-12 min-w-28">Continue</Button>
                </form>
            </div>
        </section>
    );
}
