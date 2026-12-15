import Link from 'next/link';

const variants = {
    primary: 'border border-[#174c63] bg-[#174c63] text-white hover:bg-[#123c4f]',
    accent: 'border border-[#d0474f] bg-[#d0474f] text-white hover:border-[#b83c45] hover:bg-[#b83c45]',
    secondary: 'border border-[#174c63] bg-transparent text-[#174c63] hover:bg-[#edf5f8]',
};

export default function Button({ children, href, type = 'button', variant = 'primary', className = '', onClick, ...props }) {
    const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-6 py-2.5 text-sm font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c63] motion-reduce:transition-none ${variants[variant] || variants.primary} ${className}`;
    if (href) return <Link href={href} className={classes} onClick={onClick} {...props}>{children}</Link>;
    return <button type={type} className={classes} onClick={onClick} {...props}>{children}</button>;
}
