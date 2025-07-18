import React from "react";
import Image from "next/image";

interface TeamMemberProfileProps {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  languages: string[];
  imageUrl?: string;
}

const EmailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-5 h-5 inline-block mr-2 align-text-bottom"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-.879 1.795l-7.5 5.625a2.25 2.25 0 01-2.742 0l-7.5-5.625A2.25 2.25 0 012.25 6.993V6.75"
    />
  </svg>
);

const TeamMemberProfile: React.FC<TeamMemberProfileProps> = ({
  name,
  title,
  location,
  phone,
  email,
  languages,
  imageUrl,
}) => {
  return (
    <section className="bg-white px-2 sm:px-4 md:px-2 lg:px-6 shadow-none">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:px-3.5">
        {/* Left: Info */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{name}</h1>
            <div className="text-lg text-gray-800 mb-8">
              <div>{title}</div>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 max-w-xl pb-6">
              <div>
                <div className="font-bold uppercase text-gray-800 text-base mb-1">
                  Standort:
                </div>
                <div className="text-gray-900 text-lg">{location}</div>
              </div>
              <div>
                <div className="font-bold uppercase text-gray-800 text-base mb-1">
                  Telefon:
                </div>
                <div className="text-gray-900 text-lg">
                  <a
                    href={`tel:${phone}`}
                    className="underline hover:text-blue-700"
                  >
                    {phone}
                  </a>
                </div>
              </div>
              <div>
                <div className="font-bold uppercase text-gray-800 text-base mb-1">
                  Sprachen:
                </div>
                <div className="text-gray-900 text-lg">
                  {languages.map((lang, idx) => (
                    <div key={idx}>{lang}</div>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-bold uppercase text-gray-800 text-base mb-1">
                  vCard:
                </div>
                <div className="text-gray-900 text-lg">
                  <a href="#" className="underline hover:text-blue-700">
                    Herunterladen
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Email at the bottom */}
          <div className="border-t border-background pt-6 flex items-center justify-between">
            <div className="flex items-center text-lg text-gray-900">
              <EmailIcon />
              <span className="tracking-wide font-medium">
                {email.toUpperCase()}
              </span>
            </div>
            <div className="grid place-items-center">
              <svg
                className="w-7 h-7 text-gray-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
        {/* Right: Image */}
        <div className="md:col-span-1 flex items-center justify-center bg-transparent">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={name}
              className="w-80 h-96 object-cover rounded-lg border border-gray-300 shadow-md"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamMemberProfile;
