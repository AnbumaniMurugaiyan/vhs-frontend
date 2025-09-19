import {
    DeleteOutlined,
    DoubleLeftOutlined,
    DoubleRightOutlined,
    EditOutlined,
    ExportOutlined,
    FileAddOutlined,
    FileTextOutlined,
    LeftOutlined,
    PrinterOutlined,
    RightOutlined,
    SaveOutlined,
    SearchOutlined,
    UndoOutlined,
} from "@ant-design/icons";
import type { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { Button, Col, DatePicker, Input, Modal, Row, Tooltip, Select } from "antd";
import dayjs from "dayjs";
import AgGridClientSide from "@/components/ag-grid/AgGridClientSide";
import { PrlSelect } from '@/components/form-fields';
import React, { useCallback, useMemo, useRef, useState } from "react";
import "./VesselHusbandingSystem.css";

interface HotelBookingProps { embedded?: boolean }
const HotelBooking: React.FC<HotelBookingProps> = ({ embedded }) => {
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState("Search");
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);
  const [selectedLookupRow, setSelectedLookupRow] = useState<any | null>(null);
  // Static dataset for Hotel Name lookup
  const HOTEL_NAME_DATA = [
    { C1: "2017VSL00000018", C2: "Centro Barsha Rotana Hotel", rk: 0 },
    { C1: "2017VSL00000019", C2: "The Ritz-Carlton", rk: 1 },
    { C1: "2017VSL00000020", C2: "Dunes Hotel Apartments -Oud Metha", rk: 2 },
    { C1: "2017VSL00000021", C2: "Dunes Hotel Apartments -Barsha", rk: 3 },
    { C1: "2017VSL00000022", C2: "Dunes Hotel Apartments - Al Muhaisnah", rk: 4 },
    { C1: "2017VSL00000024", C2: "Sofitel Dubai Jumeirah Beach", rk: 5 },
    { C1: "2017VSL00000026", C2: "Holiday Inn Express Safa park", rk: 6 },
    { C1: "2017VSL00000027", C2: "Holiday Inn Express Dubai Internet City", rk: 7 },
    { C1: "2017VSL00000030", C2: "Hilton Dubai Jumeirah", rk: 8 },
    { C1: "2017VSL00000031", C2: "Pullman Dubai Jumeirah Lakes Towers", rk: 9 },
    { C1: "2017VSL00000032", C2: "Ramada Plaza Jumeirah Beach", rk: 10 },
    { C1: "2017VSL00000033", C2: "Movenpick Hotel Jumeirah Beach", rk: 11 },
    { C1: "2017VSL00000034", C2: "JA Resorts & Hotels", rk: 12 },
    { C1: "2017VSL00000035", C2: "Amwaj Rotana", rk: 13 },
    { C1: "2017VSL00000036", C2: "Roda Al Bustan Dubai Airport Hotel", rk: 14 },
    { C1: "2017VSL00000037", C2: "Roda Al Murooj Downtown Dubai Hotel & Suites", rk: 15 },
    { C1: "2017VSL00000039", C2: "ASCOT HOTEL", rk: 16 },
    { C1: "2017VSL00000040", C2: "ROYAL ASCOT HOTEL", rk: 17 },
    { C1: "2017VSL00000042", C2: "SEA VIEW HOTEL", rk: 18 },
    { C1: "2018VSL00000001", C2: "Holiday Inn Express Jumeirah", rk: 19 },
    { C1: "2018VSL00000002", C2: "Holiday Inn Express Airport", rk: 20 },
    { C1: "2018VSL00000003", C2: "Ramada Jumeirah", rk: 21 },
    { C1: "2018VSL00000004", C2: "SEA VIEW HOTEL", rk: 22 },
    { C1: "2018VSL00000005", C2: "ASCOT & ROYAL ASCOT HOTEL", rk: 23 },
    { C1: "2018VSL00000006", C2: "ASCOT & ROYAL ASCOT HOTEL", rk: 24 },
    { C1: "2018VSL00000009", C2: "Avenue Hotel", rk: 25 },
    { C1: "2018VSL00000010", C2: "Mercure Gold Hotel", rk: 26 },
    { C1: "2018VSL00000011", C2: "Armada Blue Bay Hotel", rk: 27 },
    { C1: "2019VSL00000001", C2: "HILTON GARDEN INN DUBAI- AL  MINA", rk: 28 },
    { C1: "2019VSL00000008", C2: "AL MANZEL HOTEL APARTMENTS", rk: 29 },
    { C1: "2019VSL00000010", C2: "Grayton Hotel", rk: 30 },
    { C1: "2020VSL00000001", C2: "Al shafar Budget Hotels FZE", rk: 31 },
    { C1: "2020VSL00000002", C2: "HILTON GARDEN AL BARSHA", rk: 32 },
    { C1: "2020VSL00000003", C2: "Movenpick hotel & Apartments Bur Dubai", rk: 33 },
    { C1: "2020VSL00000004", C2: "CANVAS HOTEL", rk: 34 },
    { C1: "2021VSL00000001", C2: "CANOPY BY HILTON", rk: 35 },
    { C1: "2021VSL00000002", C2: "SKYLARK HOTEL APARTMENTS", rk: 36 },
    { C1: "2021VSL00000003", C2: "DOUBLE TREE BY HILTON", rk: 37 },
  ];

  // Static dataset for Complimentary Location lookup (From/To)
  const LOCATION_DATA = [
    { C1: "AAN", C2: "Al Ain", rk: 0 },
    { C1: "ABBH", C2: "ARMADA BLUEBAY HOTEL", rk: 1 },
    { C1: "ADXB", C2: "Abu Dhabi City", rk: 2 },
    { C1: "ADXB1", C2: "Abu Dhabi", rk: 3 },
    { C1: "AEFJR", C2: "FUJAIRAH PORT", rk: 4 },
    { C1: "AEJE", C2: "Jebel Ali Airport", rk: 5 },
    { C1: "AEJE1", C2: "Jebel Ali Port Fze", rk: 6 },
    { C1: "AEJEA", C2: "Jebel Ali", rk: 7 },
    { C1: "AEKHL", C2: "KHALIFA PORT", rk: 8 },
    { C1: "AEKLF", C2: "KHOR FAKKAN PORT", rk: 9 },
    { C1: "AESHJ", C2: "SHARJAH PORT", rk: 10 },
    { C1: "ALB", C2: "Al Barsha", rk: 11 },
    { C1: "ALMAN", C2: "AL MANZIL HOTEL APARTMENTS ABU DHABI", rk: 12 },
    { C1: "ALMIA", C2: "AL MAKTOUM INTERNATIONAL AIRPORT", rk: 13 },
    { C1: "AMOV", C2: "MOVENPICK DXB", rk: 14 },
    { C1: "ASCHT", C2: "ASCOT HOTEL", rk: 15 },
    { C1: "ASCOT", C2: "ASCOT HOTEL", rk: 16 },
    { C1: "ASDXB", C2: "AL SHAFAR BUDGET HOTELS FZE", rk: 17 },
    { C1: "AUHIA", C2: "ABU DHABI INTERNATIONAL AIRPORT", rk: 18 },
    { C1: "BUR", C2: "Bur Dubai", rk: 19 },
    { C1: "CBH", C2: "Canopy By Hilton", rk: 20 },
    { C1: "DDD", C2: "Dubai Dry Docks", rk: 21 },
    { C1: "DIB", C2: "Dibba", rk: 22 },
    { C1: "DMA", C2: "Dubai Marina", rk: 23 },
    { C1: "DRWMG", C2: "DRYDOCKS WORLD MAIN GATE", rk: 24 },
    { C1: "DTBH", C2: "DOUBLE TREE BY HILTON", rk: 25 },
    { C1: "DUNES", C2: "DUNES HOTEL APARTMENTS AL BARSHA", rk: 26 },
    { C1: "DWC", C2: "DWC Airport", rk: 27 },
    { C1: "DXB", C2: "Dubai", rk: 28 },
    { C1: "DXB1", C2: "Dubai City", rk: 29 },
    { C1: "DXB2", C2: "Dubai Local", rk: 30 },
    { C1: "DXBT1", C2: "DUBAI INTERNATIONAL AIRPORT TERMINAL 1", rk: 31 },
    { C1: "DXBT2", C2: "DUBAI INTERNATIONAL AIRPORT TERMINAL 2", rk: 32 },
    { C1: "DXBT3", C2: "DUBAI INTERNATIONAL AIRPORT TERMINAL 3", rk: 33 },
    { C1: "FUJ", C2: "Fujairah Port/City", rk: 34 },
    { C1: "FUJ1", C2: "Fujairah", rk: 35 },
    { C1: "FUJ2", C2: "Fujairah Local", rk: 36 },
    { C1: "GRAYT", C2: "GRAYTON HOTEL", rk: 37 },
    { C1: "HAM", C2: "Hamriyah/Shj aprt/AHI/DIP", rk: 38 },
    { C1: "HIEDA", C2: "HOLIDAY INN EXPRESS DUBAI AIRPORT HOTEL", rk: 39 },
    { C1: "HILGB", C2: "HILTON GARDEN AL BARSHA", rk: 40 },
    { C1: "HLGAM", C2: "HILTON GARDEN INN AL MINA", rk: 41 },
    { C1: "HNNJH", C2: "HOLIDAY INN EXPRESS JUMEIRAH HOTEL", rk: 42 },
    { C1: "IBISR", C2: "IBIS HOTEL DUBAI AL RIGGA", rk: 43 },
    { C1: "IDDD", C2: "Inside Dubai Dry Docks", rk: 44 },
    { C1: "JEAG3", C2: "JEBEL ALI GDRFA OFFICE INSIDE NEAR GATE NUMBER 3", rk: 45 },
    { C1: "JEAG7", C2: "JEBEL ALI PORT GATE NUMBER 7", rk: 46 },
    { C1: "JEAGC", C2: "JEBEL ALI GENERAL CARGO", rk: 47 },
    { C1: "JECT1", C2: "JEBEL ALI CONTAINER TERMINAL 1", rk: 48 },
    { C1: "JECT2", C2: "JEBEL ALI CONTAINER TERMINAL 2", rk: 49 },
    { C1: "JECT3", C2: "JEBEL ALI CONTAINER TERMINAL 3", rk: 50 },
    { C1: "JECT4", C2: "JEBEL ALI CONTAINER TERMINAL 4", rk: 51 },
    { C1: "KFP", C2: "Khor Fakkan Port", rk: 52 },
    { C1: "MSP", C2: "Mina Saqr Port", rk: 53 },
    { C1: "MYAIR", C2: "MALAYSIA AIRPORT", rk: 54 },
    { C1: "MYPK1", C2: "PORTKLANG WESTPORT", rk: 55 },
    { C1: "MYPK2", C2: "PORTKLANG NORTHPORT", rk: 56 },
    { C1: "MYPKC", C2: "PORTKLANG CLINIC", rk: 57 },
    { C1: "PJH", C2: "Paim Jumeirah", rk: 58 },
    { C1: "PRAGO", C2: "PORT RASHID GDRFA OFFICE", rk: 59 },
    { C1: "PRDXB", C2: "CANVAS HOTEL", rk: 60 },
    { C1: "RAK", C2: "Ras Al Khaimah", rk: 61 },
    { C1: "RAMJH", C2: "RAMADA JUMEIRAH HOTEL", rk: 62 },
    { C1: "RDBCH", C2: "RADISSON BLU CREEK HOTEL", rk: 63 },
    { C1: "ROTCH", C2: "ROVE TRADE CENTER HOTEL", rk: 64 },
    { C1: "SEAVI", C2: "SEAVIEW HOTEL", rk: 65 },
    { C1: "SGAIR", C2: "SINGAPORE AIRPORT", rk: 66 },
    { C1: "SGBRA", C2: "Brani Terminal", rk: 67 },
    { C1: "SGCIA", C2: "Changi International Airport", rk: 68 },
    { C1: "SGCIT", C2: "City Area", rk: 69 },
    { C1: "SGFUR", C2: "Furama Riverfront Singapore", rk: 70 },
    { C1: "SGHAR", C2: "Harbourfront", rk: 71 },
    { C1: "SGHOT", C2: "SINGAPORE HOTEL", rk: 72 },
    { C1: "SGIBS", C2: "IBIS Hotel Bencoolen", rk: 73 },
    { C1: "SGJP", C2: "JURONG PORT", rk: 74 },
    { C1: "SGJUR", C2: "Jurong", rk: 75 },
    { C1: "SGKEP", C2: "Keppel", rk: 76 },
    { C1: "SGMBC", C2: "MBCCS", rk: 77 },
    { C1: "SGMIR", C2: "Hotel Miramar (Singapore) Ltd", rk: 78 },
    { C1: "SGMSP", C2: "MARINA SOUTH PIER", rk: 79 },
    { C1: "SGPAN", C2: "Pandan", rk: 80 },
    { C1: "SGPSA", C2: "PSA Pasir Panjang", rk: 81 },
    { C1: "SGSEM", C2: "Sembawang", rk: 82 },
    { C1: "SGSMT", C2: "Sembcorp Marine Tuas South Boulevard Mega Yard", rk: 83 },
    { C1: "SGTAN", C2: "Tanjong Pagar", rk: 84 },
    { C1: "SGTUA", C2: "Tuas Shipyards", rk: 85 },
    { C1: "SGVSL", C2: "CONTAINER PORT", rk: 86 },
    { C1: "SGWCP", C2: "West Coast Pier", rk: 87 },
    { C1: "SGWOO", C2: "Woodlands", rk: 88 },
    { C1: "SGYIS", C2: "Yishun Area", rk: 89 },
    { C1: "SHA", C2: "Sharjah City/Khalid Port", rk: 90 },
    { C1: "SHJ", C2: "Sharjah", rk: 91 },
    { C1: "SHJIA", C2: "SHARJAH INTERNATIONAL AIRPORT", rk: 92 },
    { C1: "SKYH", C2: "SKYLARK HOTEL APARTMENT", rk: 93 },
    { C1: "SZR", C2: "Sheik Zayed Road", rk: 94 },
    { C1: "TOBEN", C2: "TO BE NOTIFIED LATER ON", rk: 95 },
    { C1: "WDXB", C2: "Within Dubai City - Local", rk: 96 },
    { C1: "WFUJ", C2: "Within Fujairah", rk: 97 },
    { C1: "WIDXB", C2: "Within Dubai City ", rk: 98 },
  ];
  const [pickupEnabled, setPickupEnabled] = useState(false);
  const [dropEnabled, setDropEnabled] = useState(false);

  const openLookup = (title?: string) => {
    if (title) setLookupTitle(title);
    // Configure lookup based on request
    if (title && title.includes('Hotel')) {
      setLookupColumnDefs([
        { headerName: 'Hotel Code', field: 'hotelCode', sortable: true, filter: true, flex: 1, minWidth: 200, resizable: true },
        { headerName: 'Hotel Name', field: 'hotelName', sortable: true, filter: true, flex: 2, minWidth: 240, resizable: true },
      ]);
      // Map provided dataset (C1 -> hotelCode, C2 -> hotelName)
      setLookupRowData(
        HOTEL_NAME_DATA.map((r) => ({ hotelCode: r.C1, hotelName: r.C2, rk: r.rk }))
      );
    } else if (title && (title.includes('Location'))) {
      setLookupColumnDefs([
        { headerName: 'Location Code', field: 'locationCode', sortable: true, filter: true, flex: 1, minWidth: 180, resizable: true },
        { headerName: 'Location Name', field: 'locationName', sortable: true, filter: true, flex: 2, minWidth: 240, resizable: true },
      ]);
      setLookupRowData(
        LOCATION_DATA.map((r) => ({ locationCode: r.C1, locationName: r.C2, rk: r.rk }))
      );
    } else {
      setLookupColumnDefs([
        { headerName: 'Code', field: 'code', sortable: true, filter: true, flex: 1 },
        { headerName: 'Name', field: 'name', sortable: true, filter: true, flex: 2 },
      ]);
      setLookupRowData([]);
    }
    setIsLookupOpen(true);
  };
  const closeLookup = () => setIsLookupOpen(false);

  const [hotelName, setHotelName] = useState('');
  const handleLookupRowClick = useCallback((params: any) => {
    setSelectedLookupRow(params?.data || null);
  }, []);
  const handleLookupOk = useCallback(() => {
    if (selectedLookupRow) {
      // Map hotel name lookup
      const hn = selectedLookupRow.hotelName || selectedLookupRow.C2;
      if (hn) setHotelName(hn);
    }
    setIsLookupOpen(false);
    setSelectedLookupRow(null);
  }, [selectedLookupRow]);

  // Reference search state (same as Visa Process)
  const [isRefSearchOpen, setIsRefSearchOpen] = useState(false);
  const [refSearchTab, setRefSearchTab] = useState<'search' | 'advanced'>('search');
  const [refFavorite, setRefFavorite] = useState(false);
  type RefFilterRow = { field: string; op: string; value: string; join: '' | 'AND' | 'OR' };
  const REF_FIELDS = [
    'Reference No',
    'Request Type',
    'Vessel Name',
    'Vessel Code',
    'Voyage No',
    'Bound',
    'First Name',
    'Sur Name',
  ];
  const REF_OPS = [
    'Contains',
    'Equal To',
    'Not Equal To',
    'Starts With',
    'Does Not Starts With',
    'End With',
    'Does Not End With',
    'Does Not Contains',
  ];
  const [refRows, setRefRows] = useState<RefFilterRow[]>([
    { field: 'Reference No', op: 'Contains', value: '', join: '' },
    { field: 'Reference No', op: 'Contains', value: '', join: '' },
    { field: 'Reference No', op: 'Contains', value: '', join: '' },
  ]);
  // 8-column grid for reference search
  const gridRefRefSearch = useRef<AgGridReact<any>>(null);
  const refSearchColumnDefs = useMemo<ColDef[]>(() => {
    const base: Partial<ColDef> = { sortable: true, filter: true, flex: 1, minWidth: 160, resizable: true };
    return [
      { ...base, headerName: 'Ref No', field: 'refno' },
      { ...base, headerName: 'Req Type', field: 'reqType' },
      { ...base, headerName: 'Vessel Name', field: 'vesselName' },
      { ...base, headerName: 'Vessel Code', field: 'vesselCode' },
      { ...base, headerName: 'Voyage No', field: 'voyageNo' },
      { ...base, headerName: 'Bound', field: 'bound' },
      { ...base, headerName: 'First Name', field: 'firstName' },
      { ...base, headerName: 'Surname', field: 'surname' },
    ];
  }, []);
  const [refSearchRowData] = useState<any[]>([]);

  const hotelColumnDefs = useMemo<ColDef[]>(() => {
    const base: Partial<ColDef> = {
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 200,
      maxWidth: 300,
      resizable: true,
      pivot: true,
    };
    return [
      { ...base, headerName: "Email", field: "email" },
      { ...base, headerName: "Request Type", field: "requestType" },
      { ...base, headerName: "Crew Name", field: "crewName" },
      { ...base, headerName: "Book Number", field: "bookNumber" },
      { ...base, headerName: "Book Date", field: "bookDate" },
      { ...base, headerName: "Hotel Name", field: "hotelName" },
      { ...base, headerName: "Type of Booking", field: "typeOfBooking" },
      { ...base, headerName: "Check In Date", field: "checkInDate" },
      { ...base, headerName: "Check Out Date", field: "checkOutDate" },
      { ...base, headerName: "Hotel Confirm No", field: "hotelConfirmNo" },
      { ...base, headerName: "Hotel Confirm Date", field: "hotelConfirmDate" },
      { ...base, headerName: "Arrival/Departure Date", field: "arrivalDepartureDate" },
      { ...base, headerName: "ETA", field: "eta" },
      { ...base, headerName: "ETD", field: "etd" },
      { ...base, headerName: "Remarks", field: "remarks" },
      { ...base, headerName: "Number of Occupants", field: "numberOfOccupants" },
      { ...base, headerName: "Complimentary Pickup", field: "complimentaryPickup" },
      { ...base, headerName: "From Location", field: "fromLocation1" },
      { ...base, headerName: "To Location", field: "toLocation1" },
      { ...base, headerName: "Complimentary Drop", field: "complimentaryDrop" },
      { ...base, headerName: "From Location", field: "fromLocation2" },
      { ...base, headerName: "To Location", field: "toLocation2" },
      { ...base, headerName: "Status", field: "status" },
    ];
  }, []);

  // Real Ag Grid state/helpers (same wrapper as Status Report)
  const gridRefHotel = useRef<AgGridReact<any>>(null);
  const [rowDataHotel, setRowDataHotel] = useState<any[]>([]);
  const [loadingHotel] = useState(false);
  const [searchLoadingHotel] = useState(false);
  const sizeHotel: any = "h-[calc(100vh-450px)]";
  const [moduleTemplateHotel] = useState("hotel-booking");
  const [computedExcelNameHotel] = useState("hotel-booking");
  const gridRefHotelLookup = useRef<AgGridReact<any>>(null);

  const onGridReadyHotel = useCallback(async () => {
    setRowDataHotel(rowDataHotel || []);
  }, [rowDataHotel]);

  const onRowClickedHotel = useCallback((params: any) => {
    console.log(params);
  }, []);


  const toolbar = (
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
          background: "#56B494",
          color: "white",
          padding: "4px 12px",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Import Excel
      </button>
      <a
        href="#"
        className="link-btn"
        aria-label="Visa Process"
      >
        <ExportOutlined style={{ color: "#fff", fontSize: 14 }} />
        <span>Visa Process</span>
      </a>
      <a href="#" className="link-btn" aria-label="Hotel Booking">
        <ExportOutlined style={{ color: "#fff", fontSize: 14 }} />
        <span>Service Registration</span>
      </a>
      <a href="#" className="link-btn" aria-label="Transport">
        <ExportOutlined style={{ color: "#fff", fontSize: 14 }} />
        <span>Transport</span>
      </a>
    </div>
  </div>
  );

  const mainForm = (
    <div className="main-form">
      {/* Primary details in the given order */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: "8px" }}>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Reference No</label>
            <div style={{ display: "flex", gap: "4px" }}>
              <input type="text" style={{ flex: 1 }} />
              <Tooltip title="Search Reference">
                <button className="lookup-btn" aria-label="Search Reference" onClick={() => setIsRefSearchOpen(true)}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Vessel Name</label>
            <input type="text" />
          </div>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Vessel Call ID</label>
            <input type="text" aria-label="Vessel Name (2)" />
          </div>
        </Col>
      
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Crew Name</label>
            <input type="text" />
          </div>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Booking No</label>
            <input type="text" />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Type</label>
            <PrlSelect
              defaultValue="ALL"
              options={[
                { value: "ALL", label: "ALL" },
                { value: "VISITORS", label: "Visitors" },
                { value: "SIGN_ON", label: "Sign On" },
                { value: "CREW_PASSENGERS", label: "Crew/Passengers" },
                { value: "SIGN_OFF", label: "Sign Off" },
              ]}
              width="100%"
              size="small"
            />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Booking Date</label>
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" defaultValue={dayjs()} />
          </div>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Hotel Name</label>
            <div style={{ display: "flex", gap: "4px" }}>
              <input type="text" value={hotelName} onChange={(e)=>setHotelName(e.target.value)} style={{ flex: 1 }} />
              <Tooltip title="Search Hotel">
                <button className="lookup-btn" aria-label="Search Hotel" onClick={() => openLookup("Search Hotel")}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
          <div className="form-group">
            <label>Type of Booking</label>
            <PrlSelect
              defaultValue="STANDARD_ROOM"
              options={[
                { value: "STANDARD_ROOM", label: "Standard Room" },
                { value: "DELUXE_ROOM", label: "Deluxe Room" },
                { value: "SUPERIOR_ROOM", label: "Superior Room" },
                { value: "SUITE", label: "Suite" },
                { value: "EXECUTIVE_SUITE", label: "Executive Suite" },
                { value: "ROYAL_SUITE", label: "Royal Suite" },
                { value: "STUDIO_HOTEL_APARTMENT", label: "Studio Hotel Apartment" },
                { value: "HOTEL_APARTMENT", label: "Hotel Apartment" },
                { value: "EXECUTIVE_HOTEL_APARTMENT", label: "Executive Hotel Apartment" },
                { value: "ONE_BEDROOM_HOTEL_APARTMENT", label: "One Bedroom Hotel Apartment" },
                { value: "TWO_BEDROOM_HOTEL_APARTMENT", label: "Two Bedroom Hotel Apartment" },
                { value: "THREE_BEDROOM_HOTEL_APARTMENT", label: "Three Bedroom Hotel Apartment" },
              ]}
              width="100%"
              size="small"
            />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Check In Date</label>
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Check Out Date</label>
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Hotel Confirm No</label>
            <input type="text" />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>No. of Occupants</label>
            <input type="number" />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>Hotel Confirm Date</label>
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" />
          </div>
        </Col>
      </Row>

      {/* Complimentary Pickup & Drop - single row with titled columns */}
      <Row gutter={[8, 0]} className="mainform-row" style={{ marginBottom: "4px" }}>
        <Col xs={24} md={12}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <input type="checkbox" checked={pickupEnabled} onChange={(e) => setPickupEnabled(e.target.checked)} />
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Complimentary Pickup</div>
          </div>
          <Row gutter={6}>
          <Col xs={24} sm={12} md={8}>
              <div className="form-group">
                <label>From Location</label>
                <div style={{ display: "flex", gap: "4px" }}>
                  <input type="text" style={{ flex: 1 }} disabled={!pickupEnabled} />
                  <Tooltip title="Search Pickup From Location">
                    <button className="lookup-btn" aria-label="Search Pickup From Location" onClick={() => openLookup("Search From Location")} disabled={!pickupEnabled}>
                      <SearchOutlined />
                    </button>
                  </Tooltip>
                </div>
              </div>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <div className="form-group">
                <label>To Location</label>
                <div style={{ display: "flex", gap: "4px" }}>
                  <input type="text" style={{ flex: 1 }} disabled={!pickupEnabled} />
                  <Tooltip title="Search Pickup To Location">
                    <button className="lookup-btn" aria-label="Search Pickup To Location" onClick={() => openLookup("Search To Location")} disabled={!pickupEnabled}>
                      <SearchOutlined />
                    </button>
                  </Tooltip>
                </div>
              </div>
            </Col>
          </Row>
        </Col>
        <Col xs={24} md={12}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <input type="checkbox" checked={dropEnabled} onChange={(e) => setDropEnabled(e.target.checked)} />
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Complimentary Drop</div>
          </div>
          <Row gutter={6}>
          <Col xs={24} sm={12} md={8}>
              <div className="form-group">
                <label>From Location</label>
                <div style={{ display: "flex", gap: "4px" }}>
                  <input type="text" style={{ flex: 1 }} disabled={!dropEnabled} />
                  <Tooltip title="Search Drop From Location">
                    <button className="lookup-btn" aria-label="Search Drop From Location" onClick={() => openLookup("Search From Location")} disabled={!dropEnabled}>
                      <SearchOutlined />
                    </button>
                  </Tooltip>
                </div>
              </div>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <div className="form-group">
                <label>To Location</label>
                <div style={{ display: "flex", gap: "4px" }}>
                  <input type="text" style={{ flex: 1 }} disabled={!dropEnabled} />
                  <Tooltip title="Search Drop To Location">
                    <button className="lookup-btn" aria-label="Search Drop To Location" onClick={() => openLookup("Search To Location")} disabled={!dropEnabled}>
                      <SearchOutlined />
                    </button>
                  </Tooltip>
                </div>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Remarks */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: "8px" }}>
        <Col xs={18}>
          <div className="form-group">
            <label>Remarks</label>
            <Input.TextArea style={{ width: "100%", height: 48 }} />
          </div>
        </Col>
        
        <Col className="flex gap-5 pt-10">
          <Button size="small" style={{ background: "#67c18c", color: "#111" }}>Edit</Button>
          <Button size="small" style={{ background: "#e0bfd2", color: "#111" }}>Clear</Button>
        </Col>
      </Row>

    

      <div className="ag-theme-quartz" style={{ height: 410, width: "100%" }}>
        <AgGridClientSide
          tabName="hotel-booking"
          gridRef={gridRefHotel}
          gridApi={gridRefHotel}
          columnDefs={hotelColumnDefs}
          originalScheduleList={[]}
          setSelectedScheduleList={() => {}}
          gridSize={sizeHotel}
          fetchRowData={onGridReadyHotel}
          rowData={rowDataHotel}
          onRowClicked={onRowClickedHotel}
          moduleTemplate={moduleTemplateHotel}
          isLoading={loadingHotel || searchLoadingHotel}
          showEmail
          excelName={computedExcelNameHotel}
        />
      </div>

      <div className="visa-legend">
        <div className="legend-item"><span className="legend-color applied"></span><span>Requested</span></div>
        <div className="legend-item"><span className="legend-color issued"></span><span>Confirmed</span></div>
        <div className="legend-item"><span className="legend-color cancelled"></span><span>Cancelled</span></div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <>
        {toolbar}
        {mainForm}
        {/* Reference Search Modal */}
        <Modal
          title={"Search Reference No"}
          open={isRefSearchOpen}
          onCancel={() => setIsRefSearchOpen(false)}
          onOk={() => setIsRefSearchOpen(false)}
          width={900}
          okText="Search"
          okButtonProps={{ style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' } }}
          cancelText="Close"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 12 }}>Set Favourite</span>
            <span onClick={() => setRefFavorite((v) => !v)} style={{ cursor: 'pointer' }}>
              {refFavorite ? <span style={{ color: '#facc15' }}>★</span> : <span>☆</span>}
            </span>
            <div style={{ marginLeft: 12, display: 'flex', gap: 8 }}>
              <Button type={refSearchTab === 'search' ? 'primary' : 'default'} size="small" onClick={() => setRefSearchTab('search')}>Search</Button>
              <Button type={refSearchTab === 'advanced' ? 'primary' : 'default'} size="small" onClick={() => setRefSearchTab('advanced')}>Advance Search</Button>
            </div>
          </div>

          {refSearchTab === 'search' ? (
            <div>
              {refRows.map((row, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Select size="small" value={row.field} style={{ width: 180 }} onChange={(v) => setRefRows((r) => r.map((x,i)=> i===idx ? { ...x, field: v } : x))} options={REF_FIELDS.map(f=>({ value: f, label: f }))} />
                  <Select size="small" value={row.op} style={{ width: 160 }} onChange={(v) => setRefRows((r) => r.map((x,i)=> i===idx ? { ...x, op: v } : x))} options={REF_OPS.map(o=>({ value: o, label: o }))} />
                  <Input  value={row.value} onChange={(e) => setRefRows((r)=> r.map((x,i)=> i===idx ? { ...x, value: e.target.value } : x))} style={{ flex: 1 }} />
                  { (
                    <Select size="small" value={row.join} style={{ width: 80 }} onChange={(v)=> setRefRows((r)=> r.map((x,i)=> i===idx ? { ...x, join: v as 'AND' | 'OR' } : x))} options={[{ value: 'AND', label: 'AND' }, { value: 'OR', label: 'OR' }]} />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Select size="small" defaultValue={'Reference No'} style={{ width: 180 }} options={REF_FIELDS.map(f=>({ value: f, label: f }))} />
                <Select size="small" defaultValue={'Contains'} style={{ width: 160 }} options={REF_OPS.map(o=>({ value: o, label: o }))} />
                <Input style={{ flex: 1 }} />
                <Select size="small" value={''}  style={{ width: 80 }} onChange={(v)=> setRefRows((r)=> r.map((x,i)=> i===0 ? { ...x, join: v as 'AND' | 'OR' } : x))} options={[{ value: 'AND', label: 'AND' }, { value: 'OR', label: 'OR' }]} />
              </div>
            </div>
          )}

          <div className="ag-theme-quartz" style={{ height: 410, width: "100%" }}>
            <AgGridClientSide
              tabName="reference-search"
              gridRef={gridRefRefSearch}
              gridApi={gridRefRefSearch}
              columnDefs={refSearchColumnDefs}
              rowData={refSearchRowData}
              gridSize={'h-[360px]'}
              moduleTemplate={'lookup'}
              isLoading={false}
              excelName={'Reference-Search'}
            />
          </div>
        </Modal>
        <Modal
          title={lookupTitle}
          open={isLookupOpen}
          onCancel={closeLookup}
          onOk={handleLookupOk}
          width={900}
          okText="Select"
          okButtonProps={{ style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' } }}
          cancelText="Cancel"
        >
          <div className="ag-theme-quartz" style={{ height: 410, width: "100%" }}>
            <AgGridClientSide
              tabName="lookup"
              gridRef={gridRefHotelLookup}
              gridApi={gridRefHotelLookup}
              columnDefs={lookupColumnDefs}
              rowData={lookupRowData}
              gridSize={'h-[360px]'}
              moduleTemplate={'lookup'}
              isLoading={false}
              onRowClicked={handleLookupRowClick}
              excelName={'Hotel-Name-Search'}
            />
          </div>
        </Modal>
      </>
    );
  }

  return (
    <>
      <div className="vessel-husb-system">
        <div className="main-content">
          {toolbar}
          {mainForm}
        </div>
        <div className="footer-bar">
          <div>Version : 1.0.0.1</div>
          <div>Created User : -</div>
          <div>Updated User : -</div>
        </div>
      </div>

      {/* Reference Search Modal */}
      <Modal
        title={"Search Reference No"}
        open={isRefSearchOpen}
        onCancel={() => setIsRefSearchOpen(false)}
        onOk={() => setIsRefSearchOpen(false)}
        width={900}
        okText="Search"
        cancelText="Close"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 12 }}>Set Favourite</span>
          <span onClick={() => setRefFavorite((v) => !v)} style={{ cursor: 'pointer' }}>
            {refFavorite ? <span style={{ color: '#facc15' }}>★</span> : <span>☆</span>}
          </span>
          <div style={{ marginLeft: 12, display: 'flex', gap: 8 }}>
            <Button type={refSearchTab === 'search' ? 'primary' : 'default'} size="small" onClick={() => setRefSearchTab('search')}>Search</Button>
            <Button type={refSearchTab === 'advanced' ? 'primary' : 'default'} size="small" onClick={() => setRefSearchTab('advanced')}>Advance Search</Button>
          </div>
        </div>

        {refSearchTab === 'search' ? (
          <div>
            {refRows.map((row, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Select size="small" value={row.field} style={{ width: 180 }} onChange={(v) => setRefRows((r) => r.map((x,i)=> i===idx ? { ...x, field: v } : x))} options={REF_FIELDS.map(f=>({ value: f, label: f }))} />
                <Select size="small" value={row.op} style={{ width: 160 }} onChange={(v) => setRefRows((r) => r.map((x,i)=> i===idx ? { ...x, op: v } : x))} options={REF_OPS.map(o=>({ value: o, label: o }))} />
                <Input  value={row.value} onChange={(e) => setRefRows((r)=> r.map((x,i)=> i===idx ? { ...x, value: e.target.value } : x))} style={{ flex: 1 }} />
                { (
                  <Select size="small" value={row.join} style={{ width: 80 }} onChange={(v)=> setRefRows((r)=> r.map((x,i)=> i===idx ? { ...x, join: v as 'AND' | 'OR' } : x))} options={[{ value: 'AND', label: 'AND' }, { value: 'OR', label: 'OR' }]} />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Select size="small" defaultValue={'Reference No'} style={{ width: 180 }} options={REF_FIELDS.map(f=>({ value: f, label: f }))} />
              <Select size="small" defaultValue={'Contains'} style={{ width: 160 }} options={REF_OPS.map(o=>({ value: o, label: o }))} />
              <Input style={{ flex: 1 }} />
              <Select size="small" value={''}  style={{ width: 80 }} onChange={(v)=> setRefRows((r)=> r.map((x,i)=> i===0 ? { ...x, join: v as 'AND' | 'OR' } : x))} options={[{ value: 'AND', label: 'AND' }, { value: 'OR', label: 'OR' }]} />
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title={lookupTitle}
        open={isLookupOpen}
        onCancel={closeLookup}
        onOk={closeLookup}
        width={900}
        okText="Select"
        cancelText="Cancel"
      >
        <div className="ag-theme-quartz" style={{ height: 360, width: "100%" }}>
          <AgGridReact rowData={[]} columnDefs={[{ headerName: "Code", field: "code" }, { headerName: "Name", field: "name" }]} rowSelection={"single"} />
        </div>
      </Modal>
    </>
  );
};

export default HotelBooking;


