import { GridSectionsDataType } from '@/interfaces';
import {
  LeftBorderSection,
  SectionCard,
  SectionInfo,
  SectionParagraph,
} from './dataComponentMapper';

const SectionComponentSwitch = ({
  gridSectionsData,
}: {
  gridSectionsData: GridSectionsDataType;
}) => {
  return (
    <section className='mt-5 px-[4vw] sm:p-4 max-w-6xl mx-auto pb-14 lg:pb-32'>
      <div className='md:hidden'>
        {gridSectionsData.map((section, index) => {
          switch (section.type) {
            case 'paragraph':
              return (
                <SectionParagraph key={index} section={section} />
              );
            case 'leftBorderedSection':
              return (
                <LeftBorderSection key={index} section={section} />
              );
            case 'card':
              return <SectionCard key={index} card={section} />;
            case 'info':
              return <SectionInfo key={index} info={section} />;
            default:
              break;
          }
        })}
      </div>

      <div className='hidden md:grid md:grid-cols-5 gap-x-10 lg:gap-x-16'>
        <div className='col-span-3'>
          {gridSectionsData.map((section, index) => {
            switch (section.type) {
              case 'paragraph':
                return (
                  <SectionParagraph key={index} section={section} />
                );
              case 'leftBorderedSection':
                return (
                  <LeftBorderSection key={index} section={section} />
                );
              default:
                break;
            }
          })}
        </div>
        <div className='col-span-2 flex flex-col gap-6 md:mt-6'>
          {gridSectionsData.map((section, index) => {
            switch (section.type) {
              case 'card':
                return <SectionCard key={index} card={section} />;
              case 'info':
                return <SectionInfo key={index} info={section} />;
              default:
                break;
            }
          })}
        </div>
      </div>
    </section>
  );
};

export default SectionComponentSwitch;
