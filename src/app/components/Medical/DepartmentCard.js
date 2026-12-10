'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './MedicalDepartments.module.css';

export default function DepartmentCard({ title, description, icon, href, index = 0 }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={styles.card}
        >
            {icon && (
                <div className={styles.iconWrapper}>
                    <Image src={icon} alt="" width={56} height={56} unoptimized className={styles.img} />
                </div>
            )}
            <h3 className={styles.cardTitle}>{title}</h3>
            {description && <p className={styles.cardDesc}>{description}</p>}
            {href && <Link href={href} className="text-[#d0474f] text-[14px]">Learn More <span aria-hidden="true">→</span></Link>}
        </motion.article>
    );
}
