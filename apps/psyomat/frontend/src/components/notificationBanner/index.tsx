import React from "react";

const CustomNotification: React.FC<{
  message: string;
}> = ({ message }) => {
  return (
    <div className="custom-toast bg-[#F8F9FA]">
      <p className="custom-toast-hinweis text-[#282828]">Hinweis</p>
      <p
        className="text-[#646464]"
        dangerouslySetInnerHTML={{ __html: message }}
      />
    </div>
  );
};

export default CustomNotification;
