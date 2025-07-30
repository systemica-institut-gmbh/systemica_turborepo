import React from 'react';

const Paragraph = ({
  text,
}: {
  text: string | React.JSX.Element;
}) => {
  return <div className='p leading-[1.6rem]'>{text}</div>;
};

export default Paragraph;
