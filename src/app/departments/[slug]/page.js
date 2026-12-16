import { notFound } from 'next/navigation';

// Department details currently open in the directory dialog. Until individual
// detail pages are backed by CMS records, do not render the incomplete stub.
export default function DepartmentDetailPage() {
    notFound();
}
