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
} from '@ant-design/icons';
import type { ColDef } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { Button, Col, DatePicker, Input, Modal, Row, Tooltip, Select, InputNumber } from 'antd';
import { PrlInput } from '@/components/form-fields';
import dayjs from 'dayjs';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import './VesselHusbandingSystem.css';

interface TransportBookingProps { embedded?: boolean }

const TransportBooking: React.FC<TransportBookingProps> = ({ embedded }) => {
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState('Search');
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);
  const [selectedLookupRow, setSelectedLookupRow] = useState<any | null>(null);

  // Reuse static location dataset from Hotel Booking screen shape
  const LOCATION_DATA = [
    { C1: 'DXB', C2: 'Dubai' },
    { C1: 'DXB1', C2: 'Dubai City' },
    { C1: 'DXBT3', C2: 'Dubai Intl Airport T3' },
    { C1: 'JECT1', C2: 'Jebel Ali Terminal 1' },
    { C1: 'JECT2', C2: 'Jebel Ali Terminal 2' },
    { C1: 'FUJ', C2: 'Fujairah Port/City' },
    { C1: 'KFP', C2: 'Khor Fakkan Port' },
    { C1: 'SHJ', C2: 'Sharjah' },
  ];

  const VENDOR_DATA = [
    { C1: 'VEND01', C2: 'Fast Cabs LLC' },
    { C1: 'VEND02', C2: 'City Transport Services' },
    { C1: 'VEND03', C2: 'Port Shuttle Dubai' },
    { C1: 'VEND04', C2: 'Road Runner Logistics' },
  ];
  const transportRef = useRef<AgGridReact<any>>(null)

  const TYPE_OPTIONS = [
    { value: 'ALL', label: 'ALL' },
    { value: 'Visitors', label: 'Visitors' },
    { value: 'Sign On', label: 'Sign On' },
    { value: 'Crew/Passengers', label: 'Crew/Passengers' },
    { value: 'Sign Off', label: 'Sign Off' },
  ];

  const VEHICLE_TYPE_OPTIONS = [
    { value: '15Seated', label: '15 Seated' },
    { value: '30Seated', label: '30 Seated' },
    { value: '7Seated', label: '7 Seated' },
    { value: 'Car', label: 'Car' },
  ];

  // Reference search state (reuse same UX as Hotel Booking)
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

  const openLookup = (title?: string) => {
    if (title) setLookupTitle(title);
    if (title && title.includes('Vendor')) {
      setLookupColumnDefs([
        { headerName: 'Vendor Code', field: 'vendorCode', sortable: true, filter: true, flex: 1, minWidth: 160, resizable: true },
        { headerName: 'Vendor Name', field: 'vendorName', sortable: true, filter: true, flex: 2, minWidth: 240, resizable: true },
      ]);
      setLookupRowData(VENDOR_DATA.map(r => ({ vendorCode: r.C1, vendorName: r.C2 })));
    } else if (title && title.includes('Location')) {
      setLookupColumnDefs([
        { headerName: 'Location Code', field: 'locationCode', sortable: true, filter: true, flex: 1, minWidth: 160, resizable: true },
        { headerName: 'Location Name', field: 'locationName', sortable: true, filter: true, flex: 2, minWidth: 240, resizable: true },
      ]);
      setLookupRowData(LOCATION_DATA.map(r => ({ locationCode: r.C1, locationName: r.C2 })));
    } else {
      setLookupColumnDefs([]);
      setLookupRowData([]);
    }
    setIsLookupOpen(true);
  };
  const closeLookup = () => setIsLookupOpen(false);

  // Toolbar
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
        <span>Hotel Booking</span>
      </a>
    </div>
  </div>
  );

  // Grid
  const gridRef = useRef<AgGridReact<any>>(null);
  const [rowData, setRowData] = useState<any[]>([]);
  const [loading] = useState(false);
  const [searchLoading] = useState(false);
  const size: any = 'h-[calc(100vh-350px)]';
  const [moduleTemplate] = useState('transport-booking');
  const [excelName] = useState('transport-booking');

  const columnDefs = useMemo<ColDef[]>(() => {
    const base: Partial<ColDef> = {
      sortable: true,
      filter: true,
      flex: 1,
      minWidth: 160,
      resizable: true,
    };
    return [
      { ...base, headerName: 'Reference No', field: 'referenceNo' },
      { ...base, headerName: 'Type', field: 'type' },
      { ...base, headerName: 'Crew Name', field: 'crewName' },
      { ...base, headerName: 'Vendor', field: 'vendor' },
      { ...base, headerName: 'Book No', field: 'bookNo' },
      { ...base, headerName: 'Book Date', field: 'bookDate' },
      { ...base, headerName: 'Pick Up Location', field: 'pickupLocation' },
      { ...base, headerName: 'Pick Up Time', field: 'pickupTime' },
      { ...base, headerName: 'Drop Location', field: 'dropLocation' },
      { ...base, headerName: 'Drop Time', field: 'dropTime' },
      { ...base, headerName: 'ETA', field: 'eta' },
      { ...base, headerName: 'ETD', field: 'etd' },
      { ...base, headerName: 'Transport Confirm No', field: 'transportConfirmNo' },
      { ...base, headerName: 'Transport Confirm Date', field: 'transportConfirmDate' },
      { ...base, headerName: 'Arrival/Departure Date', field: 'arrivalDepartureDate' },
      { ...base, headerName: 'Vehicle Type', field: 'vehicleType' },
      { ...base, headerName: 'Max.No. Of Persons', field: 'maxNoOfPersons' },
      { ...base, headerName: 'Remarks', field: 'remarks', minWidth: 220, flex: 2 },
      { ...base, headerName: 'Status', field: 'status' },
      { ...base, headerName: 'Invoiced', field: 'invoiced' },
    ];
  }, []);

  const onGridReady = useCallback(async () => {
    setRowData(rowData || []);
  }, [rowData]);

  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');

  const handleLookupRowClick = useCallback((params: any) => {
    setSelectedLookupRow(params?.data || null);
  }, []);
  const handleLookupOk = useCallback(() => {
    if (selectedLookupRow) {
      // Map location selection based on current lookupTitle
      const locName = selectedLookupRow.C2 || selectedLookupRow.locationName;
      if (lookupTitle.includes('Pickup')) setPickupLocation(locName || '');
      else if (lookupTitle.includes('Drop')) setDropLocation(locName || '');
    }
    setIsLookupOpen(false);
    setSelectedLookupRow(null);
  }, [selectedLookupRow, lookupTitle]);

  const mainForm = (
    <div className="main-form">
      {/* Row 1 */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: '8px' }}>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Reference No</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <input type="text" style={{ flex: 1 }} />
              <Tooltip title="Search Reference">
                <button className="lookup-btn" aria-label="Search Reference" onClick={() => setIsRefSearchOpen(true)}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <PrlInput label="Vessel Name" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <PrlInput label="Vessel Call ID" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Type</label>
            <Select size="small" defaultValue={'ALL'} options={TYPE_OPTIONS} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <PrlInput label="Crew Name" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Vendor</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <PrlInput label={""} size="small" style={{ flex: 1 }} value={pickupLocation} onChange={(e)=>setPickupLocation(e.target.value)} />
              <Tooltip title="Search Vendor">
                <button className="lookup-btn" aria-label="Search Vendor" onClick={() => openLookup('Search Vendor')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
      </Row>
      {/* Row 2 */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: '8px' }}>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Book No</label>
            <Input />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Book Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" defaultValue={dayjs()} style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Pick-up Location</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input style={{ flex: 1 }} value={dropLocation} onChange={(e)=>setDropLocation(e.target.value)} />
              <Tooltip title="Search Pick-up Location">
                <button className="lookup-btn" aria-label="Search Pick-up Location" onClick={() => openLookup('Search Location - Pickup')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Pick-up Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Drop Location</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input style={{ flex: 1 }} />
              <Tooltip title="Search Drop Location">
                <button className="lookup-btn" aria-label="Search Drop Location" onClick={() => openLookup('Search Location - Drop')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={24} md={2}>
          <div className="form-group">
            <label>Drop Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={2}>
          <div className="form-group">
            <label>Type of Vehicle</label>
            <Select size="small" options={VEHICLE_TYPE_OPTIONS} />
          </div>
        </Col>
      </Row>
      {/* Row 3 */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: '8px' }}>
     
        <Col xs={24} md={4}>
          <div className="form-group">
            <label>Transport Confirm No</label>
            <Input />
          </div>
        </Col>
        <Col xs={24} md={2}>
          <div className="form-group">
            <label>Transport Confirm Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={2}>
          <div className="form-group">
            <label>Max.No. of Persons</label>
            <InputNumber min={0} style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={12}>
          <div className="form-group">
            <label>Remarks</label>
            <Input.TextArea style={{ width: '100%', height: 25 }} />
          </div>
        </Col>
        <Col xs={24} md={4} className="flex gap-5 pt-6">
          <Button size="small" style={{ background: '#67c18c', color: '#111' }}>Edit</Button>
          <Button size="small" style={{ background: '#e0bfd2', color: '#111' }}>Clear</Button>
        </Col>
      </Row>

      <div className="ag-theme-quartz" style={{ height: 410, width: '100%' }}>
        <AgGridClientSide
          tabName="transport-booking"
          gridRef={gridRef}
          gridApi={gridRef}
          columnDefs={columnDefs}
          originalScheduleList={[]}
          setSelectedScheduleList={() => {}}
          gridSize={size}
          fetchRowData={onGridReady}
          rowData={rowData}
          onRowClicked={() => {}}
          moduleTemplate={moduleTemplate}
          isLoading={loading || searchLoading}
          showEmail={false}
          excelName={excelName}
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
        {/* Reference Search Modal (same UX as Hotel Booking) */}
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

          <div className="ag-theme-quartz" style={{ height: 410, width: '100%' }}>
            <AgGridClientSide
              tabName="reference-search-transport"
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
          cancelText="Close"
        >
          <div className="ag-theme-quartz" style={{ height: '65vh', width: '100%' }}>
            <AgGridClientSide
              tabName="lookup-transport"
              gridRef={transportRef}
              gridApi={transportRef}
              columnDefs={lookupColumnDefs}
              rowData={lookupRowData}
              gridSize={'h-[60vh]'}
              moduleTemplate={'lookup'}
              isLoading={false}
              onRowClicked={handleLookupRowClick}
              excelName={'Lookup-Data'}
            />
          </div>
        </Modal>
      </>
    );
  }

  return (
    <div className="vessel-husb-system">
      {toolbar}
      {mainForm}
    </div>
  );
};

export default TransportBooking;
