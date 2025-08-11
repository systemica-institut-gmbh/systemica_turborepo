import PingAnimation from '../pingAnimation/pingAnimation';

const Profile = ({ isInstitut }: { isInstitut: boolean }) => {
  return (
    <div className={`flex gap-5 ${isInstitut && 'md:gap-10 lg:gap-14'} items-center h-full justify-center`}>
      <div className={`relative ${!isInstitut && 'md:hidden'}`}>
        {isInstitut ? (
          <a href={'/'} className="block">
            <img src="/images/icons/cart.svg" alt="Cart" style={{ width: '20px', height: '20px' }} />
            <PingAnimation position="-top-1 -right-1" />
          </a>
        ) : (
          <a href={'/patientinnenportal'}>
            <img src="/images/icons/address-book.svg" alt="Address book" style={{ width: '20px', height: '20px' }} />
            <PingAnimation position="-top-1 -right-1" />
          </a>
        )}
      </div>
      <a href={'https://app.systemica-institut.de'} target="_blank" rel="noopener noreferrer" className="block">
        <img src="/images/icons/user.svg" alt="User logo" style={{ width: '16px', height: '16px' }} />
      </a>
    </div>
  );
};

export default Profile;
