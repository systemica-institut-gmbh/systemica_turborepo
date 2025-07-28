import Heading from '@/components/custom/Heading';
import { BlueBackgroundSectionCardType } from '@/interfaces';
import Image from 'next/image';

const BlueBackgroundSection = ({
  cards,
}: {
  cards: BlueBackgroundSectionCardType[];
}) => {
  return (
    <section className='bg-[#eff8f8] px-4 py-14 md:pt-40 md:pb-28 md:-mt-28'>
      <div className='max-w-6xl mx-auto grid gap-4 md:grid-cols-10 md:gap-10'>
        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-[#fff] rounded-2xl ${card.gridClasses}`}
          >
            <div className='p-6'>
              <Heading
                text={card.title}
                size='text-2xl'
                mdSize='md:text-3xl'
              />

              <p>{card.text}</p>
            </div>

            <div
              className={`${
                index === 1 ? '' : 'p-6'
              } w-full grid place-items-center`}
            >
              <Image src={card.image} alt={`${card.title} photo`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlueBackgroundSection;
