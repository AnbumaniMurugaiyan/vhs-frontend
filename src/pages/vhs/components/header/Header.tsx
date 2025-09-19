import { useMemo, useState } from 'react';
import { Dropdown, Tooltip } from 'antd';
import { AppstoreOutlined, DashboardOutlined, LogoutOutlined } from '@ant-design/icons';

// Use Ant Design Tooltip for hover hints in toolbar and fields
type ModuleKey =
  | 'home'
  | 'service-registration'
  | 'visa-process'
  | 'hotel-booking'
  | 'transport-booking'
  | 'doctor-appointment'
  | 'status-report'
  | 'hospitalization';

interface HeaderProps {
  onSelectModule: (key: ModuleKey) => void;
  servicesMenu?: React.ReactElement | (() => React.ReactElement);
  accountingMenu?: React.ReactElement | (() => React.ReactElement);
}

const Header: React.FC<HeaderProps> = ({ onSelectModule, servicesMenu, accountingMenu }) => {
  const [moduleSearch, setModuleSearch] = useState('');
  const [showModuleResults, setShowModuleResults] = useState(false);
  const moduleCatalog = useMemo(
    () => [
      { key: 'home', label: 'Home' },
      { key: 'service-registration', label: 'Service Registration' },
      { key: 'visa-process', label: 'Visa Process' },
      { key: 'hotel-booking', label: 'Hotel Booking' },
      { key: 'transport-booking', label: 'Transport Booking' },
      { key: 'doctor-appointment', label: 'Doctor Appointment' },
      { key: 'hospitalization', label: 'Hospitalization' },
      { key: 'status-report', label: 'Status Report' },
    ],
    [],
  );
  const filteredModules = useMemo(() => {
    const q = moduleSearch.trim().toLowerCase();
    if (!q) return [] as { key: string; label: string }[];
    return moduleCatalog.filter(
      (m) =>
        m.label.toLowerCase().includes(q) || m.key.toLowerCase().includes(q),
    );
  }, [moduleCatalog, moduleSearch]);

  return (
    <div className="header">
      <div className="header-left">
        <span className="user-info">
          <UserInfo />
        </span>
      </div>
      <div className="system-title">Vessel Husbanding System</div>
      <div className="header-right">
        <div className="nav-menu">
          <a href="#" className="nav-item">Settings</a>
          {servicesMenu ? (
            <Dropdown overlay={servicesMenu as any} trigger={["hover", "click"]}>
              <a href="#" className="nav-item nav-item-services" onClick={(e) => e.preventDefault()}>Services</a>
            </Dropdown>
          ) : (
            <a href="#" className="nav-item">Services</a>
          )}
          {accountingMenu ? (
            <Dropdown overlay={accountingMenu as any} trigger={["hover", "click"]}>
              <a href="#" className="nav-item nav-item-accounting" onClick={(e) => e.preventDefault()}>Accounting</a>
            </Dropdown>
          ) : (
            <a href="#" className="nav-item">Accounting</a>
          )}
        </div>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className="search-box"
            placeholder="Module Search"
            onChange={(e) => setModuleSearch(e.target.value)}
            onFocus={() => setShowModuleResults(true)}
            onBlur={() => setTimeout(() => setShowModuleResults(false), 150)}
          />
          {showModuleResults && filteredModules.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '36px',
                right: 0,
                width: '260px',
                background: '#111827',
                color: '#e5e7eb',
                border: '1px solid #374151',
                borderRadius: 6,
                boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
                zIndex: 1000,
                maxHeight: '300px',
                overflowY: 'auto',
              }}
              role="listbox"
              aria-label="Module search results"
            >
              {filteredModules.map((m) => (
                <div
                  key={m.key}
                  role="option"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onSelectModule(m.key as ModuleKey);
                    setModuleSearch('');
                    setShowModuleResults(false);
                  }}
                  style={{ padding: '8px 10px', cursor: 'pointer' }}
                >
                  {m.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <Tooltip title="Dashboard">
          <span className="icon-tile icon-teal">
            <AppstoreOutlined style={{ fontSize: 16 }} />
          </span>
        </Tooltip>
        <Tooltip title="Network Monitor">
          <span className="icon-tile icon-navy">
            <DashboardOutlined style={{ fontSize: 16 }} />
          </span>
        </Tooltip>
        <Tooltip title="Logout">
          <button aria-label="Logout" style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
            <span className="icon-tile icon-orange">
              <LogoutOutlined style={{ fontSize: 16 }} />
            </span>
          </button>
        </Tooltip>
      </div>
    </div>
  );
};

const UserInfo = () => (
  <>
    SUPERUSER [ Line/EHS ] ~
  </>
);

export default Header;
