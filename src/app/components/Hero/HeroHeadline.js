'use client';

import { useEffect, useState } from 'react';

export default function HeroHeadline({ lines, className }) {
    const headingLines = Array.isArray(lines) ? lines : [];
    const text = headingLines.join('\n');
    const characterCount = headingLines.reduce((total, line) => total + Array.from(line).length, 0);
    const [visibleCharacters, setVisibleCharacters] = useState(0);

    useEffect(() => {
        if (!characterCount) return undefined;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let typedCount = 0;
        let timerId;
        const typeNextCharacter = () => {
            typedCount += 1;
            setVisibleCharacters(typedCount);

            if (typedCount < characterCount) {
                timerId = window.setTimeout(typeNextCharacter, 34);
            }
        };

        timerId = window.setTimeout(typeNextCharacter, 300);

        return () => {
            window.clearTimeout(timerId);
        };
    }, [characterCount, text]);

    let characterIndex = 0;

    return (
        <h1 className={className} aria-label={headingLines.join(' ')}>
            {headingLines.map((line, lineIndex) => (
                <span aria-hidden="true" className="block whitespace-pre-wrap" key={`${lineIndex}-${line}`}>
                    {Array.from(line).map((character) => {
                        const currentIndex = characterIndex;
                        characterIndex += 1;

                        return (
                            <span
                                className={`inline transition-opacity duration-[35ms] motion-reduce:opacity-100 motion-reduce:transition-none ${currentIndex < visibleCharacters ? 'opacity-100' : 'opacity-0'}`}
                                key={`${lineIndex}-${currentIndex}`}
                            >
                                {character}
                            </span>
                        );
                    })}
                </span>
            ))}
        </h1>
    );
}
