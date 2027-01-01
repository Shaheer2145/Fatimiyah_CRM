'use client';

import { useState } from 'react';
import Image from '../SiteImage';

export default function VisitorInfoCard({ card }) {
    const [iconFailed, setIconFailed] = useState(false);

    return <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
        {card.icon?.url && !iconFailed && <Image
            src={card.icon.url}
            alt=""
            width={48}
            height={48}
            className="mb-5 h-12 w-12 object-contain"
            onError={() => setIconFailed(true)}
        />}
        <h3 className="mb-2 text-base font-semibold text-slate-900 sm:text-lg">{card.title}</h3>
        {card.timing && <p className="mb-1 text-sm font-semibold text-[#d0474f]">{card.timing}</p>}
        {card.description && <p className="text-sm leading-6 text-slate-600">{card.description}</p>}
    </article>;
}
