import { useEffect, useState } from 'react';

const Cookie = () => {
  const [showPopup, setShowPopup] = useState(false); // State to manage popup visibility

  const handleAccept = () => {
    setShowPopup(false);
    localStorage.setItem('cookieAccepted', 'true'); // Save consent in localStorage
  };

  useEffect(() => {
    // Check if the user has already accepted cookies
    const accepted = localStorage.getItem('cookieAccepted');
    if (accepted) {
      setShowPopup(false);
    } else {
      setShowPopup(true);
    }
  }, []);

  return (
    <div>
      {showPopup && (
        <div className="fixed bg-gray-900 p-3 text-white bottom-0 w-full h-[44px] text-[10px] flex px-3 justify-between items-center z-50">
          <div>
            <p className="p-0 m-0">
              We use cookies as a fundamental part of our interaction with our
              users’ browsers.
            </p>
            <p className="p-0 m-0">
              We rely on your consent for placing on your browser cookies which
              may collect personal data about you. You can provide your consent
              by clicking "Accept All".
            </p>
          </div>

          <div>
            <button
              className="p-1 bg-white hover:bg-grey-200 text-gray-900 focus:outline-none"
              onClick={handleAccept}
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cookie;
