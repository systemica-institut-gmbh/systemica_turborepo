import { Metadata } from 'next';

import PsychotherapieTeam from '../psychotherapie-team/page';

const currYear = new Date().getFullYear();

export const metadata: Metadata = {
  title: `Best Psychotherapie Team | Systemica Ambulanz ${currYear}`,
  description:
    'Unser Psychotherapie Team für Ihre psychotherapeutische Behandlung umfasst Psychologische Psychotherapeut:innen in Aus- und Weiterbildung.',
};

const Team = () => {
  return <PsychotherapieTeam />;
};

export default Team;
