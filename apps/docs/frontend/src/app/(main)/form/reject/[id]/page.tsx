'use client';

import { useParams } from 'next/navigation';
import Reject from '@components/pages/approveReject/reject';

export default function RejectPage() {
    const params = useParams();
    const id = params.id as string;

    return <Reject id={id} />;
}