import { getImageProps } from 'next/image';

// Keep Next's responsive image URLs and dimensions without an inline style.
export default function SiteImage({ alt, fill, className = '', onError, onLoad, ...options }) {
    const { props } = getImageProps({ ...options, alt, fill });
    const { style: unusedStyle, ...imageProps } = props;
    void unusedStyle;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...imageProps} alt={alt} onError={onError} onLoad={onLoad} fetchPriority={options.priority ? 'high' : imageProps.fetchPriority} className={fill ? `absolute inset-0 h-full w-full ${className}` : className} />;
}
