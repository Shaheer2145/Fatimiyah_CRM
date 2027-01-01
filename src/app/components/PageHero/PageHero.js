import Image from '../SiteImage';
import Link from 'next/link';

export default function PageHero({ title, description, image, imageAlt = '', breadcrumb, variant, descriptionClassName = 'max-w-[700px]' }) {
    const breadcrumbs = Array.isArray(breadcrumb) ? breadcrumb : [breadcrumb || title];
    const gradient = variant === 'about' ? 'after:bg-[linear-gradient(90deg,#174c63_0%,#174c63_54%,rgba(23,76,99,0)_76%)]' : variant === 'news' ? 'after:bg-[linear-gradient(90deg,#174c63_47.693%,rgba(47,154,201,0)_85.601%)]' : variant === 'diagnostic' || variant === 'services247' ? 'after:bg-[linear-gradient(90deg,#174c63_47.693%,rgba(47,154,201,0)_85.601%)]' : variant === 'laboratory' ? 'after:bg-[linear-gradient(90deg,#174c63_48.929%,rgba(47,154,201,0)_85.601%)]' : variant === 'welfare' ? 'after:bg-[linear-gradient(90deg,#174c63_52.171%,rgba(47,154,201,0)_85.601%)]' : 'after:bg-[linear-gradient(90deg,#174c63_62.3%,rgba(47,154,201,0)_89.326%)]';
    const imagePosition = variant === 'about' ? 'left-[54.18%] top-[-7.59%] h-[115.19%] w-[45.84%]' : variant === 'news' ? 'left-0 top-0 h-full w-full' : variant === 'diagnostic' || variant === 'services247' ? 'left-[46.33%] top-0 h-full w-[53.67%]' : variant === 'laboratory' ? 'left-[48.54%] top-[-7.23%] h-[159.15%] w-[51.46%]' : variant === 'welfare' ? 'left-[51.59%] top-[-34.03%] h-[178.66%] w-[48.39%]' : 'left-[54.18%] top-[-7.59%] h-[115.19%] w-[45.84%]';
    const imageWidth = variant === 'about' ? 1024 : variant === 'news' ? 2048 : 1200;
    const imageHeight = variant === 'about' ? 768 : variant === 'news' ? 1152 : 800;
    const imageSizes = variant === 'news' ? '100vw' : '(max-width: 768px) 100vw, 46vw';
    const imageClasses = `absolute object-cover max-[768px]:left-0 max-[768px]:top-0 max-[768px]:h-full max-[768px]:w-full max-[768px]:object-right ${imagePosition}`;
    return <section className={`relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#174c63] text-white after:absolute after:inset-0 after:z-10 after:content-[''] max-[768px]:min-h-[320px] max-[768px]:after:bg-[linear-gradient(90deg,#174c63_10%,rgba(23,76,99,.85)_60%,rgba(23,76,99,.55))] ${gradient}`}>
        {image && <Image src={image} alt={imageAlt} width={imageWidth} height={imageHeight} priority sizes={imageSizes} className={`z-0 ${imageClasses}`} />}
        <div className="relative z-20 mx-auto w-full max-w-[1920px] px-16 py-[60px] max-[768px]:px-6 max-[768px]:py-12">
            <nav className="mb-6 text-[14px] opacity-50" aria-label="Breadcrumb"><Link href="/">Home</Link>{breadcrumbs.map((item, index) => <span key={`${item}-${index}`}> <span aria-hidden="true">&gt;</span> {index === breadcrumbs.length - 1 ? <span aria-current="page">{item}</span> : item}</span>)}</nav>
            <h1 className="text-[clamp(40px,4.17vw,80px)] font-extrabold leading-[1.2] max-[768px]:text-[clamp(36px,8vw,52px)]">{title}</h1>
            {description && <p className={`mt-2 text-[18px] leading-[1.5] opacity-80 max-[768px]:text-[16px] ${descriptionClassName}`}>{description}</p>}
        </div>
    </section>
}
