import { Metadata } from 'next';

import Patientinnenportal from '../../veranstaltungen/page';
import Fachpsychotherapie from '../fachpsychotherapie/page';

export const metadata: Metadata = {
  title: 'Institut - Demnächst Fachpsychotherapie',
  description: 'Systemica Institut Demnächst Fachpsychotherapie',
};

const DemnaechstFachpsychotherapie = () => {
  return <Fachpsychotherapie />;
};

export default DemnaechstFachpsychotherapie;
