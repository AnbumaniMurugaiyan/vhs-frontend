import {
  icFacebook,
  icLinkedIn,
  icSolvermindsLogo,
  icX,
  icYoutube,
} from '@/assets/images';
import { PrlButton } from '@/components';
import {
  avatarName,
  getAvatarColors,
  StorageKey,
} from '@/constants/common.const';
import {
  accessibleHover,
  accessibleOnClick,
} from '@/helpers/accesibleOnClick.helper';
import { toastError } from '@/helpers/notification.helper';
import { ROUTES } from '@/routes/route';
import { useAppDispatch, useAppSelector } from '@/store';
import { signOut } from '@/store/auth/authSlice';
import {
  CaretDownOutlined,
  CloseOutlined,
  ContactsOutlined,
  HomeOutlined,
  LogoutOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { Drawer } from 'antd';
import { Menu } from 'antd/lib';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { useNavigate } from 'react-router-dom';
import './header.scss';
import useIdleTimer from './useIdleTimer';
import { requestWithJwt } from '@/api/request';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState<string | null | boolean>(
    null,
  ); // State to track the open dropdown
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const isAuthenticated = useAppSelector((state) => !!state?.auth?.user?.token);
  const full_name = useAppSelector((state) => state?.auth?.user?.full_name);
  const [isIdle, setIsIdle] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  // Media Queries
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  // Testing purpose
  // const idleEvent = useIdleTimer(10000);
  const idleEvent = useIdleTimer(300000); // 5 minutes
  // 3600000 1 hr
  // 1800000 30 minutes
  // 1200000 20 minutes

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null); // Close dropdown when clicking outside
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkedIn = () => {
    window.open(
      'https://in.linkedin.com/company/solverminds-solutions-and-technologies/',
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleTwitter = () => {
    window.open('https://x.com/SOLVERMINDS', '_blank', 'noopener,noreferrer');
  };

  const handleFacebook = () => {
    window.open(
      'https://www.facebook.com/solverminds/',
      '_blank',
      'noopener,noreferrer',
    );
  };

  const handleYoutube = () => {
    window.open(
      'https://www.youtube.com/@solverminds7733',
      '_blank',
      'noopener,noreferrer',
    );
  };
  const closeMenu = () => {
    setMenuOpen(false);
  };
  const logoutApi = useCallback(async () => {
    const refreshToken = localStorage.getItem(StorageKey.REFRESH_TOKEN);

    if (!refreshToken) {
      console.error('Refresh token not found in local storage');
      return;
    }

    try {
      const response = await requestWithJwt.post(`/auth/logout/`, {
        refresh_token: `${refreshToken}`,
      });

      if (!response) {
        console.error('Logout failed:', response);
        return;
      }
      // Clear tokens from local storage after successful logout
      localStorage.removeItem(StorageKey.ACCESS_TOKEN);
      localStorage.removeItem(StorageKey.REFRESH_TOKEN);

      // Optionally navigate the user to login or home page
      navigate(ROUTES.signIn);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }, [navigate]);

  const handleLogout = useCallback(async () => {
    await logoutApi();
    dispatch(signOut());
    navigate(ROUTES.allMail);
    setMenuOpen(false);
  }, [dispatch, logoutApi, navigate]);

  useEffect(() => {
    setIsIdle(idleEvent);

    if (isIdle && isAuthenticated) {
      handleLogout();
      toastError('Your session has expired. Log in to continue.');
    }
  }, [
    idleEvent,
    isIdle,
    dispatch,
    navigate,
    logoutApi,
    handleLogout,
    isAuthenticated,
  ]);

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(false); // Close dropdown when clicking outside
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Toggle dropdown visibility
  const handleToggleDropdown = () => {
    setOpenDropdown(!openDropdown);
  };

  const avatarColors = useMemo(() => getAvatarColors(full_name), [full_name]);

  return (
    <header className="w-full h-[36px] shadow-sm bg-white border-b border-gray-300 fixed top-0 left-0 z-50">
      <div className="mx-auto px-4 flex justify-between items-center">
        {/* Logo Section */}
        <div
          {...accessibleOnClick(() => navigate(ROUTES.allMail))} // Apply accessibility utility
          className="flex items-center cursor-pointer"
        >
          <img
            className="h-[34px] rounded-l-ld cursor-pointer"
            src={icSolvermindsLogo}
            alt="Logo"
          />
          <span className="text-[14px] font-bold text-[#002E5B]">
            Schedule Sync Service
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden justify-center items-center md:flex space-x-8">
          <span
            {...accessibleOnClick(() => navigate(ROUTES.allMail))} // Apply accessibility utility
            className="text-sm font-medium text-[#002E5B] hover:text-blue-500 cursor-pointer"
          >
            Home
          </span>
          {isMobile && (
            <span
              {...accessibleOnClick(() => navigate(ROUTES.allMail))} // Apply accessibility utility
              className="text-sm font-medium text-[#002E5B] hover:text-blue-500 cursor-pointer"
            >
              Services
            </span>
          )}
          {!isMobile && (
            <div className="relative" ref={dropdownRef}>
              {/* Dropdown Content */}
              <div
                {...accessibleOnClick(() => setOpenDropdown(true))}
                {...accessibleHover(
                  () => setOpenDropdown(true), // onHover handler
                  () => setOpenDropdown(false), // onLeave handler
                )}
                className="relative"
              >
                {/* Services Menu Button */}
                <div
                  {...accessibleOnClick(handleToggleDropdown)} // Apply accessibility utility
                  className="flex items-center cursor-pointer text-[#002e5b] font-medium text-[14px] hover:text-blue-500"
                >
                  Services
                  {openDropdown ? (
                    <CaretDownOutlined className="ml-1 rotate-180 text-[10px] text-[#002e5b]" />
                  ) : (
                    <CaretDownOutlined className="ml-1 text-[10px] text-[#002e5b]" />
                  )}
                </div>
                {openDropdown && (
                  <div className="absolute rounded-sm  top-5 -left-8 bg-white border border-gray-300 shadow-lg w-[260px] p-4 z-10">
                    {/* Dropdown Header */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Sailing Schedule Section */}
                      <div>
                        <h4 className="text-[#002e5b] font-medium text-[12px] mb-2">
                          Sailing Schedule
                        </h4>
                        <ul className="text-[11px] space-y-1">
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=1`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=1`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Search by Point
                          </li>
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=2`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=2`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Search by Vessel
                          </li>
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=3`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=3`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Search by Port
                          </li>
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=4`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=4`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Search by Service
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[#002e5b] font-medium text-[12px] mb-2">
                          Data
                        </h4>
                        <ul className="text-[11px] space-y-1">
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=5`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=5`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Port Info
                          </li>
                          <li
                            {...accessibleOnClick(() => {
                              if (isAuthenticated) {
                                navigate(`${ROUTES.scheduleList}?tab=6`);
                              } else {
                                localStorage.setItem(
                                  'intendedDestination',
                                  `${ROUTES.scheduleList}?tab=6`,
                                );
                                navigate(ROUTES.signIn);
                              }
                              setOpenDropdown(false);
                            })}
                            className="hover:text-blue-500 cursor-pointer transition-all duration-200 transform hover:translate-x-1"
                          >
                            Port Tariff
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          {!isAuthenticated && (
            <PrlButton
              onClick={() => navigate(ROUTES.signIn)} // Apply accessibility utility
              className="text-[14px] cursor-pointer bg-gray-200"
            >
              <span className="border-grey-200 px-1 border-solid font-medium">
                Login
              </span>
            </PrlButton>
          )}
          {!isAuthenticated && (
            <PrlButton
              onClick={() => navigate(ROUTES.signUp)} // Apply accessibility utility
            >
              <span className="text-[10px] px-1">Start Free Trial</span>
            </PrlButton>
          )}
          {isAuthenticated && (
            <PrlButton
              onClick={() => navigate(`${ROUTES.scheduleList}?tab=1`)} // Apply accessibility utility
            >
              <span className="text-[10px]">Find Schedule</span>
            </PrlButton>
          )}
          {isAuthenticated && (
            <span
              {...accessibleOnClick(toggleMenu)} // Apply accessibility utility
              className="pt-1.5 cursor-pointer" // Add cursor-pointer for consistent visual cue
            >
              <button className="text-xl text-[#002E5B]">
                <MenuOutlined />
              </button>
            </span>
          )}
        </nav>

        {/* Mobile Hamburger Menu */}
        {isAuthenticated && (
          <button
            className="md:hidden text-[#002E5B] hover:text-blue-500  text-xl"
            onClick={toggleMenu}
            aria-label="Toggle menu" // Add an ARIA label for screen readers
          >
            <MenuOutlined />
          </button>
        )}
      </div>

      <Drawer
        closeIcon={
          <CloseOutlined
            style={{ color: 'white', font: 'bold', fontSize: '20px' }}
          />
        }
        width="230px"
        placement="right"
        onClose={closeMenu}
        open={menuOpen}
        styles={{
          header: {
            backgroundColor: '#0e4e93',
            borderBottom: 'none',
            color: 'white',
          },
          body: {
            padding: '0',
          },
        }}
        className="custom-drawer"
      >
        {!isMobile && (
          <div className="bg-[#0e4e93] h-[80px] w-full flex items-center justify-center flex-col">
            {/* Avatar - Visible Only in Big Menu */}
            <div className="hidden sm:flex items-center flex-col">
              <div className="flex-shrink-0">
                <div
                  style={{
                    backgroundColor: avatarColors?.bg,
                    color: avatarColors?.text,
                  }}
                  className={`font-bold rounded-full h-10 w-10 flex items-center justify-center text-3xl`}
                >
                  {avatarName({ full_name })}
                </div>
              </div>
              <div className="mt-2">
                <span className="text-white text-xl font-medium hover:text-gray-200 transition-colors duration-300">
                  {full_name}
                </span>
              </div>
            </div>
          </div>
        )}

        {isMobile && (
          <div className="bg-[#0e4e93]">
            {/* Avatar - Visible Only in Big Menu */}
            <span className="text-white text-xl pb-2 font-medium hover:text-[#48a0fd] justify-center flex items-center transition-colors duration-300">
              {full_name}
            </span>
          </div>
        )}

        <Menu
          className="!border-0 text-[14px]"
          theme="light"
          mode="inline"
          inlineIndent={10}
        >
          <Menu.Item
            key="home"
            icon={<HomeOutlined />}
            onClick={() => {
              navigate(ROUTES.allMail);
              closeMenu();
            }}
            className="text-[14px]"
          >
            Home
          </Menu.Item>
          <Menu.Item key="help" icon={<ContactsOutlined />}>
            <a
              href="https://www.solverminds.com/contacts/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black"
            >
              Contact
            </a>
          </Menu.Item>
          <Menu.Item
            key="power"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            <div className="flex justify-start items-center">Logout</div>
          </Menu.Item>
          <div className="absolute w-full justify-center items-center bottom-10 mt-5 text-bold">
            <div className="flex w-full justify-center items-center">
              <img
                src={icLinkedIn}
                alt="linkedin"
                {...accessibleOnClick(handleLinkedIn)}
                className="w-[40px] mt-8 h-[25px] cursor-pointer"
              />
              <img
                src={icYoutube}
                alt="youtube"
                {...accessibleOnClick(handleYoutube)}
                className="w-[40px] mt-8 h-[25px] cursor-pointer"
              />
              <img
                src={icX}
                alt="twitter"
                {...accessibleOnClick(handleTwitter)}
                className="w-[20px] mt-8 mx-2 h-[18px] rounded-sm cursor-pointer"
              />
              <img
                src={icFacebook}
                alt="facebook"
                {...accessibleOnClick(handleFacebook)}
                className="w-[40px] mt-8 h-[25px] cursor-pointer"
              />
            </div>
            <div className="text-center text-sm text-gray-700">
              <span className="text-[10px]">
                © Copyright {new Date().getFullYear()} All rights reserved by
              </span>
              <br />
              <strong className="cursor-pointer">
                <a
                  href="https://www.solverminds.com"
                  target="_blank"
                  className="text-[#002e5b] text-[11px]"
                >
                  <span className="text-[10px]">
                    Solverminds Solutions and Technologies Pvt Ltd
                  </span>
                </a>
              </strong>
            </div>
          </div>
        </Menu>
      </Drawer>
    </header>
  );
};

export default Header;
