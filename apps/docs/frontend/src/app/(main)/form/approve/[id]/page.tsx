'use client';

import { useParams } from 'next/navigation';
import Approve from '@components/pages/approveReject/approve';

export default function ApprovePage() {
    const params = useParams();
    const id = params.id as string;

    return <Approve id={id} />;
}