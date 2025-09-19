import {
  CloseOutlined,
  DeleteOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  EditOutlined,
  ExportOutlined,
  FileAddOutlined,
  FileTextOutlined,
  LeftOutlined,
  PrinterOutlined,
  PushpinOutlined,
  RightOutlined,
  SaveOutlined,
  SearchOutlined,
  UndoOutlined,
} from '@ant-design/icons';
import type { ColDef } from 'ag-grid-community';
import { Col, DatePicker, Menu, Modal, Row, Tooltip } from 'antd';
import { useCallback, useRef, useState } from 'react';
import HotelBooking from './HotelBooking';
import TransportBooking from './TransportBooking';
import DoctorAppointment from './DoctorAppointment';
import HospitalizationRegistration from './HospitalizationRegistration';
import dayjs from 'dayjs';
import StatusReport from './StatusReport';
import './VesselHusbandingSystem.css';
import VisaProcess from './VisaProcess';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import { AgGridReact } from 'ag-grid-react';
import { PrlInput, PrlSelect } from '@/components/form-fields';
import { Controller, useForm } from 'react-hook-form';
import Home from './Home';
import VHSInput from './components/input/VHSInput';
import Header from './components/header/Header';

// Static dataset for Management Company lookup
const MANAGEMENT_COMPANY_DATA = [
  {
    C3: 'PH',
    C4: 'PHMKT',
    C1: '2017VEL00000025',
    C2: 'Doehle (IOM) Ltd.',
    rk: 0,
  },
  {
    C3: 'DE',
    C4: 'DEHAM',
    C1: '2017VEL00000026',
    C2: 'Hammonia Reederei GmbH & Co. KG',
    rk: 1,
  },
  {
    C3: 'DE',
    C4: 'DEHAM',
    C1: '2017VEL00000029',
    C2: 'Peter Döhle Schiffahrts-KG',
    rk: 2,
  },
  {
    C3: 'DE',
    C4: 'Emden',
    C1: '2017VEL00000030',
    C2: 'Reederei M. Lauterjung / Sunship Schiffahrtskontor KG',
    rk: 3,
  },
  {
    C3: 'DE',
    C4: 'Jork',
    C1: '2018VEL00000001',
    C2: 'Tamke Bereederungs GmbH & Co. KG',
    rk: 4,
  },
  {
    C3: 'AE',
    C4: 'AEDXB',
    C1: '2019VEL00000001',
    C2: 'Ambrey Services DMCC',
    rk: 5,
  },
  {
    C3: 'PH',
    C4: 'PHMKT',
    C1: '2019VEL00000002',
    C2: 'Doehle Shipmanagement Phils. Corp',
    rk: 6,
  },
  {
    C3: 'AE',
    C4: 'AEABU',
    C1: '2020VEL00000001',
    C2: 'B1/573 Mahabulla',
    rk: 7,
  },
  {
    C3: 'DE',
    C4: 'DEHAM',
    C1: '2021VEL00000001',
    C2: 'Hamburger Seeschiffsreparatur Gmbh',
    rk: 8,
  },
  {
    C3: 'PL',
    C4: 'PLGDY',
    C1: '2021VEL00000002',
    C2: 'Doehle Marine Service Europe',
    rk: 9,
  },
  {
    C3: 'DE',
    C4: 'DEHAM',
    C1: '2021VEL00000003',
    C2: 'Döhle Personalmanagement GmbH',
    rk: 10,
  },
  {
    C3: 'DE',
    C4: 'DEHAM',
    C1: '2021VEL00000004',
    C2: 'MS "Vidar" Schiffahrtsgesellschaft mbH & Co. KG',
    rk: 11,
  },
  {
    C3: 'GR',
    C4: 'GRAT',
    C1: '2021VEL00000005',
    C2: 'c/o Merman Maritime Co.',
    rk: 12,
  },
];

// Static dataset for Charter Agent (Operator) lookup
const CHARTER_AGENT_DATA = [
  { C1: 'CMA', C2: 'CMA CGM and ANL (NE) LLC', rk: 0 },
  { C1: 'CSA', C2: 'CORPORATE SHIPPING AGENCY L.L.C.', rk: 1 },
  { C1: 'ELE', C2: 'Electra Shipping Services (L.L.C.)', rk: 2 },
  { C1: 'ESL', C2: 'EMIRATES SHIPPING LINE LLC', rk: 3 },
  { C1: 'GAC', C2: 'GULF AGENCY CO.', rk: 4 },
  { C1: 'ISS', C2: 'Inchcape Shipping Services', rk: 5 },
  { C1: 'KAN', C2: 'KANOO SHIPPING', rk: 6 },
  { C1: 'MES', C2: 'Mesco Marine Services', rk: 7 },
  { C1: 'MIL', C2: 'MILAHA', rk: 8 },
  { C1: 'MOD', C2: 'MODERN SHIPPING L.L.C.', rk: 9 },
  { C1: 'MSC', C2: 'MEDITERRANEAN SHIPPIN COMPANY (U A E) L L C', rk: 10 },
  { C1: 'NAS', C2: 'NATIONAL SHIPPING COMPANY L.L.C.', rk: 11 },
  { C1: 'NAT', C2: 'NATIONAL SHIPPING SERVICES LLC', rk: 12 },
  { C1: 'ONE', C2: 'OCEAN NETWORK EXPRESS (SINGAPORE) PTE LTD', rk: 13 },
  { C1: 'PEN', C2: 'PENINSULA SHIPPING COMPANY (L.L.C)', rk: 14 },
  { C1: 'PIL', C2: 'PIL (U.A.E) LLC', rk: 15 },
  { C1: 'POL', C2: 'POLARIS SHIPPING AGENCIES L.L.C.', rk: 16 },
  { C1: 'RAI', C2: 'RAIS HASSAN SAADI & CO L.L.C.', rk: 17 },
  { C1: 'SAL', C2: 'SALEM AL MAKRANI CARGO CO', rk: 18 },
  { C1: 'SEA', C2: 'SEA CONSORTIUM SHIPPING LLC', rk: 19 },
  { C1: 'SEL', C2: 'SEA LEADER LLC', rk: 20 },
  { C1: 'SEM', C2: 'SEAMASTER MARITIME LLC', rk: 21 },
  { C1: 'SIM', C2: 'SIMATECH SHIPPING & FORWARDING L.L.C.', rk: 22 },
  { C1: 'SSA', C2: 'Sharaf shipping', rk: 23 },
  { C1: 'TWS', C2: 'Transworld Shipping and Logistics L.L.C.', rk: 24 },
  { C1: 'UAF', C2: 'UNITED AFRICA FEEDER LINE', rk: 25 },
  { C1: 'USA', C2: 'UNION SHIPPING AGENCIES', rk: 26 },
  { C1: 'WAH', C2: 'WAN HAI LINES LTD TAI (R.O.C)', rk: 27 },
  { C1: 'WOS', C2: 'West Oceanic Shipping Agencies L.L.C.', rk: 28 },
  { C1: 'WSS', C2: 'BARWIL DUBAI (L.L.C)', rk: 29 },
];

// Static dataset for Vessel Code lookup (sample subset)
const VESSEL_CODE_DATA = [
  { C1: 'ACTUAR', C2: 'ACTUARIA', rk: 0 },
  { C1: 'ADELIN', C2: 'ADELINA D', rk: 1 },
  { C1: 'ADMIRG', C2: 'ADMIRAL GLOBE', rk: 2 },
  { C1: 'AFRICX', C2: 'AFRICAN EXPRESS', rk: 3 },
  { C1: 'AGLAIA', C2: 'AGLAIA', rk: 4 },
  { C1: 'AKACIA', C2: 'AKACIA', rk: 5 },
  { C1: 'ALANA', C2: 'ALANA', rk: 6 },
  { C1: 'ALBERT', C2: 'ALBERTA', rk: 7 },
  { C1: 'ALION', C2: 'ALION', rk: 8 },
  { C1: 'ALLEGO', C2: 'ALLEGORIA', rk: 9 },
  { C1: 'ALRAYA', C2: 'ALRAYAN', rk: 10 },
  { C1: 'ALTONI', C2: 'ALTONIA', rk: 12 },
  { C1: 'AMAL', C2: 'AMALTHEA', rk: 14 },
  { C1: 'AMAZON', C2: 'MAERSK AMAZON', rk: 16 },
  { C1: 'APOLLO', C2: 'APOLLON', rk: 24 },
  { C1: 'APULIA', C2: 'APULIA', rk: 27 },
  { C1: 'ARIANA', C2: 'ARIANA', rk: 29 },
  { C1: 'ARTEMI', C2: 'ARTEMIS', rk: 31 },
  { C1: 'ATHENS', C2: 'ATHENS GLORY', rk: 33 },
  { C1: 'CALIST', C2: 'CALISTO', rk: 47 },
];

// Static dataset for Port Code lookup
const PORT_CODE_DATA = [
  { C1: 'AEAUH', C2: 'ABU DHABI-CITY', rk: 0 },
  { C1: 'AEDXO', C2: 'DUBAI OPL', rk: 1 },
  { C1: 'AEFJO', C2: 'FUJAIRAH OPL', rk: 2 },
  { C1: 'AEFJR', C2: 'FUJAIRAHI', rk: 3 },
  { C1: 'AEHZP', C2: 'HAMRIYA FREE ZONE PORT', rk: 4 },
  { C1: 'AEJEA', C2: 'JEBEL ALI', rk: 5 },
  { C1: 'AEKHL', C2: 'ABU DHABI - MINA KHALIFA', rk: 6 },
  { C1: 'AEKLF', C2: 'KHOR FAKKAN', rk: 7 },
  { C1: 'AEMKH', C2: 'Mina Khalid', rk: 8 },
  { C1: 'AEMRP', C2: 'Mina Rashid Port ', rk: 9 },
  { C1: 'AESHJ', C2: 'SHARJAH', rk: 10 },
  { C1: 'AESHO', C2: 'Sharjah Anchorage Area', rk: 11 },
  { C1: 'AEWDD', C2: 'DRYDOCKS WORLD DUBAI', rk: 12 },
  { C1: 'INMAA', C2: 'Chennai', rk: 13 },
  { C1: 'INNSA', C2: 'NHAVA SHEVA', rk: 14 },
  { C1: 'IQUQR', C2: 'UMM QASR', rk: 15 },
  { C1: 'MYPGU', C2: 'PASIR GUDANG', rk: 16 },
  { C1: 'MYPKG', C2: 'PORT KLANG, MALAYSIA', rk: 17 },
  { C1: 'MYTPP', C2: 'TANJUNG PELEPAS', rk: 18 },
  { C1: 'OMSLL', C2: 'SALALAH', rk: 19 },
  { C1: 'RAKP', C2: 'MINA SAQR', rk: 20 },
  { C1: 'SGSIN', C2: 'Singapore', rk: 21 },
  { C1: 'TGPEL', C2: 'TANJUNG PELEPAS', rk: 22 },
  { C1: 'TTSCN', C2: 'TRANSIT THROUGH SUEZ CANAL', rk: 23 },
];

// Static dataset for Terminal Code lookup (includes Dry Dock flag in C3)
const TERMINAL_CODE_DATA = [
  { C3: 'N', C1: 'FUJANCH', C2: 'ANCHORAGE A', rk: 0 },
];

// Static dataset for Primary Contact lookup
const PRIMARY_CONTACT_DATA = [
  { C1: 'CUST001', C2: 'John Smith', C3: 'john.smith@company.com', rk: 0 },
  {
    C1: 'CUST002',
    C2: 'Sarah Johnson',
    C3: 'sarah.johnson@shipping.com',
    rk: 1,
  },
  {
    C1: 'CUST003',
    C2: 'Michael Chen',
    C3: 'michael.chen@logistics.com',
    rk: 2,
  },
  { C1: 'CUST004', C2: 'Emma Williams', C3: 'emma.williams@marine.com', rk: 3 },
  { C1: 'CUST005', C2: 'David Brown', C3: 'david.brown@agency.com', rk: 4 },
  { C1: 'CUST006', C2: 'Lisa Davis', C3: 'lisa.davis@transport.com', rk: 5 },
  {
    C1: 'CUST007',
    C2: 'Robert Wilson',
    C3: 'robert.wilson@shipping.co',
    rk: 6,
  },
  {
    C1: 'CUST008',
    C2: 'Jennifer Garcia',
    C3: 'jennifer.garcia@marine.net',
    rk: 7,
  },
  {
    C1: 'CUST009',
    C2: 'James Martinez',
    C3: 'james.martinez@logistics.org',
    rk: 8,
  },
  {
    C1: 'CUST010',
    C2: 'Maria Rodriguez',
    C3: 'maria.rodriguez@agency.net',
    rk: 9,
  },
];

// Static dataset for Purpose of Visit lookup
const PURPOSE_OF_VISIT_DATA = [
  { C1: 'DRYDO', C2: 'DRYDOCK REPAIR SERVICES', rk: 0 },
  { C1: 'MTT', C2: 'Meeting with Vessel Captain', rk: 1 },
  { C1: 'VSM', C2: 'voyage start meeting', rk: 2 },
];

// Static dataset for Type of Service lookup
const TYPE_OF_SERVICE_DATA = [
  { C1: 'AES', C2: 'AGENT ESCORT SERVICES FOR CREW', rk: 0 },
  { C1: 'AGA', C2: 'AGENCY FEE - ADDITIONAL AFTER 48HRS', rk: 1 },
  { C1: 'AGN', C2: 'AGENCY FEE', rk: 2 },
  { C1: 'AGO', C2: 'AGENCY FEE - OPL', rk: 3 },
  { C1: 'AGT', C2: 'AGENCY FEE - TERMINAL', rk: 4 },
  { C1: 'ANC', C2: 'AGENCY FEE - ANCHORAGE', rk: 5 },
  { C1: 'ASV', C2: 'ADMIN SERVICE FEE', rk: 6 },
  { C1: 'ATF', C2: 'AGENT TRANSPORTATION FEE', rk: 7 },
  { C1: 'BDC', C2: 'BUNKER DELIVERY COORDINATION', rk: 8 },
  { C1: 'CAH', C2: 'CARGO HANDLING', rk: 9 },
  { C1: 'CAN', C2: 'CRANE HIRE', rk: 10 },
  { C1: 'CID', C2: 'CRIMINAL INVESTIGATION DEPARTMENT FEE', rk: 11 },
  { C1: 'COA', C2: 'COURIER ARRANGEMENT', rk: 12 },
  { C1: 'COU', C2: 'COURIER', rk: 13 },
  { C1: 'CTD', C2: 'CREW TO DOCTOR', rk: 14 },
  { C1: 'CTM', C2: 'CASH TO MASTER', rk: 15 },
  { C1: 'DAF', C2: 'DRY DOCKS WORLD DUBAI ATTENDANCE FEE', rk: 16 },
  { C1: 'DCV', C2: 'COVID TEST CHARGES', rk: 17 },
  { C1: 'DNC', C2: 'NOC FROM VESSEL CHARTER AGENT', rk: 18 },
  { C1: 'DRV', C2: 'DRYDOCK VISIT', rk: 19 },
  { C1: 'DUT', C2: 'IMPORT DUTY AND VAT CHARGES', rk: 20 },
  { C1: 'EHS', C2: 'NOC FROM EHS-PCFC', rk: 21 },
  { C1: 'EXT', C2: 'EXIT STAMP FEES', rk: 22 },
  { C1: 'FWA', C2: 'FRESH WATER ANALYSIS', rk: 23 },
  { C1: 'FWC', C2: 'FRESH WATER COORDINATION', rk: 24 },
  { C1: 'FWD', C2: 'NATIONAL FORWARDER', rk: 25 },
  { C1: 'FWS', C2: 'FRESH WATER SUPPLY', rk: 26 },
  { C1: 'GBD', C2: 'GARBAGE DISPOSAL', rk: 27 },
  { C1: 'GST', C2: 'GST PAYMENT FOR COURIER ITEMS', rk: 28 },
  { C1: 'GTP', C2: 'GATE PASS', rk: 29 },
  { C1: 'HTL', C2: 'HOTEL', rk: 30 },
  { C1: 'HTV', C2: 'HOTEL STAY - VATABLE', rk: 31 },
  { C1: 'LCB', C2: 'LAUNCH BOAT', rk: 32 },
  { C1: 'LCS', C2: 'LAUNCH COORDINATION SERVICE', rk: 33 },
  { C1: 'LOB', C2: 'LOST BAGGAGE', rk: 34 },
  { C1: 'MAR', C2: 'MARINE DEPARTMENT FEE', rk: 35 },
  { C1: 'MED', C2: 'MEDICAL BILL', rk: 36 },
  { C1: 'MIS', C2: 'MISCELLANEOUS', rk: 37 },
  {
    C1: 'NOC',
    C2: 'JEBEL ALI TERMINALS NOC REQUEST ON BEHALF OF OTHER  PARTIES',
    rk: 38,
  },
  { C1: 'OMV', C2: 'OWNERS MATTER ATTENDANCE TO VESSEL', rk: 39 },
  { C1: 'OPL', C2: 'OUT PORT LIMIT', rk: 40 },
  { C1: 'PAR', C2: 'PARCEL DELIVERY/COLLECTION', rk: 41 },
  { C1: 'PAX', C2: 'PASSENGER SIGN ON/OFF', rk: 42 },
  { C1: 'PLT', C2: 'PILOTAGE', rk: 43 },
  { C1: 'POD', C2: 'PORT DUES', rk: 44 },
  { C1: 'PTP', C2: 'PORT PASS', rk: 45 },
  { C1: 'PVN', C2: 'PROVISIONS DELIVERY', rk: 46 },
  { C1: 'RSS', C2: 'RENEWAL SHIP CERTIFICATE', rk: 47 },
  { C1: 'SCC', C2: 'SHIP CHANDELLING COORDINATION', rk: 48 },
  { C1: 'SPC', C2: 'SPARE PARTS PICKUP', rk: 49 },
  { C1: 'SPF', C2: 'SAILOR PERMIT FEE', rk: 50 },
  { C1: 'SPP', C2: 'SPARE PARTS DELIVERY', rk: 51 },
  { C1: 'SSA', C2: 'SHIP SANITATION CERTIFICATE AGENCY CHARGES', rk: 52 },
  { C1: 'SSC', C2: 'SHIP SANITATION CERTIFICATE CHARGES', rk: 53 },
  { C1: 'SSP', C2: 'SAILOR SHORE PASS', rk: 54 },
  { C1: 'TPP', C2: 'TANJUNG PELEPAS MISC CHARGES', rk: 55 },
  { C1: 'TPT', C2: 'TRANSPORT STF', rk: 56 },
  { C1: 'TRA', C2: 'TRANSFER', rk: 57 },
  { C1: 'TRI', C2: 'TRANSPORT', rk: 58 },
  { C1: 'TRS', C2: 'TRANSPORT - STAFF', rk: 59 },
  { C1: 'TTD', C2: 'TRANSPORT TO DOCTOR', rk: 60 },
  { C1: 'VCC', C2: 'VISA CANCELLATION CHARGES', rk: 61 },
  { C1: 'VEP', C2: 'VESSEL ENTRY PERMIT STAMP FEE', rk: 62 },
  { C1: 'VIC', C2: 'VISA CHARGES', rk: 63 },
];

// Static dataset for Currency lookup
const CURRENCY_DATA = [
  { C1: 'AED', C2: 'UAE DIRHAM', rk: 0 },
  { C1: 'EUR', C2: 'EURO', rk: 1 },
  { C1: 'INR', C2: 'INDIAN RUPEES', rk: 2 },
  { C1: 'MYR', C2: 'MALAYSIAN  RINGGIT', rk: 3 },
  { C1: 'SGD', C2: 'SINGAPORE DOLLARS', rk: 4 },
  { C1: 'USD', C2: 'US DOLLARS', rk: 5 },
];

// Static dataset for Classification lookup
const CLASSIFICATION_DATA = [
  { C1: 'LR', C2: "Lloyd's Register", rk: 0 },
  { C1: 'DNV', C2: 'Det Norske Veritas', rk: 1 },
  { C1: 'ABS', C2: 'American Bureau of Shipping', rk: 2 },
  { C1: 'BV', C2: 'Bureau Veritas', rk: 3 },
  { C1: 'GL', C2: 'Germanischer Lloyd', rk: 4 },
  { C1: 'NK', C2: 'Nippon Kaiji Kyokai', rk: 5 },
  { C1: 'RINA', C2: 'Registro Italiano Navale', rk: 6 },
  { C1: 'CCS', C2: 'China Classification Society', rk: 7 },
  { C1: 'KR', C2: 'Korean Register', rk: 8 },
  { C1: 'IRS', C2: 'Indian Register of Shipping', rk: 9 },
];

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

const VHS: React.FC = () => {
  const [activeTab, setActiveTab] = useState('sign-on');
  const [activeModule, setActiveModule] = useState<ModuleKey>('home');
  const [moduleTabs, setModuleTabs] = useState<
    { key: ModuleKey; label: string; pinned?: boolean }[]
  >([]);
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState('Search');
  const [rowDataSignOn, setRowDataSignOn] = useState([]);
  const gridRefSignOn = useRef<AgGridReact<any>>(null);
  const sizeSignOn: any = 'h-[calc(100vh-350px)]';
  const [moduleTemplateSignOn] = useState('sign-on');
  const [loadingSignOn] = useState(false);
  const [searchLoadingSignOn] = useState(false);
  const [computedExcelNameSignOn] = useState('sign-on');
  // Lookup grid states
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);
  const gridRefLookup = useRef<AgGridReact<any>>(null);
  const [selectedLookupRow, setSelectedLookupRow] = useState<any | null>(null);
  const [lookupContext, setLookupContext] = useState<string>('');

  // Controlled fields to receive lookup selections
  const [managementCompany, setManagementCompany] = useState<string>('');
  const [charterAgentCode, setCharterAgentCode] = useState<string>('');
  const [charterAgentName, setCharterAgentName] = useState<string>('');
  const [vesselCode, setVesselCode] = useState<string>('');
  const [vesselName, setVesselName] = useState<string>('');
  const [portCode, setPortCode] = useState<string>('');
  const [portName, setPortName] = useState<string>('');
  const [terminalCode, setTerminalCode] = useState<string>('');
  const [terminalName, setTerminalName] = useState<string>('');
  const [nextPoc, setNextPoc] = useState<string>('');
  const [primaryContact, setPrimaryContact] = useState<string>('');

  const openLookup = (title?: string) => {
    if (title) {
      setLookupTitle(title);
      setLookupContext(title);
    }
    // Prepare lookup grid based on context
    if (title && title.includes('Management Company')) {
      setLookupColumnDefs([
        {
          headerName: 'Mgmt Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Mgmt Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
        {
          headerName: 'Country',
          field: 'C3',
          sortable: true,
          filter: true,
          flex: 0.8,
        },
        {
          headerName: 'City',
          field: 'C4',
          sortable: true,
          filter: true,
          flex: 1,
        },
      ]);
      setLookupRowData(MANAGEMENT_COMPANY_DATA);
    } else if (title && title.includes('Charter Agent')) {
      setLookupColumnDefs([
        {
          headerName: 'Operator Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Operator Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(CHARTER_AGENT_DATA);
    } else if (title && title.includes('Vessel Code')) {
      setLookupColumnDefs([
        {
          headerName: 'Vessel Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Vessel Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(VESSEL_CODE_DATA);
    } else if (title && title.includes('Port Code')) {
      setLookupColumnDefs([
        {
          headerName: 'Port Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Port Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(PORT_CODE_DATA);
    } else if (title && title.includes('Next Port Of Call')) {
      setLookupColumnDefs([
        {
          headerName: 'Port Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Port Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(PORT_CODE_DATA);
    } else if (title && title.includes('Primary Contact')) {
      setLookupColumnDefs([
        {
          headerName: 'Customer Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Contact Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
        {
          headerName: 'Email',
          field: 'C3',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(PRIMARY_CONTACT_DATA);
    } else if (title && title.includes('Purpose Of Visit')) {
      setLookupColumnDefs([
        {
          headerName: 'Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Purpose of Visit',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 3,
        },
      ]);
      setLookupRowData(PURPOSE_OF_VISIT_DATA);
    } else if (title && title.includes('Type Of Service')) {
      setLookupColumnDefs([
        {
          headerName: 'Service Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Service Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 3,
        },
      ]);
      setLookupRowData(TYPE_OF_SERVICE_DATA);
    } else if (title && title.includes('Currency')) {
      setLookupColumnDefs([
        {
          headerName: 'Currency Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Currency Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(CURRENCY_DATA);
    } else if (title && title.includes('Arrived From')) {
      setLookupColumnDefs([
        {
          headerName: 'Port Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Port Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(PORT_CODE_DATA);
    } else if (title && title.includes('Classification')) {
      setLookupColumnDefs([
        {
          headerName: 'Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Classification',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
      ]);
      setLookupRowData(CLASSIFICATION_DATA);
    } else if (title && title.includes('Terminal Code')) {
      setLookupColumnDefs([
        {
          headerName: 'Terminal Code',
          field: 'C1',
          sortable: true,
          filter: true,
          flex: 1,
        },
        {
          headerName: 'Terminal Name',
          field: 'C2',
          sortable: true,
          filter: true,
          flex: 2,
        },
        {
          headerName: 'Dry Dock',
          field: 'dryDock',
          sortable: true,
          filter: true,
          flex: 1,
        },
      ]);
      // Map C3 to Dry Dock flag (Y -> YES, otherwise NO)
      setLookupRowData(
        TERMINAL_CODE_DATA.map((r) => ({
          ...r,
          dryDock: r.C3 === 'Y' ? 'YES' : 'NO',
        })),
      );
    } else {
      setLookupColumnDefs([]);
      setLookupRowData([]);
    }
    setSelectedLookupRow(null);
    setIsLookupOpen(true);
  };
  const closeLookup = () => setIsLookupOpen(false);

  const handleLookupRowClick = useCallback((params: any) => {
    setSelectedLookupRow(params?.data || null);
  }, []);

  const handleLookupOk = useCallback(() => {
    if (!selectedLookupRow) {
      setIsLookupOpen(false);
      return;
    }
    // Management Company
    if (lookupContext.includes('Management Company')) {
      const value = selectedLookupRow.C2 || selectedLookupRow.mgmtName || '';
      setManagementCompany(value);
    }
    // Charter Agent (Operator)
    else if (lookupContext.includes('Charter Agent')) {
      setCharterAgentCode(
        selectedLookupRow.C1 || selectedLookupRow.operatorCode || '',
      );
      setCharterAgentName(
        selectedLookupRow.C2 || selectedLookupRow.operatorName || '',
      );
    }
    // Vessel Code
    else if (lookupContext.includes('Vessel Code')) {
      setVesselCode(selectedLookupRow.C1 || '');
      setVesselName(selectedLookupRow.C2 || '');
    }
    // Port Code
    else if (lookupContext.includes('Port Code')) {
      setPortCode(selectedLookupRow.C1 || '');
      setPortName(selectedLookupRow.C2 || '');
    }
    // Next Port Of Call
    else if (lookupContext.includes('Next Port Of Call')) {
      setNextPoc(
        selectedLookupRow.C2 ||
          selectedLookupRow.portName ||
          selectedLookupRow.C1 ||
          '',
      );
    }
    // Primary Contact
    else if (lookupContext.includes('Primary Contact')) {
      setPrimaryContact(
        selectedLookupRow.C2 || selectedLookupRow.contactName || '',
      );
    }
    // Terminal Code
    else if (lookupContext.includes('Terminal Code')) {
      setTerminalCode(selectedLookupRow.C1 || '');
      const dryDock = selectedLookupRow.C3 === 'Y' ? ' (Dry Dock)' : '';
      setTerminalName((selectedLookupRow.C2 || '') + dryDock);
    }
    setIsLookupOpen(false);
    setSelectedLookupRow(null);
  }, [lookupContext, selectedLookupRow]);

  const openModuleTab = (key: ModuleKey) => {
    setModuleTabs((prev) =>
      prev.some((t) => t.key === key)
        ? prev
        : [
            ...prev,
            {
              key,
              label:
                key === 'visa-process'
                  ? 'Visa Process'
                  : key === 'hotel-booking'
                    ? 'Hotel Booking'
                    : key === 'transport-booking'
                      ? 'Transport Booking'
                      : key === 'doctor-appointment'
                        ? 'Doctor Appointment'
                        : key === 'hospitalization'
                          ? 'Hospitalization'
                          : key === 'status-report'
                            ? 'Status Report'
                            : 'Service Registration',
            },
          ],
    );
    setActiveModule(key);
  };

  const closeModuleTab = (key: ModuleKey) => {
    const tab = moduleTabs.find((t) => t.key === key);
    if (tab?.pinned) return;
    const next = moduleTabs.filter((t) => t.key !== key);
    setModuleTabs(next);
    if (activeModule === key) setActiveModule('home');
  };

  const togglePinTab = (key: ModuleKey) => {
    setModuleTabs((prev) =>
      prev.map((t) => (t.key === key ? { ...t, pinned: !t.pinned } : t)),
    );
  };

  // Validation schema removed for this view

  const { control } = useForm<any>({
    defaultValues: {
      visa: 'YES',
      signOnGender: 'Male',
      signOffGender: 'Male',
      signOnVisa: 'YES',
      signOnHotel: 'YES',
      signOnTransport: 'YES',
      sicknessType: 'Dental',
      visitorsGender: 'Male',
      visitors2Gender: 'Male',
      visaHotelRequired: 'YES',
      visaTransportRequired: 'YES',
      visitorsVisaRequired: 'YES',
      visitorsHotelRequired: 'YES',
      visitorsTransportRequired: 'YES',
      visitorsGatePassRequired: 'YES',
      visitorsToolPassRequired: 'YES',
    },
  });

  const openInNewTab = (key: ModuleKey) => {
    const path =
      key === 'visa-process'
        ? '/visa-process'
        : key === 'hotel-booking'
          ? '/hotel-booking'
          : key === 'transport-booking'
            ? '/transport-booking'
            : key === 'doctor-appointment'
              ? '/doctor-appointment'
              : key === 'status-report'
                ? '/status-report'
                : '/service-registration';
    window.open(path, '_blank', 'noopener');
  };

  const onGridReadySignOn = useCallback(async () => {
    setRowDataSignOn(rowDataSignOn || []);
  }, [rowDataSignOn]);

  const onRowClickedSignOn = useCallback((params: any) => {
    console.log(params);
  }, []);

  // Sign On grid columns
  const signOnColumnDefs: ColDef[] = [
    {
      headerName: 'Upload/Download',
      field: 'uploadDownload',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Name',
      field: 'name',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Middle Name',
      field: 'middleName',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Surname',
      field: 'surname',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Gender',
      field: 'gender',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'D.O.B',
      field: 'dob',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Place Of Birth',
      field: 'placeOfBirth',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Religion Name',
      field: 'religionName',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Rank Name',
      field: 'rankName',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Nationality Name',
      field: 'nationalityName',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Mobile No',
      field: 'mobileNo',
      sortable: true,
      filter: true,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'E-mail Id',
      field: 'emailId',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Passport No',
      field: 'passportNo',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Valid From',
      field: 'validFrom1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Valid To',
      field: 'validTo1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Seaman Book',
      field: 'seamanBook',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Valid From',
      field: 'validFrom2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Valid To',
      field: 'validTo2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Visa Required',
      field: 'visaRequired',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Hotel Required',
      field: 'hotelRequired',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Transport Required',
      field: 'transportRequired',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Flight No',
      field: 'flightNo1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Location',
      field: 'fromLocation1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Date',
      field: 'fromDate1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Location',
      field: 'toLocation1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Date',
      field: 'toDate1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Flight No',
      field: 'flightNo2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Location',
      field: 'fromLocation2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Date',
      field: 'fromDate2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Location',
      field: 'toLocation2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Date',
      field: 'toDate2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Flight No',
      field: 'flightNo3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Location',
      field: 'fromLocation3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'From Date',
      field: 'fromDate3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Location',
      field: 'toLocation3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'To Date',
      field: 'toDate3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'PNR No',
      field: 'pnrNo1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'PNR No',
      field: 'pnrNo2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'PNR No',
      field: 'pnrNo3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Airline Names',
      field: 'airlineNames1',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Airline Names',
      field: 'airlineNames2',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Airline Names',
      field: 'airlineNames3',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Created User',
      field: 'createdUser',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Created Date',
      field: 'createdDate',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Updated User',
      field: 'updatedUser',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Updated Date',
      field: 'updatedDate',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
    {
      headerName: 'Invoiced',
      field: 'invoiced',
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    },
  ];

  // Services menu items
  const servicesMenu = (
    <Menu>
      <Menu.Item key="facts-gate">
        <a href="#">Facts Gate</a>
      </Menu.Item>
      <Menu.Item key="service-registration">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('service-registration');
          }}
        >
          Service Registration
        </a>
      </Menu.Item>
      <Menu.Item key="visa-process">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('visa-process');
          }}
        >
          {'Visa Process'}
        </a>
      </Menu.Item>
      <Menu.Item key="hotel-booking">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('hotel-booking');
          }}
        >
          Hotel Booking
        </a>
      </Menu.Item>
      <Menu.Item key="status-report">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('status-report');
          }}
        >
          Status Report
        </a>
      </Menu.Item>
      <Menu.Item key="transport-booking">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('transport-booking');
          }}
        >
          Transport Booking
        </a>
      </Menu.Item>
      <Menu.Item key="doctor-appointment">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('doctor-appointment');
          }}
        >
          Doctor Appointment
        </a>
      </Menu.Item>
      <Menu.Item key="hospitalization">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            openModuleTab('hospitalization');
          }}
        >
          Hospitalization Registration
        </a>
      </Menu.Item>
    </Menu>
  );

  // Accounting menu items
  const accountingMenu = (
    <Menu>
      <Menu.ItemGroup title="General">
        <Menu.Item key="owners-vendors">
          <a href="#">Owners/Vendors Contract</a>
        </Menu.Item>
        <Menu.Item key="service-invoice">
          <a href="#">Service Invoice</a>
        </Menu.Item>
        <Menu.Item key="service-receipt">
          <a href="#">Service Receipt</a>
        </Menu.Item>
        <Menu.Item key="payable-invoice">
          <a href="#">Payable Invoice</a>
        </Menu.Item>
        <Menu.Item key="payable-payments">
          <a href="#">Payable Payments</a>
        </Menu.Item>
      </Menu.ItemGroup>
      <Menu.ItemGroup title="Bank Process">
        <Menu.Item key="cheque-deposit">
          <a href="#">Cheque Deposit</a>
        </Menu.Item>
        <Menu.Item key="cheque-realization">
          <a href="#">Cheque Realization</a>
        </Menu.Item>
      </Menu.ItemGroup>
      <Menu.ItemGroup title="Reports">
        <Menu.Item key="accounts-receivable">
          <a href="#">Accounts Receivable</a>
        </Menu.Item>
        <Menu.Item key="accounts-payable">
          <a href="#">Accounts Payable</a>
        </Menu.Item>
      </Menu.ItemGroup>
    </Menu>
  );

  return (
    <>
      <div className="vessel-husb-system">
        <Header
          onSelectModule={(k) => openModuleTab(k)}
          servicesMenu={servicesMenu}
          accountingMenu={accountingMenu}
        />

        {/* Module Tabs (Service Registration + Visa Process) */}
        <div className="module-tabs ">
          <Tooltip title="Home/Dashboard">
            <span
              className={`module-tab ${activeModule === 'home' ? 'active' : ''}`}
              onClick={() => setActiveModule('home')}
            >
              🏠
            </span>
          </Tooltip>
          {moduleTabs.map((t) => (
            <div
              key={t.key}
              className={`module-tab  ${
                activeModule === t.key ? 'active' : ''
              } ${t.pinned ? 'pinned' : ''}`}
              onClick={() => setActiveModule(t.key)}
            >
              <span>{t.label}</span>
              <span className="tab-actions ">
                <span
                  className="tab-action"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInNewTab(t.key);
                  }}
                  title="Open in new tab"
                >
                  <ExportOutlined style={{ fontSize: 14 }} />
                </span>
                <span
                  className={`tab-action pin`}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePinTab(t.key);
                  }}
                  title={t.pinned ? 'Unpin' : 'Pin'}
                >
                  <PushpinOutlined rotate={-45} style={{ fontSize: 14 }} />
                </span>
                <span
                  className="tab-action "
                  onClick={(e) => {
                    e.stopPropagation();
                    closeModuleTab(t.key);
                  }}
                  title="Close"
                >
                  <CloseOutlined style={{ fontSize: 14 }} />
                </span>
              </span>
            </div>
          ))}
        </div>

        <div className="main-content">
          {activeModule === 'home' ? (
            <div className="sign-on-form">
              <Home />
            </div>
          ) : activeModule === 'service-registration' ? (
            <>
              {/* Toolbar */}
              <div className="toolbar">
                <Tooltip title="New (ALT + N)">
                  <button className="toolbar-btn">
                    <FileAddOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Search (ALT + H)">
                  <button className="toolbar-btn" aria-label="Search">
                    <SearchOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Export (ALT + O)">
                  <button className="toolbar-btn">
                    <FileTextOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Edit (ALT + I)">
                  <button className="toolbar-btn">
                    <EditOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Delete (ALT + D)">
                  <button className="toolbar-btn">
                    <DeleteOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Cancel (ALT + E)">
                  <button className="toolbar-btn">
                    <UndoOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Save (ALT + S)">
                  <button className="toolbar-btn">
                    <SaveOutlined />
                  </button>
                </Tooltip>

                <Tooltip title="Print (ALT + P)">
                  <button className="toolbar-btn">
                    <PrinterOutlined />
                  </button>
                </Tooltip>

                <Tooltip title="First Record (ALT + PAGEUP)">
                  <button className="toolbar-btn">
                    <DoubleLeftOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Previous Record (ALT + LEFT)">
                  <button className="toolbar-btn">
                    <LeftOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Next Record (ALT + RIGHT)">
                  <button className="toolbar-btn">
                    <RightOutlined />
                  </button>
                </Tooltip>
                <Tooltip title="Last Record (ALT + PAGEDOWN)">
                  <button className="toolbar-btn">
                    <DoubleRightOutlined />
                  </button>
                </Tooltip>

                <div className="status-indicators">
                  <div className="status-indicator">
                    <div className="status-color active"></div>
                    <span>Active</span>
                  </div>
                  <div className="status-indicator">
                    <div className="status-color cancelled"></div>
                    <span>Cancelled</span>
                  </div>
                  <button
                    style={{
                      background: '#56B494',
                      color: 'white',
                      padding: '4px 12px',
                      border: 'none',
                      borderRadius: '4px',
                    }}
                  >
                    Import Excel
                  </button>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      openModuleTab('visa-process');
                    }}
                    className="link-btn"
                    aria-label="Visa Process"
                  >
                    <ExportOutlined style={{ color: '#fff', fontSize: 14 }} />
                    <span>Visa Process</span>
                  </a>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      openModuleTab('hotel-booking');
                    }}
                    className="link-btn"
                    aria-label="Hotel Booking"
                  >
                    <ExportOutlined style={{ color: '#fff', fontSize: 14 }} />
                    <span>Hotel Booking</span>
                  </a>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      openModuleTab('transport-booking');
                    }}
                    className="link-btn"
                    aria-label="Transport"
                  >
                    <ExportOutlined style={{ color: '#fff', fontSize: 14 }} />
                    <span>Transport</span>
                  </a>
                </div>
              </div>

              {/* Main Form */}
              <div className="main-form">
                {/* First Row: responsive fields */}
                <Row
                  gutter={16}
                  className="mainform-row"
                  style={{ marginBottom: '16px' }}
                >
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <PrlInput
                      label={'Reference No'}
                      labelClassName="text-xs"
                      required
                      hidetooltip
                      className="h-6"
                      cssClassWrapper="mb-1"
                      errorClassName="text-red-500"
                    />
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <div className="form-group">
                      <label>Date</label>
                      <DatePicker
                        style={{ width: '100%' }}
                        format="DD/MM/YYYY"
                        size="small"
                        placeholder=""
                      />
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                    <PrlInput
                      label="Management Company"
                      value={managementCompany}
                      onChange={(e) => setManagementCompany(e.target.value)}
                      style={{ flex: 1 }}
                      labelClassName="text-xs"
                      suffix={
                        <SearchOutlined
                          onClick={() =>
                            openLookup('Search Management Company')
                          }
                        />
                      }
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={8}>
                    <div className="form-group">
                      <label>Charter Agent</label>
                      <Row gutter={6}>
                        <Col xs={10} sm={8} md={8} lg={8} xl={8}>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <input
                              type="text"
                              value={charterAgentCode}
                              onChange={(e) =>
                                setCharterAgentCode(e.target.value)
                              }
                              style={{ width: '100%' }}
                            />
                            <Tooltip title="Search Charter Agent">
                              <button
                                className="lookup-btn"
                                aria-label="Search Charter Agent"
                                onClick={() =>
                                  openLookup('Search Charter Agent')
                                }
                              >
                                <SearchOutlined />
                              </button>
                            </Tooltip>
                          </div>
                        </Col>
                        <Col xs={14} sm={16} md={16} lg={16} xl={16}>
                          <input
                            type="text"
                            value={charterAgentName}
                            onChange={(e) =>
                              setCharterAgentName(e.target.value)
                            }
                            style={{ width: '100%' }}
                          />
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={8}>
                    <div className="form-group">
                      <label>Vessel Code</label>
                      <Row gutter={6}>
                        <Col xs={10} sm={8} md={8} lg={8} xl={8}>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <input
                              type="text"
                              value={vesselCode}
                              onChange={(e) => setVesselCode(e.target.value)}
                              style={{ width: '100%' }}
                            />
                            <Tooltip title="Search Vessel Code">
                              <button
                                className="lookup-btn"
                                aria-label="Search Vessel Code"
                                onClick={() => openLookup('Search Vessel Code')}
                              >
                                <SearchOutlined />
                              </button>
                            </Tooltip>
                          </div>
                        </Col>
                        <Col xs={14} sm={16} md={16} lg={16} xl={16}>
                          <input
                            type="text"
                            value={vesselName}
                            onChange={(e) => setVesselName(e.target.value)}
                            style={{ width: '100%' }}
                          />
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <PrlInput label="Voyage No" />
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <PrlInput label="Bound" />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={8}>
                    <div className="form-group">
                      <label>Port Code</label>
                      <Row gutter={6}>
                        <Col xs={10} sm={8} md={8} lg={8} xl={8}>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <input
                              type="text"
                              value={portCode}
                              onChange={(e) => setPortCode(e.target.value)}
                              style={{ width: '100%' }}
                            />
                            <Tooltip title="Search Port Code">
                              <button
                                className="lookup-btn"
                                aria-label="Search Port Code"
                                onClick={() => openLookup('Search Port Code')}
                              >
                                <SearchOutlined />
                              </button>
                            </Tooltip>
                          </div>
                        </Col>
                        <Col xs={14} sm={16} md={16} lg={16} xl={16}>
                          <input
                            type="text"
                            value={portName}
                            onChange={(e) => setPortName(e.target.value)}
                            style={{ width: '100%' }}
                          />
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={12} xl={8}>
                    <div className="form-group">
                      <label>Terminal Code</label>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <input
                          type="text"
                          value={terminalCode}
                          onChange={(e) => setTerminalCode(e.target.value)}
                          style={{ width: '100px' }}
                        />
                        <Tooltip title="Search Terminal Code">
                          <button
                            className="lookup-btn"
                            aria-label="Search Terminal Code"
                            onClick={() => openLookup('Search Terminal Code')}
                          >
                            <SearchOutlined />
                          </button>
                        </Tooltip>
                        <input
                          type="text"
                          value={terminalName}
                          onChange={(e) => setTerminalName(e.target.value)}
                          style={{ flex: 1 }}
                        />
                      </div>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                    <div
                      className="checkbox-group"
                      style={{ marginTop: '20px' }}
                    >
                      <input type="checkbox" />
                      <label>Dry Dock</label>
                    </div>
                  </Col>
                </Row>

                <Row
                  gutter={16}
                  className="mainform-row"
                  style={{ marginBottom: '16px' }}
                >
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <div className="form-group">
                      <label>ETA</label>
                      <DatePicker
                        style={{ width: '100%' }}
                        format="DD/MM/YYYY"
                        size="small"
                        placeholder=""
                      />
                    </div>
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <div className="form-group">
                      <label>ETB</label>
                      <DatePicker
                        style={{ width: '100%' }}
                        format="DD/MM/YYYY"
                        size="small"
                        placeholder=""
                      />
                    </div>
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2}>
                    <div className="form-group">
                      <label>ETD</label>
                      <DatePicker
                        style={{ width: '100%' }}
                        format="DD/MM/YYYY"
                        size="small"
                        placeholder=""
                      />
                    </div>
                  </Col>
                  <Col xs={8} sm={6} md={4} lg={2} />

                  <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                    <PrlInput label="Next Port Of Call"
                    value={nextPoc}
                    style={{flex: 1}}
                    onChange={(e) => setNextPoc(e.target.value)}
                    suffix={<SearchOutlined  onClick={() => openLookup('Search Next Port Of Call')}/>}
                    />
                   
                  </Col>
                  <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                    <PrlInput label="Primary Contact"
                    value={primaryContact}
                    style={{flex: 1}}
                    onChange={(e) => setPrimaryContact(e.target.value)}
                    suffix={<SearchOutlined  onClick={() => openLookup('Search Primary Contact')}/>}
                    />
                  </Col>
                </Row>
              </div>

              {/* Tabs */}
              <div className="tab-nav">
                <div
                  className={`tab ${activeTab === 'sign-on' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sign-on')}
                >
                  Sign On
                </div>
                <div
                  className={`tab ${activeTab === 'sign-off' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sign-off')}
                >
                  Sign Off
                </div>
                <div
                  className={`tab ${activeTab === 'visitors' ? 'active' : ''}`}
                  onClick={() => setActiveTab('visitors')}
                >
                  Visitors
                </div>
                <div
                  className={`tab ${activeTab === 'medical' ? 'active' : ''}`}
                  onClick={() => setActiveTab('medical')}
                >
                  Medical Visit
                </div>
                <div
                  className={`tab ${activeTab === 'others' ? 'active' : ''}`}
                  onClick={() => setActiveTab('others')}
                >
                  Others
                </div>
                <div className="tab disabled">Crew/Passengers</div>
                <div
                  className={`tab ${
                    activeTab === 'vessel-details' ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab('vessel-details')}
                >
                  Vessel Details / Print Out
                </div>
              </div>

              {/* Sign On Form or Visa Process Module to the right */}
              {activeModule === 'service-registration' &&
                activeTab === 'sign-on' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="signon-row">
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Middle Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Surname" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                      
                              <PrlSelect label="Gender"
                                size="small"
                                defaultValue={'Male'}
                                options={[
                                  { value: 'Male', label: 'Male' },
                                  { value: 'Female', label: 'Female' },
                                  { value: 'Other', label: 'Other' },
                                ]}
                              />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>D.O.B</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput  label="Place Of Birth"/>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Religion"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Nationality" />
                      </Col>

                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Rank"  />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Passport No" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Seaman Book"  />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="E-mail Id"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <div className="info-group">
                          <label>Mobile No</label>
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <input type="text" style={{ width: '50px', borderRadius: '6px' }}  />
                            <input type="text" style={{ flex: 1, borderRadius: '6px' }} />
                          </div>
                        </div>
                      </Col>

                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Visa</label>
                          <Controller
                            name="signOnVisa"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Hotel</label>
                          <Controller
                            name="signOnHotel"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Transport</label>
                          <Controller
                            name="signOnTransport"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                    </Row>
                    {/* Flight Information */}
                    <div className="flight-info">
                      <Row gutter={12} className="flight-row-grid">
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location"  />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No"  />
                      </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No"  />
                        </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location"  />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No"  />
                        </Col>
                      </Row>
                    </div>

                    <div className="flight-actions">
                      <Tooltip title="Add New Flight Entry">
                        <button className="action-btn add-btn">+ Add</button>
                      </Tooltip>
                      <Tooltip title="Remove Flight Entry">
                        <button className="action-btn remove-btn">
                          - Remove
                        </button>
                      </Tooltip>
                      <Tooltip title="Clear All Flight Entries">
                        <button className="action-btn clear-btn">
                          ⟲ Clear
                        </button>
                      </Tooltip>
                    </div>

                    {/* Data Grid */}
                    <div
                      className="ag-theme-quartz"
                      style={{ height: 300, width: '100%' }}
                    >
                      <AgGridClientSide
                        tabName="sign-on"
                        gridRef={gridRefSignOn}
                        gridApi={gridRefSignOn}
                        columnDefs={signOnColumnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeSignOn}
                        fetchRowData={onGridReadySignOn}
                        rowData={rowDataSignOn}
                        onRowClicked={onRowClickedSignOn}
                        moduleTemplate={moduleTemplateSignOn}
                        isLoading={loadingSignOn || searchLoadingSignOn} // Pass loading state to control the spinner
                        showEmail
                        excelName={computedExcelNameSignOn}
                      />
                    </div>
                  </div>
                )}

              {/* Vessel Details / Print Out */}
              {activeModule === 'service-registration' &&
                activeTab === 'vessel-details' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="vessel-details-row">
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Quay No"  />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Official Registration No"  />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Captains Name"  />
                      </Col>
                      <Col
                        xs={8}
                        sm={6}
                        md={4}
                        lg={2}
                        style={{ marginTop: '8px' }}
                      >
                        <div className="info-group">
                          <label>No of Passengers</label>
                          <input
                            type="number"
                            defaultValue={0}
                            min={0}
                            onKeyDown={(e) => {
                              if (
                                e.key === '-' ||
                                e.key === 'e' ||
                                e.key === '+'
                              ) {
                                e.preventDefault();
                              }
                            }}
                            onInput={(e) => {
                              const target = e.target as HTMLInputElement;
                              if (Number(target.value) < 0) target.value = '0';
                            }}
                          />
                        </div>
                      </Col>
                      <Col
                        xs={8}
                        sm={6}
                        md={4}
                        lg={2}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Est.Card No"  />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Navigation License"  />
                      </Col>

                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Box No"  />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="IMO No"  />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                        <PrlInput label="Arrived From"
                        value={''}
                        style={{flex: 1}}
                        suffix={<SearchOutlined  onClick={() => openLookup('Search Arrived From')}/>}
                        />
                      </Col>
                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                          <PrlInput label="Nationality"  />
                      </Col>
                      <Col
                        xs={8}
                        sm={6}
                        md={4}
                        lg={2}
                        style={{ marginTop: '8px' }}
                      >
                        <div className="info-group">
                          <label>No of Crews</label>
                          <input
                            type="number"
                            defaultValue={0}
                            min={0}
                            onKeyDown={(e) => {
                              if (
                                e.key === '-' ||
                                e.key === 'e' ||
                                e.key === '+'
                              ) {
                                e.preventDefault();
                              }
                            }}
                            onInput={(e) => {
                              const target = e.target as HTMLInputElement;
                              if (Number(target.value) < 0) target.value = '0';
                            }}
                          />
                        </div>
                      </Col>
                      <Col
                        xs={8}
                        sm={6}
                        md={4}
                        lg={2}
                        style={{ marginTop: '8px' }}
                      >
                        <div className="info-group">
                          <label>Expiry Date</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            defaultValue={dayjs('2026-08-31')}
                            disabled
                          />
                        </div>
                      </Col>

                      <Col
                        xs={24}
                        sm={12}
                        md={8}
                        lg={4}
                        style={{ marginTop: '8px' }}
                      >
                        <div className="info-group">
                          <label>Classification</label>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <input type="text" style={{ flex: 1 }} />
                            <Tooltip title="Search Classification">
                              <button
                                className="lookup-btn"
                                aria-label="Search Classification"
                                onClick={() =>
                                  openLookup('Search Classification')
                                }
                              >
                                <SearchOutlined />
                              </button>
                            </Tooltip>
                          </div>
                        </div>
                      </Col>
                      <Col xs={24} lg={4}>
                        <div className="print-actions">
                          <div className="format-toggle">
                            <label>
                              <input
                                type="radio"
                                name="format"
                                defaultChecked
                              />{' '}
                              PDF
                            </label>
                            <label>
                              <input type="radio" name="format" /> WORD
                            </label>
                          </div>
                          <button className="print-btn">
                            Dry Dock Immigration Letter-Entry
                          </button>
                          <button className="print-btn">
                            Dry Dock Immigration Letter-Exit
                          </button>
                          <button className="print-btn">
                            Letter Of Guarantee
                          </button>
                          <button className="print-btn">
                            Instructions To Crew
                          </button>
                          <button className="print-btn">
                            No Objection Certificate
                          </button>
                          <button className="print-btn">
                            Embarkation Letter
                          </button>
                          <button className="print-btn">
                            Disembarkation Letter
                          </button>
                          <button className="print-btn">OTB</button>
                          <button className="print-btn">Cash To Master</button>
                        </div>
                      </Col>
                    </Row>
                  </div>
                )}
              {/* Medical Visit Form */}
              {activeModule === 'service-registration' &&
                activeTab === 'medical' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="medical-visits-row">
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Middle Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Surname" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Gender</label>
                          <Controller
                            name="visitorsGender"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'Male', label: 'Male' },
                                  { value: 'Female', label: 'Female' },
                                  { value: 'Other', label: 'Other' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>D.O.B</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Place Of Birth"  />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Rank"  />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Type Of Sickness</label>
                          <Controller
                            name="sicknessType"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'Dental', label: 'Dental' },
                                  { value: 'Injury', label: 'Injury' },
                                  { value: 'Illness', label: 'Illness' },
                                  { value: 'Other', label: 'Other' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col span={24}>
                        <div className="info-group">
                          
                          <label>Remarks</label>
                          <textarea
                            style={{ width: '100%', height: 25 }}
                            className="border-[1px] border-gray-300"
                          />
                        </div>
                      </Col>
                    </Row>

                    <div className="flight-actions">
                      <Tooltip title="Add New Medical Entry">
                        <button className="action-btn add-btn">+ Add</button>
                      </Tooltip>
                      <Tooltip title="Remove Medical Entry">
                        <button className="action-btn remove-btn">
                          - Remove
                        </button>
                      </Tooltip>
                      <Tooltip title="Clear Medical Form">
                        <button className="action-btn clear-btn">
                          ⟲ Clear
                        </button>
                      </Tooltip>
                    </div>

                    {/* Data Grid */}
                    <div
                      className="ag-theme-quartz"
                      style={{ height: 300, width: '100%' }}
                    >
                      <AgGridClientSide
                        tabName="sign-on"
                        gridRef={gridRefSignOn}
                        gridApi={gridRefSignOn}
                        columnDefs={signOnColumnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeSignOn}
                        fetchRowData={onGridReadySignOn}
                        rowData={rowDataSignOn}
                        onRowClicked={onRowClickedSignOn}
                        moduleTemplate={moduleTemplateSignOn}
                        isLoading={loadingSignOn || searchLoadingSignOn}
                        showEmail
                        excelName={computedExcelNameSignOn}
                      />
                    </div>
                  </div>
                )}

              {/* Others Form */}
              {activeModule === 'service-registration' &&
                activeTab === 'others' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="others-row">
                      <Col xs={12} sm={8} md={6} lg={4}>
                      <PrlInput label="Type Of Service"
                      value={''}
                      style={{flex: 1}}
                      suffix={<SearchOutlined  onClick={() => openLookup('Search Type Of Service')}/>}
                      />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Airway Bill Number" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Amount" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Units" />
                      </Col>
                               
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Airway Bill Number" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Amount" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Units" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Currency" suffix={<SearchOutlined  onClick={() => openLookup('Search Currency')}/>} />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                          <PrlInput label="Currency" suffix={<SearchOutlined  onClick={() => openLookup('Search Currency')}/>} />
                      </Col>
                      <Col span={24}>
                          <PrlInput label="Remarks" />
                      </Col>
                    </Row>

                    <div className="flight-actions">
                      <Tooltip title="Add New Other Entry">
                        <button className="action-btn add-btn">+ Add</button>
                      </Tooltip>
                      <Tooltip title="Remove Other Entry">
                        <button className="action-btn remove-btn">
                          - Remove
                        </button>
                      </Tooltip>
                      <Tooltip title="Clear Form">
                        <button className="action-btn clear-btn">
                          ⟲ Clear
                        </button>
                      </Tooltip>
                      <Tooltip title="Print CTM">
                        <button
                          className="action-btn"
                          style={{ background: '#7c3aed', color: 'white' }}
                        >
                          Print CTM
                        </button>
                      </Tooltip>
                    </div>

                    {/* Data Grid */}
                    <div
                      className="ag-theme-quartz"
                      style={{ height: 300, width: '100%' }}
                    >
                      <AgGridClientSide
                        tabName="sign-on"
                        gridRef={gridRefSignOn}
                        gridApi={gridRefSignOn}
                        columnDefs={signOnColumnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeSignOn}
                        fetchRowData={onGridReadySignOn}
                        rowData={rowDataSignOn}
                        onRowClicked={onRowClickedSignOn}
                        moduleTemplate={moduleTemplateSignOn}
                        isLoading={loadingSignOn || searchLoadingSignOn}
                        showEmail
                        excelName={computedExcelNameSignOn}
                      />
                    </div>
                  </div>
                )}

              {/* Sign Off Form (same as Sign On) */}
              {activeModule === 'service-registration' &&
                activeTab === 'sign-off' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="signon-row">
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Middle Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Surname" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Gender</label>
                          <Controller
                            name="signOnGender"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'Male', label: 'Male' },
                                  { value: 'Female', label: 'Female' },
                                  { value: 'Other', label: 'Other' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>D.O.B</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Place Of Birth" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Religion" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Nationality" />
                      </Col>

                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Rank" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Passport No" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                          <PrlInput label="Seaman Book" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="E-mail Id" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                      <div className="info-group">
                          <label>Mobile No</label>
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <input type="text" style={{ width: '50px', borderRadius: '6px' }}  />
                            <input type="text" style={{ flex: 1, borderRadius: '6px' }} />
                          </div>
                        </div>
                      </Col>

                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Visa</label>
                          <Controller
                            name="signOnVisa"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Hotel</label>
                          <Controller
                            name="signOnHotel"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Transport</label>
                          <Controller
                            name="signOnTransport"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                    </Row>
                    {/* Flight Information */}
                    <div className="flight-info">
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                            <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                    </div>

                    <div className="flight-actions">
                      <Tooltip title="Add New Flight Entry">
                        <button className="action-btn add-btn">+ Add</button>
                      </Tooltip>
                      <Tooltip title="Remove Flight Entry">
                        <button className="action-btn remove-btn">
                          - Remove
                        </button>
                      </Tooltip>
                      <Tooltip title="Clear All Flight Entries">
                        <button className="action-btn clear-btn">
                          ⟲ Clear
                        </button>
                      </Tooltip>
                    </div>

                    {/* Data Grid */}
                    <div
                      className="ag-theme-quartz"
                      style={{ height: 300, width: '100%' }}
                    >
                      <AgGridClientSide
                        tabName="sign-on"
                        gridRef={gridRefSignOn}
                        gridApi={gridRefSignOn}
                        columnDefs={signOnColumnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeSignOn}
                        fetchRowData={onGridReadySignOn}
                        rowData={rowDataSignOn}
                        onRowClicked={onRowClickedSignOn}
                        moduleTemplate={moduleTemplateSignOn}
                        isLoading={loadingSignOn || searchLoadingSignOn} // Pass loading state to control the spinner
                        showEmail
                        excelName={computedExcelNameSignOn}
                      />
                    </div>
                  </div>
                )}

              {/* Visitors Form */}
              {activeModule === 'service-registration' &&
                activeTab === 'visitors' && (
                  <div className="sign-on-form">
                    <Row gutter={16} className="signon-row">
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Middle Name" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Surname" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Gender</label>
                          <Controller
                            name="signOnGender"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'Male', label: 'Male' },
                                  { value: 'Female', label: 'Female' },
                                  { value: 'Other', label: 'Other' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>D.O.B</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Place Of Birth" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Religion" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Nationality" />
                      </Col>

                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="Rank" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                        <PrlInput label="Passport No" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={4}>
                        <PrlInput label="Seaman Book" />
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid From</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label>Valid To</label>
                          <DatePicker
                            style={{ width: '100%' }}
                            format="DD/MM/YYYY"
                            size="small"
                            placeholder=""
                          />
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                        <PrlInput label="E-mail Id" />
                      </Col>
                      <Col xs={24} sm={12} md={8} lg={4}>
                      <div className="info-group">
                          <label>Mobile No</label>
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <input type="text" style={{ width: '50px', borderRadius: '6px' }}  />
                            <input type="text" style={{ flex: 1, borderRadius: '6px' }} />
                          </div>
                        </div>
                      </Col>

                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Visa</label>
                          <Controller
                            name="signOnVisa"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Hotel</label>
                          <Controller
                            name="signOnHotel"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group" style={{ flex: 1 }}>
                          <label className="required">Transport</label>
                          <Controller
                            name="signOnTransport"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label className="required">GatePass</label>
                          <Controller
                            name="visitorsGatePassRequired"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                      <Col xs={8} sm={6} md={4} lg={2}>
                        <div className="info-group">
                          <label className="required">ToolPass</label>
                          <Controller
                            name="visitorsToolPassRequired"
                            control={control}
                            render={({ field }) => (
                              <PrlSelect
                                {...field}
                                size="small"
                                options={[
                                  { value: 'YES', label: 'YES' },
                                  { value: 'NO', label: 'NO' },
                                ]}
                              />
                            )}
                          />
                        </div>
                      </Col>
                    </Row>
                    {/* Flight Information */}
                    <div className="flight-info">
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                      <Row gutter={12} className="flight-row-grid">
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Flight No" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Airline Name" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="From Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="To Location" />
                        </Col>
                        <Col xs={24} sm={12} md={8} lg={4}>
                          <PrlInput label="Book No / PNR No" />
                        </Col>
                      </Row>
                    </div>

                    <div className="flight-actions">
                      <Tooltip title="Add New Flight Entry">
                        <button className="action-btn add-btn">+ Add</button>
                      </Tooltip>
                      <Tooltip title="Remove Flight Entry">
                        <button className="action-btn remove-btn">
                          - Remove
                        </button>
                      </Tooltip>
                      <Tooltip title="Clear All Flight Entries">
                        <button className="action-btn clear-btn">
                          ⟲ Clear
                        </button>
                      </Tooltip>
                    </div>

                    {/* Data Grid */}
                    <div
                      className="ag-theme-quartz"
                      style={{ height: 300, width: '100%' }}
                    >
                      <AgGridClientSide
                        tabName="sign-on"
                        gridRef={gridRefSignOn}
                        gridApi={gridRefSignOn}
                        columnDefs={signOnColumnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeSignOn}
                        fetchRowData={onGridReadySignOn}
                        rowData={rowDataSignOn}
                        onRowClicked={onRowClickedSignOn}
                        moduleTemplate={moduleTemplateSignOn}
                        isLoading={loadingSignOn || searchLoadingSignOn}
                        showEmail
                        excelName={computedExcelNameSignOn}
                      />
                    </div>
                  </div>
                )}
            </>
          ) : activeModule === 'visa-process' ? (
            <div className="sign-on-form">
              <VisaProcess embedded />
            </div>
          ) : activeModule === 'hotel-booking' ? (
            <div className="sign-on-form">
              <HotelBooking embedded />
            </div>
          ) : activeModule === 'transport-booking' ? (
            <div className="sign-on-form">
              <TransportBooking embedded />
            </div>
          ) : activeModule === 'doctor-appointment' ? (
            <div className="sign-on-form">
              <DoctorAppointment embedded />
            </div>
          ) : activeModule === 'hospitalization' ? (
            <div className="sign-on-form">
              <HospitalizationRegistration embedded />
            </div>
          ) : (
            <div className="sign-on-form">
              <StatusReport />
            </div>
          )}
        </div>

        {/* Right Panel removed (inline Required shown next to Email) */}
      </div>
      <Modal
        title={lookupTitle}
        open={isLookupOpen}
        onCancel={closeLookup}
        onOk={handleLookupOk}
        width={1000}
        okText="Select"
        okButtonProps={{
          style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' },
        }}
        cancelText="Cancel"
        bodyStyle={{ maxHeight: '75vh' }}
      >
        <div
          className="ag-theme-quartz"
          style={{ height: '65vh', width: '100%' }}
        >
          <AgGridClientSide
            tabName="lookup"
            gridRef={gridRefLookup}
            gridApi={gridRefLookup}
            columnDefs={lookupColumnDefs}
            rowData={lookupRowData}
            gridSize={'h-[60vh]'}
            moduleTemplate={'lookup'}
            isLoading={false}
            onRowClicked={handleLookupRowClick}
            onRowDoubleClicked={handleLookupOk}
            excelName={'Lookup-Data'}
          />
        </div>
      </Modal>
    </>
  );
};

export default VHS;
