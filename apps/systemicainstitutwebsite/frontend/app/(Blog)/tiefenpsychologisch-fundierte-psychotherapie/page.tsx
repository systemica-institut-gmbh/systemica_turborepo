import MenuCTA from '@/components/header/menuCta';
import BlogTemplate from '../BlogTemplate';
import { blog } from './data';

const TiefenpsychologischFundiertePsychotherapie = () => {
  return (
    <div className='bg-[#fff] md:[&_p]:text-lg'>
      <MenuCTA />

      <BlogTemplate blog={blog} />
    </div>
  );
};

export default TiefenpsychologischFundiertePsychotherapie;
