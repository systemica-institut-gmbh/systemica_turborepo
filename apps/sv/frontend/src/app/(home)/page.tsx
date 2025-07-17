'use client';

import Welcome from '@components/pages/welcome';
import Image from 'next/image';

export default function HomePage() {

    return (
        <>
            <Welcome />
            <div className="custom-footer">
                <div
                    id="main-outlet-wrapper"
                    className="box-border w-full grid gap-0"
                    role="main"
                >
                    <div id="main-outlet">
                        <div className="w-full">
                            <center>
                                <Image
                                    className="max-w-full"
                                    src="/home.png"
                                    alt="Systemica"
                                    width={600}
                                    height={410}
                                    priority={true}
                                />
                            </center>
                        </div>
                    </div>
                </div>
                <hr className='bg-footer-gray display h-px border-0 p-0 overflow-visible box-content' />
            </div>
        </>
    );
} 