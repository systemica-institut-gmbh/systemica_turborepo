'use client';

import { useParams } from 'next/navigation';
import RejectJustification from '@components/pages/approveReject/rejectJustification';

export default function RejectJustificationPage() {
    const params = useParams();
    const id = params.id as string;

    return <RejectJustification id={id} />;
}