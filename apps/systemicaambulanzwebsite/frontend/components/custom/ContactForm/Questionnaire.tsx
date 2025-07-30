'use client';

import Heading from '@/components/custom/Heading';
import {
  QuestionnaireQuestionType,
  RatingScaleType,
} from '@/interfaces';

const Questionnaire = ({
  questions,
  ratingScales,
}: {
  questions: QuestionnaireQuestionType[];
  ratingScales: RatingScaleType[];
}) => {
  return (
    <div className='mt-4 md:w-[175%] z-10'>
      <div className='w-full flex items-center'>
        <Heading
          text={'Bitte bewerten Sie die folgenden Aussagen'}
          size='text-lg md:text-xl lg:text-2xl lg:w-1/2'
        />

        <div className='hidden lg:grid grid-cols-5 gap-2 w-1/2 items-start justify-between font-semibold text-[#4b4f58] -mb-5'>
          {ratingScales.map((scale, index) => (
            <span key={index} className='text-center px-3'>
              {scale.text}
            </span>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1'>
        {questions.map((question, index) => (
          <div
            key={index}
            className='flex flex-col lg:flex-row gap-2 lg:gap-4 odd:bg-[#eff8f8] border-y border-[#d0e9e9] pb-0'
          >
            <p className='p-2 text-[#4b4f58] lg:text-[1.05rem] leading-7 lg:w-1/2'>
              {question.text}
            </p>

            <div className='flex flex-col lg:gap-2 lg:flex-row lg:w-1/2'>
              {ratingScales.map((scale) => (
                <div
                  onClick={(e) => {
                    const childInput = e.currentTarget
                      .firstElementChild as HTMLInputElement;

                    if (childInput) {
                      childInput.click();
                      childInput.focus();
                    }
                  }}
                  key={scale.value}
                  className='border-b first:border-t last:border-b-0 lg:border-0 lg:first:border-t-0 px-5 py-3 flex lg:w-full gap-2 text-[#1e9091] font-semibold hover:bg-[#e9f4fb] lg:items-center has-[input:focus]:bg-[#dfefff]'
                >
                  <input
                    type='radio'
                    name={`question-${index}`}
                    value={scale.value}
                    className='lg:mx-auto outline-none text-red-600'
                    onChange={(e) => {
                      questions[index].responseVal = parseInt(
                        e.target.value
                      );
                      questions[index].reponseText = scale.text;
                    }}
                  />
                  <label className='lg:hidden'>{scale.text}</label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questionnaire;
