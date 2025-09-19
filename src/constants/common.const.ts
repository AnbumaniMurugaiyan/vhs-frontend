import { v4 } from 'uuid';
import dayjs from 'dayjs';
import { REGEX_VALIDATION } from './regex.const';
import moment from 'moment';

export const TOOLTIP_COLOR = '#3B9FF3';

export const secretKeySSS = import.meta.env.VITE_SECRET_KEY;

export const REACT_APP_URL = import.meta.env.VITE_API_BASE_URL;

export const HEU_URL = import.meta.env.VITE_HEU_URL;
export const NAM_URL = import.meta.env.VITE_NAM_URL;
export const NGO_URL = import.meta.env.VITE_NGO_URL;
export const PAN_URL = import.meta.env.VITE_PAN_URL;
export const PAO_URL = import.meta.env.VITE_PAO_URL;
export const SMM_URL = import.meta.env.VITE_SMM_URL;
export const TAN_URL = import.meta.env.VITE_TAN_URL;
export const TPH_URL = import.meta.env.VITE_TPH_URL;
export const TUR_URL = import.meta.env.VITE_TUR_URL;
export const ONE_URL = import.meta.env.VITE_ONE_URL;
export const GBL_URL = import.meta.env.VITE_GBL_URL;

export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
export const columnOrder = [
  'Service',
  'Vessel_Name',
  'Voyage',
  'Bound',
  'From_Port',
  'From_Port_Code',
  'From_Port_Terminal',
  'From_Port_Departure_Date',
  'To_Port',
  'To_Port_Code',
  'To_Port_Terminal',
  'To_Port_Arrival_Date',
  'Total_Transit_Days',
  'Operator_Code',
];

// Define column rename mapping
export const columnRenameMapping = {
  From_Port: 'Origin',
  From_Port_Code: 'Origin Code',
  To_Port: 'Destination',
  To_Port_Code: 'Destination Code',
  From_Port_Departure_Date: 'Sailing Date',
  To_Port_Arrival_Date: 'Arrival Date',
  From_Port_Terminal: 'Origin Terminal',
  To_Port_Terminal: 'Destination Terminal',
  Total_Transit_Days: 'Transit Days',
  'ag-Grid-AutoColumn': 'Group',
};

// Filter and rename columns in rowData
export const filteredRowData = ({ rowData }) => {
  return rowData.map((row) => {
    const filteredRow = {};
    columnOrder.forEach((key) => {
      const renamedKey = columnRenameMapping[key] || key; // Use renamed column name if available
      filteredRow[renamedKey] = row[key];
    });
    return filteredRow;
  });
};

export const getRandomColor = (index, depart) => {
  // Parse the departure date with the correct format
  const departDate = moment(depart, 'DD-MM-YYYY HH:mm:ss'); // Adjusted format
  const now = moment(); // Get the current date and time

  // Check if the departure date is fully in the past (including seconds)
  if (departDate.isBefore(now)) {
    return 'bg-gray-300'; // Return gray color for past dates
  }

  const colors = [
    'bg-red-300',
    'bg-blue-300',
    'bg-green-300',
    'bg-purple-300',
    'bg-pink-300',
    'bg-teal-300',
    'bg-indigo-300',
  ];
  return colors[index % colors.length]; // Deterministic color assignment for future dates
};

export const uniqueId = () => v4();

export const handleSwap = ({ watch, setValue }) => {
  const watchOrigin = watch('loadPort');
  const watchDestination = watch('dischargePort');
  setValue('loadPort', watchDestination);
  setValue('dischargePort', watchOrigin);
};

export const getGridHeight = ({ recordCount }) => {
  if (recordCount >= 23) return 'h-[calc(100vh-160px)]';
  if (recordCount >= 20) return 'h-[calc(100vh-180px)]';
  if (recordCount >= 18) return 'h-[calc(100vh-200px)]';
  if (recordCount >= 14) return 'h-[calc(100vh-250px)]';
  if (recordCount >= 10) return 'h-[calc(100vh-300px)]';
  if (recordCount >= 8) return 'h-[calc(100vh-340px)]';
  if (recordCount >= 5) return 'h-[calc(100vh-370px)]';
  return 'h-[calc(100vh-400px)]'; // Default minimum height
};

export const parseDMS = (dmsString) => {
  const regex = REGEX_VALIDATION;
  const match = dmsString.match(regex);
  if (!match) return null;

  const degrees = parseFloat(match[1]);
  const minutes = parseFloat(match[2]);
  const hemisphere = match[3].toUpperCase();

  let decimal = degrees + minutes / 60;
  if (hemisphere === 'S' || hemisphere === 'W') {
    decimal *= -1;
  }

  return decimal;
};

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export enum StorageKey {
  ACCESS_TOKEN = 'access-token',
  REMEMBERED_SIGN_IN = 'remembered-sign-in',
  REFRESH_TOKEN = 'refresh-token',
}

export const getPlanningMessage = (tabName: string): string => {
  if (tabName === 'ptp') {
    return 'Begin planning your schedule by choosing your preferred ports!';
  } else if (tabName === 'vessel') {
    return 'Begin planning your schedule by choosing your preferred vessel!';
  } else {
    return 'Begin planning your schedule by choosing your preferred port!';
  }
};

export const getFontSize = () => {
  if (window.innerWidth >= 1024) return '2.5em'; // Large screens
  if (window.innerWidth >= 768) return '2em'; // Medium screens
  if (window.innerWidth >= 640) return '1.5em'; // Small screens
  return '1em'; // Extra small screens
};

export const operationalTypeOptions = [
  { label: 'Customer/Trader', value: 'Customer/Trader' },
  {
    label: 'Freight Forwarder',
    value: 'Freight Forwarder',
  },
  { label: 'Operator (Liner/Feeder)', value: 'Operator (Liner/Feeder)' },
  { label: 'NVOCC', value: 'NVOCC' },
];

export const mapStyleOptions = [
  { label: 'Streets', value: 'mapbox://styles/mapbox/streets-v12' },
  { label: 'Outdoors', value: 'mapbox://styles/mapbox/outdoors-v12' },
  { label: 'Light', value: 'mapbox://styles/mapbox/light-v11' },
  { label: 'Navigation', value: 'mapbox://styles/mapbox/navigation-day-v1' },
];

export const mapStyleOptionsForTariff = [
  { label: 'Navigation', value: 'mapbox://styles/mapbox/navigation-day-v1' },
  { label: 'Streets', value: 'mapbox://styles/mapbox/streets-v12' },
  { label: 'Outdoors', value: 'mapbox://styles/mapbox/outdoors-v12' },
  { label: 'Light', value: 'mapbox://styles/mapbox/light-v11' },
];

// Combine phrases with Tailwind gradient classes
export const phrases = [
  'Transforming Global Shipping Operations',
  2000,

  'Smarter Solutions for Seamless Scheduling',
  2000,

  'Innovating the Future of Maritime Logistics',
  2000,

  'Sync. Schedule. Succeed.',
  2000,

  'Your Gateway to Optimized Shipping',
  2000,

  'Streamlining Global Container Routes',
  2000,

  'Empowering Decisions with Accurate Data',
  2000,

  'Simplifying Logistics Through Technology',
  2000,

  'Redefining Schedule Intelligence',
  2000,

  'Effortless Planning for Shipping Excellence',
  2000,

  'Smart Tools for Smarter Logistics',
  2000,

  'Bringing Clarity to Complex Operations',
  2000,

  'Real-Time Solutions for Dynamic Shipping',
  2000,
];

export const getRandomInt = (max) => {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  return array[0] % max; // Produces a random integer between 0 and max - 1
};

export const shippingCompanies = [
  {
    shortName: 'ARK',
    name: 'Arkas Line / EMES',
    link: 'https://arkasline.com.tr/en/who-we-are/',
  },
  {
    shortName: 'BCL',
    name: 'Borchard Lines',
    link: 'https://www.borlines.com/',
  },
  {
    shortName: 'BTL',
    name: 'BENGAL TIGER LINE',
    link: 'https://btl-feeders.com/',
  },
  {
    shortName: 'CFS',
    name: 'Caribbean Feeder Services',
    link: 'https://splash247.com/tim-hartnoll-venture-acquires-bengal-tiger-line-and-caribbean-feeder-service/',
  },
  {
    shortName: 'CKL',
    name: 'CK LINE',
    link: 'https://shashikallada.com/2012/01/09/container-lines-operators/',
  },
  {
    shortName: 'CLO',
    name: 'COSCO Shipping Logistics',
    link: 'https://www.coscoshipping.com/',
  },
  { shortName: 'CMA', name: 'CMA CGM', link: 'https://www.cma-cgm.com/' },
  { shortName: 'COS', name: 'COSCO', link: 'https://www.coscoshipping.com/' },
  {
    shortName: 'DAL',
    name: 'Dalian Jifa Bohai Rim Container Lines',
    link: 'https://shipping-data.com/business/china/liaoning-prov/dalian-jifa-bohai-rim-container-lines-co-ltd',
  },
  {
    shortName: 'DGN',
    name: 'Dong Jin Shipping',
    link: 'https://esvc.djship.co.kr/gnoss/CUP_HOM_3301.do',
  },
  {
    shortName: 'ECC',
    name: 'EUKOR Car Carriers Inc',
    link: 'https://www.eukor.com/',
  },
  {
    shortName: 'ECL',
    name: 'Ellerman City Lines',
    link: 'https://ellermanlines.com/',
  },
  {
    shortName: 'EGL',
    name: 'Evergreen Line',
    link: 'https://www.evergreen-line.com/',
  },
  { shortName: 'EIM', name: 'Eimskip', link: 'https://www.eimskip.com/' },
  {
    shortName: 'EMC',
    name: 'EVERGREEN',
    link: 'https://www.evergreen-marine.com/',
  },
  { shortName: 'FES', name: 'FESCO', link: 'https://www.fesco.ru/en/' },
  {
    shortName: 'GSL',
    name: 'Gold Star Line',
    link: 'https://www.goldstarline.com/',
  },
  { shortName: 'HAT', name: 'Hai An Transport', link: 'https://www.haian.vn/' },
  {
    shortName: 'HEU',
    name: 'Heung-A Shipping',
    link: HEU_URL,
  },
  {
    shortName: 'HLC',
    name: 'Hapag-Lloyd',
    link: 'https://www.hapag-lloyd.com/',
  },
  {
    shortName: 'HMM',
    name: 'Hyundai Merchant Marine',
    link: 'https://www.hmm21.com/',
  },
  { shortName: 'HRL', name: 'HR Lines', link: 'https://hrlines.com/' },
  {
    shortName: 'IAL',
    name: 'Interasia Lines',
    link: 'https://www.interasia.cc/',
  },
  {
    shortName: 'ICL',
    name: 'Independent Container Line',
    link: 'https://www.icl-ltd.com/',
  },
  {
    shortName: 'IMT',
    name: 'Imoto Lines',
    link: 'https://www.imoto-lines.co.jp/',
  },
  { shortName: 'IRI', name: 'IRISL Group', link: 'https://www.irisl.net/' },
  {
    shortName: 'KAN',
    name: 'Kanway Line',
    link: 'https://www.kanwayline.com/',
  },
  { shortName: 'KMC', name: 'KMTC', link: 'https://www.kmtc.com/' },
  {
    shortName: 'LNM',
    name: 'Linea Messina',
    link: 'https://www.messinaline.it/',
  },
  { shortName: 'MAC', name: 'MACS', link: 'https://www.macship.com/' },
  { shortName: 'MAT', name: 'Matson', link: 'https://www.matson.com/' },
  {
    shortName: 'MED',
    name: 'Medkon Lines',
    link: 'https://www.medkon.com.tr/',
  },
  {
    shortName: 'MSC',
    name: 'Mediterranean Shipping Company',
    link: 'https://www.msc.com/',
  },
  {
    shortName: 'NAM',
    name: 'Namsung Shipping',
    link: NAM_URL,
  },
  {
    shortName: 'NGO',
    name: 'Ningbo Ocean Shipping Co',
    link: NGO_URL,
  },
  {
    shortName: 'NPDL',
    name: 'Neptune Pacific Direct Line',
    link: 'https://www.neptunepacific.com/',
  },
  {
    shortName: 'ONE',
    name: 'Ocean Network Express',
    link: ONE_URL,
  },
  {
    shortName: 'OOCL',
    name: 'Orient Overseas Container Line',
    link: 'https://www.oocl.com/',
  },
  { shortName: 'OVP', name: 'OVP Shipping', link: 'https://www.ovp.com.vn/' },
  {
    shortName: 'PAH',
    name: 'Pasha Hawaii',
    link: 'https://www.pashahawaii.com/',
  },
  {
    shortName: 'PAN',
    name: 'Pan Continental Shipping',
    link: PAN_URL,
  },
  {
    shortName: 'PAO',
    name: 'Pan Ocean (Container)',
    link: PAO_URL,
  },
  {
    shortName: 'PEL',
    name: 'Panda Express Line',
    link: 'https://www.pandaexpressline.com/',
  },
  {
    shortName: 'PIL',
    name: 'Pacific International Lines',
    link: 'https://www.pilship.com/',
  },
  {
    shortName: 'RCL',
    name: 'Regional Container Lines',
    link: 'https://www.rclgroup.com/',
  },
  {
    shortName: 'SMG',
    name: 'Silmar Group',
    link: 'https://en.silmar-group.com/',
  },
  {
    shortName: 'SMM',
    name: 'Sinokor Merchant Marine',
    link: SMM_URL,
  },
  {
    shortName: 'TAN',
    name: 'Tanto Intim Line',
    link: TAN_URL,
  },
  { shortName: 'TAR', name: 'Tarros', link: 'https://www.tarros.it/' },
  {
    shortName: 'TPH',
    name: 'Tangshan Port Hede Shipping',
    link: TPH_URL,
  },
  { shortName: 'TSL', name: 'TS Lines', link: 'https://www.tslines.com/' },
  {
    shortName: 'TUR',
    name: 'Turbo Maritime Agency',
    link: TUR_URL,
  },
  { shortName: 'WHL', name: 'Wan Hai Lines', link: 'https://www.wanhai.com/' },
  {
    shortName: 'XPF',
    name: 'X-Press Feeders',
    link: 'https://www.x-pressfeeders.com/',
  },
  {
    shortName: 'YML',
    name: 'Yang Ming Marine Transport',
    link: 'https://www.yangming.com/',
  },
  {
    shortName: 'SML',
    name: 'SM Lines',
    link: 'https://www.smlines.com/',
  },
  {
    shortName: 'HPL',
    name: 'Hapag-Lloyd ',
    link: 'https://www.hapag-lloyd.com/en/home.html',
  },
  {
    shortName: 'NPDL',
    name: 'Neptune Pacific Direct Line',
    link: 'https://www.npdlship.com/',
  },
  {
    shortName: 'GBL',
    name: 'Globelink WW India',
    link: GBL_URL,
  },
  {
    shortName: 'ZIM',
    name: 'ZIM Integrated Shipping Services',
    link: 'https://www.zim.com/',
  },
  {
    shortName: 'SAM',
    name: 'Samudera Shipping Line',
    link: 'https://www.samudera.id/',
  },
  {
    shortName: 'MSK',
    name: 'Maersk',
    link: 'https://www.maersk.com/',
  },
  {
    shortName: 'NPA',
    name: 'Napier Port',
    link: 'https://www.napierport.co.nz/',
  },
  {
    shortName: 'HGL',
    name: 'HGL Logistics',
    link: 'https://hgllog.com/',
  },
  {
    shortName: 'POC',
    name: 'PAN Ocean',
    link: 'https://container.panocean.com/',
  },
  {
    shortName: 'NPTL',
    name: 'Neptune Pacific Direct Line',
    link: 'https://npdlship.com/',
  },

  {
    shortName: 'SITC',
    name: 'SITC International Holdings Company Limited',
    link: 'https://www.sitc.com/en/',
  },
  {
    shortName: 'SSL',
    name: 'Shreyas Shipping and Logistics Limited',
    link: 'https://www.transworld.com/',
  },
  {
    shortName: 'SIL',
    name: 'Samudera Indonesia Line',
    link: 'https://www.samudera.id/',
  },
  {
    shortName: 'CON',
    name: 'CONMAR Shipping GmbH',
    link: 'https://www.conmar.de/',
  },
  {
    shortName: 'OEL',
    name: 'Orient Express Lines',
    link: 'https://www.oelshipping.com/',
  },
  {
    shortName: 'CUL',
    name: 'China United Lines',
    link: 'https://www.culines.com/en/',
  },
  {
    shortName: 'PFL',
    name: 'Pacific Forum Line',
    link: 'https://www.pacificforumline.com/',
  },
  {
    shortName: 'SPL',
    name: 'Shipment Link Shipping & Transport',
    link: 'https://www.shipmentlink.com/',
  },
];

export const getFullPortDetails = (tableData) => {
  const {
    From_Port,
    From_Port_Code,
    From_Port_Terminal,
    From_Port_Arrival_Date,
    From_Port_Departure_Date,
    To_Port,
    To_Port_Code,
    To_Port_Terminal,
    To_Port_Arrival_Date,
    To_Port_Departure_Date,
    Intermediate_Ports,
  } = tableData;

  const reArrangeData = (ports) =>
    ports?.map((item) => ({
      Port: item?.Port,
      Port_Code: item?.Port_Code,
      Terminal: item?.To_Port_Terminal,
      Arrival_Date: item?.Arrival_Date,
      Departure_Date: item?.Departure_Date,
    })) || [];

  let newData = [];

  const fromPortData = {
    Port: From_Port,
    Port_Code: From_Port_Code,
    Terminal: From_Port_Terminal,
    Arrival_Date: From_Port_Arrival_Date,
    Departure_Date: From_Port_Departure_Date,
  };

  const toPortData = {
    Port: To_Port,
    Port_Code: To_Port_Code,
    Terminal: To_Port_Terminal,
    Arrival_Date: To_Port_Arrival_Date,
    Departure_Date: To_Port_Departure_Date,
  };

  if (Array.isArray(Intermediate_Ports)) {
    newData = [fromPortData, ...reArrangeData(Intermediate_Ports), toPortData];
  } else {
    newData = [fromPortData, toPortData];
  }
  return newData || [];
};

// Function to find and add route keys
export const findSubRouteIndexes = (array1, array2) => {
  // Extract the sequence of ports from Array 2
  const array1Ports = array1.map((entry) => entry.Port);
  const array2Ports = array2.map((entry) => entry.Port);

  for (let i = 0; i <= array1Ports.length - array2Ports.length; i++) {
    if (
      array1Ports.slice(i, i + array2Ports.length).join(',') ===
      array2Ports.join(',')
    ) {
      return Array.from(
        { length: array2Ports.length },
        (_, index) => i + index,
      );
    }
  }

  return []; // Return empty array if no match is found
};

export const capitalizeFirstLetter = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Utility function to disable dates outside the allowed range
export const getDisabledDate = () => {
  const today = dayjs();
  const minDate = today.subtract(0, 'days'); // 7 days in the past
  const maxDate = today.add(14, 'days'); // 15 days in the future

  return (currentDate: dayjs.Dayjs) => {
    return (
      !currentDate ||
      currentDate.isBefore(minDate, 'day') || // Disable dates before the min date
      currentDate.isAfter(maxDate, 'day') // Disable dates after the max date
    );
  };
};

export const currentDate = dayjs();

export const portStatusLegend = [
  { label: 'Sailed', color: 'bg-gray-400' },
  {
    label: 'Future Call',
    color: 'bg-gradient-to-r from-cyan-500 to-blue-500',
  },
];

export const sortByTransitTime = (records) =>
  records.sort((a, b) => a.Total_Transit_Days - b.Total_Transit_Days);

export const REGEXP_VALIDATE_EMAIL: RegExp =
  /^[^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*@([\w-]+\.)+\w{2,}$/;

export const validateEmail = (email: string) =>
  REGEXP_VALIDATE_EMAIL.exec(email.toLowerCase()) !== null;

export const getAvatarColors = (full_name: string) => {
  const colors = [
    { bg: '#bdd99b', text: '#294903' },
    { bg: '#a9d3f2', text: '#004377' },
    { bg: '#d7d4d4', text: '#444241' },
  ];
  const charCode = full_name?.charCodeAt(0);
  const index = charCode % colors.length;
  return colors[index];
};

export const avatarName = ({ full_name }) => {
  let name = full_name?.split('<')?.[0]?.trim();
  if (name?.[0] === '"') {
    name = name?.split('"')[1];
  }
  const words = name?.split(' ').filter(Boolean);
  let initials = '';

  if (words?.length > 1) {
    initials = `${words[0][0]}${words[1][0]}`;
  } else {
    initials = words?.[0]?.slice(0, 2);
  }

  return initials?.toUpperCase()[0];
};

// MENTION_MODULE_PLANNING
export const MENTION_EMAIL = [];

export const countryOptions = [
  { label: 'Afghanistan', value: 'Afghanistan' },
  { label: 'Albania', value: 'Albania' },
  { label: 'Algeria', value: 'Algeria' },
  { label: 'Andorra', value: 'Andorra' },
  { label: 'Angola', value: 'Angola' },
  { label: 'Antigua and Barbuda', value: 'Antigua and Barbuda' },
  { label: 'Argentina', value: 'Argentina' },
  { label: 'Armenia', value: 'Armenia' },
  { label: 'Australia', value: 'Australia' },
  { label: 'Austria', value: 'Austria' },
  { label: 'Azerbaijan', value: 'Azerbaijan' },
  { label: 'Bahamas', value: 'Bahamas' },
  { label: 'Bahrain', value: 'Bahrain' },
  { label: 'Bangladesh', value: 'Bangladesh' },
  { label: 'Barbados', value: 'Barbados' },
  { label: 'Belarus', value: 'Belarus' },
  { label: 'Belgium', value: 'Belgium' },
  { label: 'Belize', value: 'Belize' },
  { label: 'Benin', value: 'Benin' },
  { label: 'Bhutan', value: 'Bhutan' },
  { label: 'Bolivia', value: 'Bolivia' },
  { label: 'Bosnia and Herzegovina', value: 'Bosnia and Herzegovina' },
  { label: 'Botswana', value: 'Botswana' },
  { label: 'Brazil', value: 'Brazil' },
  { label: 'Brunei', value: 'Brunei' },
  { label: 'Bulgaria', value: 'Bulgaria' },
  { label: 'Burkina Faso', value: 'Burkina Faso' },
  { label: 'Burundi', value: 'Burundi' },
  { label: 'Cabo Verde', value: 'Cabo Verde' },
  { label: 'Cambodia', value: 'Cambodia' },
  { label: 'Cameroon', value: 'Cameroon' },
  { label: 'Canada', value: 'Canada' },
  { label: 'Central African Republic', value: 'Central African Republic' },
  { label: 'Chad', value: 'Chad' },
  { label: 'Chile', value: 'Chile' },
  { label: 'China', value: 'China' },
  { label: 'Colombia', value: 'Colombia' },
  { label: 'Comoros', value: 'Comoros' },
  { label: 'Congo (Congo-Brazzaville)', value: 'Congo (Congo-Brazzaville)' },
  { label: 'Congo (DRC)', value: 'Congo (DRC)' },
  { label: 'Costa Rica', value: 'Costa Rica' },
  { label: 'Croatia', value: 'Croatia' },
  { label: 'Cuba', value: 'Cuba' },
  { label: 'Cyprus', value: 'Cyprus' },
  { label: 'Czechia (Czech Republic)', value: 'Czechia (Czech Republic)' },
  { label: 'Denmark', value: 'Denmark' },
  { label: 'Djibouti', value: 'Djibouti' },
  { label: 'Dominica', value: 'Dominica' },
  { label: 'Dominican Republic', value: 'Dominican Republic' },
  { label: 'Ecuador', value: 'Ecuador' },
  { label: 'Egypt', value: 'Egypt' },
  { label: 'El Salvador', value: 'El Salvador' },
  { label: 'Equatorial Guinea', value: 'Equatorial Guinea' },
  { label: 'Eritrea', value: 'Eritrea' },
  { label: 'Estonia', value: 'Estonia' },
  {
    label: 'Eswatini (fmr. "Swaziland")',
    value: 'Eswatini (fmr. "Swaziland")',
  },
  { label: 'Ethiopia', value: 'Ethiopia' },
  { label: 'Fiji', value: 'Fiji' },
  { label: 'Finland', value: 'Finland' },
  { label: 'France', value: 'France' },
  { label: 'Gabon', value: 'Gabon' },
  { label: 'Gambia', value: 'Gambia' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Ghana', value: 'Ghana' },
  { label: 'Greece', value: 'Greece' },
  { label: 'Grenada', value: 'Grenada' },
  { label: 'Guatemala', value: 'Guatemala' },
  { label: 'Guinea', value: 'Guinea' },
  { label: 'Guinea-Bissau', value: 'Guinea-Bissau' },
  { label: 'Guyana', value: 'Guyana' },
  { label: 'Haiti', value: 'Haiti' },
  { label: 'Holy See', value: 'Holy See' },
  { label: 'Honduras', value: 'Honduras' },
  { label: 'Hungary', value: 'Hungary' },
  { label: 'Iceland', value: 'Iceland' },
  { label: 'India', value: 'India' },
  { label: 'Indonesia', value: 'Indonesia' },
  { label: 'Iran', value: 'Iran' },
  { label: 'Iraq', value: 'Iraq' },
  { label: 'Ireland', value: 'Ireland' },
  { label: 'Israel', value: 'Israel' },
  { label: 'Italy', value: 'Italy' },
  { label: 'Jamaica', value: 'Jamaica' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Jordan', value: 'Jordan' },
  { label: 'Kazakhstan', value: 'Kazakhstan' },
  { label: 'Kenya', value: 'Kenya' },
  { label: 'Kiribati', value: 'Kiribati' },
  { label: 'Kuwait', value: 'Kuwait' },
  { label: 'Kyrgyzstan', value: 'Kyrgyzstan' },
  { label: 'Laos', value: 'Laos' },
  { label: 'Latvia', value: 'Latvia' },
  { label: 'Lebanon', value: 'Lebanon' },
  { label: 'Lesotho', value: 'Lesotho' },
  { label: 'Liberia', value: 'Liberia' },
  { label: 'Libya', value: 'Libya' },
  { label: 'Liechtenstein', value: 'Liechtenstein' },
  { label: 'Lithuania', value: 'Lithuania' },
  { label: 'Luxembourg', value: 'Luxembourg' },
  { label: 'Madagascar', value: 'Madagascar' },
  { label: 'Malawi', value: 'Malawi' },
  { label: 'Malaysia', value: 'Malaysia' },
  { label: 'Maldives', value: 'Maldives' },
  { label: 'Mali', value: 'Mali' },
  { label: 'Malta', value: 'Malta' },
  { label: 'Marshall Islands', value: 'Marshall Islands' },
  { label: 'Mauritania', value: 'Mauritania' },
  { label: 'Mauritius', value: 'Mauritius' },
  { label: 'Mexico', value: 'Mexico' },
  { label: 'Micronesia', value: 'Micronesia' },
  { label: 'Moldova', value: 'Moldova' },
  { label: 'Monaco', value: 'Monaco' },
  { label: 'Mongolia', value: 'Mongolia' },
  { label: 'Montenegro', value: 'Montenegro' },
  { label: 'Morocco', value: 'Morocco' },
  { label: 'Mozambique', value: 'Mozambique' },
  { label: 'Myanmar (Burma)', value: 'Myanmar (Burma)' },
  { label: 'Namibia', value: 'Namibia' },
  { label: 'Nauru', value: 'Nauru' },
  { label: 'Nepal', value: 'Nepal' },
  { label: 'Netherlands', value: 'Netherlands' },
  { label: 'New Zealand', value: 'New Zealand' },
  { label: 'Nicaragua', value: 'Nicaragua' },
  { label: 'Niger', value: 'Niger' },
  { label: 'Nigeria', value: 'Nigeria' },
  { label: 'North Korea', value: 'North Korea' },
  { label: 'North Macedonia', value: 'North Macedonia' },
  { label: 'Norway', value: 'Norway' },
  { label: 'Oman', value: 'Oman' },
  { label: 'Pakistan', value: 'Pakistan' },
  { label: 'Palau', value: 'Palau' },
  { label: 'Palestine', value: 'Palestine' },
  { label: 'Panama', value: 'Panama' },
  { label: 'Papua New Guinea', value: 'Papua New Guinea' },
  { label: 'Paraguay', value: 'Paraguay' },
  { label: 'Peru', value: 'Peru' },
  { label: 'Philippines', value: 'Philippines' },
  { label: 'Poland', value: 'Poland' },
  { label: 'Portugal', value: 'Portugal' },
  { label: 'Qatar', value: 'Qatar' },
  { label: 'Romania', value: 'Romania' },
  { label: 'Russia', value: 'Russia' },
  { label: 'Rwanda', value: 'Rwanda' },
  { label: 'Saint Kitts and Nevis', value: 'Saint Kitts and Nevis' },
  { label: 'Saint Lucia', value: 'Saint Lucia' },
  {
    label: 'Saint Vincent and the Grenadines',
    value: 'Saint Vincent and the Grenadines',
  },
  { label: 'Samoa', value: 'Samoa' },
  { label: 'San Marino', value: 'San Marino' },
  { label: 'Sao Tome and Principe', value: 'Sao Tome and Principe' },
  { label: 'Saudi Arabia', value: 'Saudi Arabia' },
  { label: 'Senegal', value: 'Senegal' },
  { label: 'Serbia', value: 'Serbia' },
  { label: 'Seychelles', value: 'Seychelles' },
  { label: 'Sierra Leone', value: 'Sierra Leone' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'Slovakia', value: 'Slovakia' },
  { label: 'Slovenia', value: 'Slovenia' },
  { label: 'Solomon Islands', value: 'Solomon Islands' },
  { label: 'Somalia', value: 'Somalia' },
  { label: 'South Africa', value: 'South Africa' },
  { label: 'South Korea', value: 'South Korea' },
  { label: 'South Sudan', value: 'South Sudan' },
  { label: 'Spain', value: 'Spain' },
  { label: 'Sri Lanka', value: 'Sri Lanka' },
  { label: 'Sudan', value: 'Sudan' },
  { label: 'Suriname', value: 'Suriname' },
  { label: 'Sweden', value: 'Sweden' },
  { label: 'Switzerland', value: 'Switzerland' },
  { label: 'Syria', value: 'Syria' },
  { label: 'Tajikistan', value: 'Tajikistan' },
  { label: 'Tanzania', value: 'Tanzania' },
  { label: 'Thailand', value: 'Thailand' },
  { label: 'Timor-Leste', value: 'Timor-Leste' },
  { label: 'Togo', value: 'Togo' },
  { label: 'Tonga', value: 'Tonga' },
  { label: 'Trinidad and Tobago', value: 'Trinidad and Tobago' },
  { label: 'Tunisia', value: 'Tunisia' },
  { label: 'Turkey', value: 'Turkey' },
  { label: 'Turkmenistan', value: 'Turkmenistan' },
  { label: 'Tuvalu', value: 'Tuvalu' },
  { label: 'Uganda', value: 'Uganda' },
  { label: 'Ukraine', value: 'Ukraine' },
  { label: 'United Arab Emirates', value: 'United Arab Emirates' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'United States', value: 'United States' },
  { label: 'Uruguay', value: 'Uruguay' },
  { label: 'Uzbekistan', value: 'Uzbekistan' },
  { label: 'Vanuatu', value: 'Vanuatu' },
  { label: 'Venezuela', value: 'Venezuela' },
  { label: 'Vietnam', value: 'Vietnam' },
  { label: 'Yemen', value: 'Yemen' },
  { label: 'Zambia', value: 'Zambia' },
  { label: 'Zimbabwe', value: 'Zimbabwe' },
];

// Enhanced port tariff data with more details
export const portTariffData = {
  'Jawaharlal Nehru Port': {
    currency: 'USD',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.15',
        formula: '#GT#*0.15',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Minimum charge of USD 500 per call',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.25',
        formula: '#GT#*1.25',
        activityCode: 'PTG',
        slab: '≤ 30,000 GT',
        specialConditions: 'Night‐time supplement applies',
      },
      {
        itemNumber: 3,
        activity: 'Container Handling',
        amount: '45.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard containers',
        specialConditions: 'Empty containers at 75% of rate',
      },
      {
        itemNumber: 4,
        activity: 'Terminal Handling',
        amount: '85.00',
        formula: 'Per TEU',
        activityCode: 'THC',
        slab: 'Import/Export',
        specialConditions: 'Reefer units incur extra USD 20',
      },
    ],
  },
  Singapore: {
    currency: 'SGD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '3.50',
        formula: '#GT#*3.50',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. SGD 1,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '65.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
        specialConditions: 'Express handling +10%',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Security',
        amount: '15.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
        specialConditions: 'Compulsory for all calls',
      },
      {
        itemNumber: 4,
        activity: 'Wharfage',
        amount: '0.75',
        formula: '#GT#*0.75',
        activityCode: 'WFG',
        slab: 'General cargo',
        specialConditions: 'Free for ships <10,000 GT',
      },
    ],
  },
  Shanghai: {
    currency: 'CNY',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.50',
        formula: '#GT#*2.50',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Surcharge for >100,000 GT',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '380.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
        specialConditions: 'Transshipment at −5%',
      },
      {
        itemNumber: 3,
        activity: 'Environmental Fee',
        amount: '50.00',
        formula: 'Per TEU',
        activityCode: 'ENV',
        slab: 'All containers',
        specialConditions: 'Levied on imports & exports',
      },
      {
        itemNumber: 4,
        activity: 'Towage',
        amount: '0.08',
        formula: '#GT#*#HOUR#*0.08',
        activityCode: 'TOW',
        slab: 'Up to 5 hours',
        specialConditions: 'Additional overtime rates',
      },
    ],
  },
  Rotterdam: {
    currency: 'EUR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.80',
        formula: '#GT#*2.80',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Volume discounts for frequent callers',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '55.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
        specialConditions: 'Oversized +€20 per TEU',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Handling',
        amount: '95.00',
        formula: 'Per TEU',
        activityCode: 'THC',
        slab: 'Import/Export',
        specialConditions: 'Empty at −15%',
      },
      {
        itemNumber: 4,
        activity: 'Dredging Surcharge',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'DRG',
        slab: 'All vessels',
        specialConditions: 'Applies Mar–Oct only',
      },
    ],
  },
  'Los Angeles': {
    currency: 'USD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.35',
        formula: '#GT#*0.35',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '2.50',
        formula: '#GT#*2.50',
        activityCode: 'PTG',
        slab: '≤ 35,000 GT',
      },
      {
        itemNumber: 3,
        activity: 'Berth Hire',
        amount: '0.020',
        formula: '#GT#*#HOUR#*0.020',
        activityCode: 'BHD',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Hazardous Cargo Fee',
        amount: '75.00',
        formula: 'Per tonne',
        activityCode: 'HZC',
        slab: 'Class 1–9',
        specialConditions: 'Additional permit required',
      },
    ],
  },
  Dubai: {
    currency: 'AED',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.20',
        formula: '#GT#*1.20',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. AED 2,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '180.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
        specialConditions: 'Express +20%',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Security',
        amount: '45.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Towage',
        amount: '0.10',
        formula: '#GT#*0.10',
        activityCode: 'TOW',
        slab: 'Per hour',
        specialConditions: 'Fuel surcharge included',
      },
    ],
  },
  Busan: {
    currency: 'KRW',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '300.00',
        formula: '#GT#*300',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '500.00',
        formula: '#GT#*500',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Vessel Traffic Service',
        amount: '100.00',
        formula: 'Per call',
        activityCode: 'VTS',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '60.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  'Hong Kong': {
    currency: 'HKD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.00',
        formula: '#GT#*1.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Air Pollution Levy',
        amount: '7.00',
        formula: 'Per GT',
        activityCode: 'APL',
        slab: 'All vessels',
        specialConditions: 'Collected on arrival',
      },
      {
        itemNumber: 3,
        activity: 'Security Fee',
        amount: '20.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Container Haulage',
        amount: '30.00',
        formula: 'Per TEU',
        activityCode: 'HAU',
        slab: 'Standard',
      },
    ],
  },
  Antwerp: {
    currency: 'EUR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.20',
        formula: '#GT#*2.20',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '50.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Dredging Surcharge',
        amount: '0.06',
        formula: '#GT#*0.06',
        activityCode: 'DRG',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'CSC Inspection',
        amount: '120.00',
        formula: 'Per container',
        activityCode: 'CSC',
        slab: 'All containers',
      },
    ],
  },
  Hamburg: {
    currency: 'EUR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.50',
        formula: '#GT#*2.50',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Environmental Levy',
        amount: '3.00',
        formula: 'Per GT',
        activityCode: 'ENV',
        slab: '≥ 20,000 GT',
      },
      {
        itemNumber: 3,
        activity: 'Towage',
        amount: '0.09',
        formula: '#GT#*0.09',
        activityCode: 'TOW',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '58.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  'Long Beach': {
    currency: 'USD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.30',
        formula: '#GT#*0.30',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Berth Hire',
        amount: '0.018',
        formula: '#GT#*#HOUR#*0.018',
        activityCode: 'BHD',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Security Fee',
        amount: '25.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Hazardous Cargo Fee',
        amount: '85.00',
        formula: 'Per tonne',
        activityCode: 'HZC',
        slab: 'Class 1–9',
      },
    ],
  },
  'Tanjung Priok': {
    currency: 'IDR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.12',
        formula: '#GT#*0.12',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '350.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'VTS Charge',
        amount: '500.00',
        formula: 'Per call',
        activityCode: 'VTS',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Wharfage',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'WFG',
        slab: 'General cargo',
      },
    ],
  },
  'Jebel Ali': {
    currency: 'AED',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.10',
        formula: '#GT#*1.10',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '175.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Security',
        amount: '40.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'LCL Handling Surcharge',
        amount: '90.00',
        formula: 'Per m³',
        activityCode: 'LCL',
        slab: '≤ 10 m³',
      },
    ],
  },
  'New York': {
    currency: 'USD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.40',
        formula: '#GT#*0.40',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '3.00',
        formula: '#GT#*3.00',
        activityCode: 'PTG',
        slab: '≥ 50,000 GT',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Handling',
        amount: '80.00',
        formula: 'Per TEU',
        activityCode: 'THC',
        slab: 'Import/Export',
      },
      {
        itemNumber: 4,
        activity: 'Icebreaking Surcharge',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'ICE',
        slab: 'Jan–Mar',
      },
    ],
  },
  Kaohsiung: {
    currency: 'TWD',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.20',
        formula: '#GT#*1.20',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '1,800.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Paperless Doc Fee',
        amount: '100.00',
        formula: 'Per manifest',
        activityCode: 'DOC',
        slab: 'All shipments',
      },
      {
        itemNumber: 4,
        activity: 'Wharfage',
        amount: '0.10',
        formula: '#GT#*0.10',
        activityCode: 'WFG',
        slab: 'General cargo',
      },
    ],
  },
  Qingdao: {
    currency: 'CNY',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.20',
        formula: '#GT#*2.20',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.80',
        formula: '#GT#*1.80',
        activityCode: 'PTG',
        slab: '≤ 50,000 GT',
      },
      {
        itemNumber: 3,
        activity: 'Overdimension Surcharge',
        amount: '500.00',
        formula: 'Per item',
        activityCode: 'ODS',
        slab: 'Any unit >20 m',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '360.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  'Port Klang': {
    currency: 'MYR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.00',
        formula: '#GT#*1.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '170.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Security Levy',
        amount: '12.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Wharf Storage Fee',
        amount: '5.00',
        formula: 'Per day',
        activityCode: 'STF',
        slab: 'First 3 days free',
      },
    ],
  },
  Tianjin: {
    currency: 'CNY',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.00',
        formula: '#GT#*2.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.60',
        formula: '#GT#*1.60',
        activityCode: 'PTG',
        slab: '≤ 60,000 GT',
      },
      {
        itemNumber: 3,
        activity: 'Air Emissions Fee',
        amount: '10.00',
        formula: 'Per TEU',
        activityCode: 'AEF',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '370.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  'Ningbo-Zhoushan': {
    currency: 'CNY',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.90',
        formula: '#GT#*1.90',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '355.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'VTS Charge',
        amount: '150.00',
        formula: 'Per call',
        activityCode: 'VTS',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Pilotage',
        amount: '1.70',
        formula: '#GT#*1.70',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
    ],
  },
  Guangzhou: {
    currency: 'CNY',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.10',
        formula: '#GT#*2.10',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '365.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Environmental Fund',
        amount: '8.00',
        formula: 'Per TEU',
        activityCode: 'ENF',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Mooring Services',
        amount: '200.00',
        formula: 'Per operation',
        activityCode: 'MOR',
        slab: 'All vessels',
      },
    ],
  },
  Felixstowe: {
    currency: 'GBP',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '1.50',
        formula: '#GT#*1.50',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '48.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Biodiversity Fee',
        amount: '0.10',
        formula: '#GT#*0.10',
        activityCode: 'BIO',
        slab: 'All vessels',
        specialConditions: 'Supports habitat conservation',
      },
      {
        itemNumber: 4,
        activity: 'Berth Premium',
        amount: '20.00',
        formula: 'Per move',
        activityCode: 'BHP',
        slab: 'Peak hours only',
      },
    ],
  },
  Colombo: {
    currency: 'LKR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.50',
        formula: '#GT#*0.50',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.00',
        formula: '#GT#*1.00',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Port Maintenance Levy',
        amount: '15.00',
        formula: 'Per TEU',
        activityCode: 'PML',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '200.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Santos: {
    currency: 'BRL',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.80',
        formula: '#GT#*0.80',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '250.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Waterway Tax',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'WAT',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Security Levy',
        amount: '18.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
    ],
  },
  Salalah: {
    currency: 'OMR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '0.90',
        formula: '#GT#*0.90',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '230.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Quay Rent',
        amount: '0.03',
        formula: '#GT#*#HOUR#*0.03',
        activityCode: 'QUR',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Towage',
        amount: '0.07',
        formula: '#GT#*0.07',
        activityCode: 'TOW',
        slab: 'Per hour',
      },
    ],
  },
  Piraeus: {
    currency: 'EUR',
    validityPeriod: '2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '2.00',
        formula: '#GT#*2.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.50',
        formula: '#GT#*1.50',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Ice Monitoring Fee',
        amount: '0.04',
        formula: '#GT#*0.04',
        activityCode: 'ICE',
        slab: 'Nov–Feb',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '52.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Mundra: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.00',
        formula: '#GT#*11.00',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. INR 20,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '3,000.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Railway Surcharge',
        amount: '500.00',
        formula: 'Per TEU',
        activityCode: 'RLS',
        slab: 'Intermodal',
      },
      {
        itemNumber: 4,
        activity: 'Security Fee',
        amount: '15.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
    ],
  },
  'Nhava Sheva': {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.50',
        formula: '#GT#*12.50',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. INR 25,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '3,200.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Passenger Service Fee',
        amount: '50.00',
        formula: 'Per person',
        activityCode: 'PSF',
        slab: 'Cruise calls',
      },
      {
        itemNumber: 4,
        activity: 'Congestion Surcharge',
        amount: '2.00',
        formula: 'Per TEU',
        activityCode: 'CNS',
        slab: 'Peak season only',
      },
    ],
  },
  Chennai: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.80',
        formula: '#GT#*11.80',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. INR 22,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '3,000.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Port Community System Fee',
        amount: '200.00',
        formula: 'Per BL',
        activityCode: 'PCS',
        slab: 'All shipments',
      },
      {
        itemNumber: 4,
        activity: 'Security Surcharge',
        amount: '20.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
    ],
  },
  Visakhapatnam: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.00',
        formula: '#GT#*12.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.30',
        formula: '#GT#*1.30',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Oil Spill Response Fund',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'OSR',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '2,800.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Cochin: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '13.00',
        formula: '#GT#*13.00',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '2,900.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Marine Service Charge',
        amount: '0.04',
        formula: '#GT#*0.04',
        activityCode: 'MSC',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Environmental Cess',
        amount: '5.00',
        formula: 'Per TEU',
        activityCode: 'ENV',
        slab: 'All containers',
      },
    ],
  },
  Kandla: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.50',
        formula: '#GT#*11.50',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '2,750.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Port Development Fee',
        amount: '100.00',
        formula: 'Per TEU',
        activityCode: 'PDF',
        slab: 'All containers',
      },
      {
        itemNumber: 4,
        activity: 'Security Fee',
        amount: '18.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
    ],
  },
  Paradip: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.20',
        formula: '#GT#*12.20',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.45',
        formula: '#GT#*1.45',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Container Handling',
        amount: '2,850.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 4,
        activity: 'Dredging Levy',
        amount: '0.02',
        formula: '#GT#*0.02',
        activityCode: 'DRG',
        slab: 'All vessels',
      },
    ],
  },
  Tuticorin: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.60',
        formula: '#GT#*11.60',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Berth Hire',
        amount: '0.015',
        formula: '#GT#*#HOUR#*0.015',
        activityCode: 'BHD',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Container Handling',
        amount: '2,700.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 4,
        activity: 'Harbor Dues',
        amount: '0.03',
        formula: '#GT#*0.03',
        activityCode: 'HBD',
        slab: 'All vessels',
      },
    ],
  },
  Mangalore: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.90',
        formula: '#GT#*11.90',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Towing',
        amount: '0.07',
        formula: '#GT#*0.07',
        activityCode: 'TOW',
        slab: 'Per hour',
      },
      {
        itemNumber: 3,
        activity: 'Container Handling',
        amount: '2,650.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 4,
        activity: 'Oil Pollution Fee',
        amount: '0.05',
        formula: '#GT#*0.05',
        activityCode: 'OPF',
        slab: 'All vessels',
      },
    ],
  },
  Mormugao: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.30',
        formula: '#GT#*12.30',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.55',
        formula: '#GT#*1.55',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'Coal Handling Surcharge',
        amount: '30.00',
        formula: 'Per tonne',
        activityCode: 'CHS',
        slab: 'Coal vessels only',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '2,700.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Kolkata: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.40',
        formula: '#GT#*12.40',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.70',
        formula: '#GT#*1.70',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'River Conservancy Fee',
        amount: '0.02',
        formula: '#GT#*0.02',
        activityCode: 'RCF',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '2,600.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Mumbai: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.50',
        formula: '#GT#*12.50',
        activityCode: 'PDS',
        slab: 'All vessels',
        specialConditions: 'Min. INR 25,000 per call',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '3,200.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Terminal Handling',
        amount: '5,500.00',
        formula: 'Per TEU',
        activityCode: 'THC',
        slab: 'Import/Export',
      },
      {
        itemNumber: 4,
        activity: 'Security Surcharge',
        amount: '25.00',
        formula: 'Per TEU',
        activityCode: 'SEC',
        slab: 'All containers',
      },
    ],
  },
  Haldia: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '12.20',
        formula: '#GT#*12.20',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Pilotage',
        amount: '1.65',
        formula: '#GT#*1.65',
        activityCode: 'PTG',
        slab: 'All vessels',
      },
      {
        itemNumber: 3,
        activity: 'River Dredging Fee',
        amount: '0.03',
        formula: '#GT#*0.03',
        activityCode: 'DRG',
        slab: 'All vessels',
      },
      {
        itemNumber: 4,
        activity: 'Container Handling',
        amount: '2,550.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
    ],
  },
  Ennore: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.70',
        formula: '#GT#*11.70',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '2,650.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'Wharfage',
        amount: '0.04',
        formula: '#GT#*0.04',
        activityCode: 'WFG',
        slab: 'General cargo',
      },
      {
        itemNumber: 4,
        activity: 'Environmental Surcharge',
        amount: '5.00',
        formula: 'Per TEU',
        activityCode: 'ENV',
        slab: 'All containers',
      },
    ],
  },
  Dahej: {
    currency: 'INR',
    validityPeriod: '2024-2025',
    charges: [
      {
        itemNumber: 1,
        activity: 'Port Dues',
        amount: '11.80',
        formula: '#GT#*11.80',
        activityCode: 'PDS',
        slab: 'All vessels',
      },
      {
        itemNumber: 2,
        activity: 'Container Handling',
        amount: '2,700.00',
        formula: 'Per TEU',
        activityCode: 'CHC',
        slab: 'Standard',
      },
      {
        itemNumber: 3,
        activity: 'LNG Handling Fee',
        amount: '150.00',
        formula: 'Per unit',
        activityCode: 'LNG',
        slab: 'LNG carriers',
      },
      {
        itemNumber: 4,
        activity: 'Towage',
        amount: '0.06',
        formula: '#GT#*0.06',
        activityCode: 'TOW',
        slab: 'Per hour',
      },
    ],
  },
};
