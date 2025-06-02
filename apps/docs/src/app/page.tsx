'use client';

import { useState } from 'react';
import Welcome from '../components/pages/welcome';
import Login from '../components/pages/login';
import Image from 'next/image';

export default function HomePage() {
    const [loginPage, setLoginPage] = useState(false);

    const handleLoginClick = () => {
        setLoginPage(true);
    };

    return (
        <>
            {!loginPage ? <Welcome onLoginClick={handleLoginClick} /> : <Login />}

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
                                    alt="Systemica Docs"
                                    width={483}
                                    height={461}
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