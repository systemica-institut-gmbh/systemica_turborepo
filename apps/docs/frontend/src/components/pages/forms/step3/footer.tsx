import React from 'react';

const Footer: React.FC = () => {
    return (
        <div className='footpa'>
            <table className='foottable w75'>
                <tbody>
                    <tr>
                        <td>
                            <div className='titlefoot'>Sitz der Gesellschaft</div>
                            <div className='paragfoo'>
                                Systemica Institut GmbH
                                <br />
                                Einsteinstraße 35
                                <br />
                                89077 Ulm
                            </div>
                        </td>
                        <td>
                            <div className='titlefoot'>Geschäftsführung</div>
                            <div className='paragfoo'>
                                Patrick Rotter
                                <br />
                                AG Ulm, HRB 739461
                                <br />
                                USt-ID DE328932264
                            </div>
                        </td>
                        <td>
                            <div className='titlefoot'>Kontaktdaten</div>
                            <div className='paragfoo'>
                                <a href='tel:073171886240'>0731 718 862 40</a>
                                <br />
                                <a href='mailto:kontakt@systemica-institut.de'>
                                    kontakt@systemica-institut.de
                                </a>
                                <br />
                                <a href='https://www.systemica-institut.de'>
                                    www.systemica-institut.de
                                </a>
                            </div>
                        </td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Footer; 