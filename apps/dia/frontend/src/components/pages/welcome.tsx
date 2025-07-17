'use client';

import { useAuth } from "../../context/auth.context";

const Welcome: React.FC = () => {
    const { dispatch } = useAuth();
    const handleLogin = () => {
        dispatch({
            type: "LOGINPAGE",
            payload: { loginPage: true },
        });
    };

    return (
        <div className='below-site-header-outlet custom-header-login-signup'>
            <div className='w-full bg-white'>
                <div className='middle-content'>
                    <div className='text-center title mb-4'>
                        Willkommen bei unserer systemisch-
                        <br />
                        konstruktivistischen Psychodiagnostik
                    </div>
                    <div className='description-container w-full flex justify-center'>
                        <div className='text-center description not-italic font-normal text-lg'>
                            Mit unserem digitalen Portal können Sie eigenständig
                            psychodiagnostische Untersuchungen absolvieren und die
                            Ergebnisse direkt unseren Behandler:innen zukommen lassen.
                        </div>
                    </div>
                    <div className='login-btn gap-8 flex flex-row justify-center items-center xs:mt-5rem sm:mt-5rem md:mt-3 lg:mt-2 xl:mt-2'>
                        <button
                            className='header-link gap-2 flex flex-row justify-center self-center cursor-pointer'
                            onClick={handleLogin}
                        >
                            <p className='not-italic font-medium text-lg mt-2'>
                                Fortfahren
                            </p>
                            <svg
                                className='mt-4 login-svg'
                                width='7'
                                height='12'
                                viewBox='0 0 7 12'
                                fill='none'
                                xmlns='http://www.w3.org/2000/svg'
                            >
                                <path
                                    fillRule='evenodd'
                                    clipRule='evenodd'
                                    d='M0.227806 11.7803C-0.0525706 11.51 -0.074138 11.0845 0.163104 10.7903L0.227806 10.7197L5.12167 6L0.227806 1.28033C-0.0525706 1.00997 -0.074138 0.584544 0.163104 0.290325L0.227806 0.21967C0.508182 -0.0506931 0.949362 -0.0714902 1.25448 0.157278L1.32775 0.21967L6.77219 5.46967C7.05257 5.74003 7.07414 6.16546 6.8369 6.45967L6.77219 6.53033L1.32775 11.7803C1.02401 12.0732 0.531547 12.0732 0.227806 11.7803Z'
                                    fill='#005859'
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Welcome; 