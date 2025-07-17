'use client';

import Login from '@components/pages/login';
import Welcome from '@components/pages/welcome';
import { useAuth } from '@context/auth.context';
import Image from 'next/image';

export default function HomePage() {
    const { state } = useAuth()

    return (
        <>
            {!state?.loginPage && <Welcome />}
            {state?.loginPage && <Login />}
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
                                    width={424}
                                    height={424}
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