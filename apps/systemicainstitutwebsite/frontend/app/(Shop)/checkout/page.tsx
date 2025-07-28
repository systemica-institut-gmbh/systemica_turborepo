import { Metadata } from 'next';


export const metadata: Metadata = {
    title: 'Institut - Curriculum',
    description: 'Systemica Institut Curriculum',
};

const Curriculum = () => {
    return (
        <div className='bg-[#fff] pb-12 grid gap-2'>
            <systemica-checkout />
        </div>
    );
};

export default Curriculum;
