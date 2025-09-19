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
import { Button, Col, DatePicker, Input, Modal, Row, Tooltip, Select } from 'antd';
import { PrlInput } from '@/components/form-fields';
import dayjs from 'dayjs';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import './VesselHusbandingSystem.css';

interface DoctorAppointmentProps { embedded?: boolean }

const DoctorAppointment: React.FC<DoctorAppointmentProps> = ({ embedded }) => {
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState('Search');
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);
  const [currentLookup, setCurrentLookup] = useState<'vendor' | null>(null);
  const [selectedLookupRow, setSelectedLookupRow] = useState<any | null>(null);

  // Reference search (reuse from Transport/Hotel)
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
      { ...base, headerName: 'Crew Name', field: 'crewName' },
      { ...base, headerName: 'Rank', field: 'rank' },
      { ...base, headerName: 'Hospital Name', field: 'hospitalName' },
      { ...base, headerName: 'Doctor Name', field: 'doctorName' },
      { ...base, headerName: 'Appointment Date', field: 'appointmentDate' },
    ];
  }, []);
  const [refSearchRowData] = useState<any[]>([]);

  // Static dataset for Vendor Code lookup
  const DOCTOR_VENDOR_DATA = [
    { C1: '2017VSL00000025', C2: 'DULSCO Medical Services', rk: 0 },
    { C1: '2017VSL00000038', C2: 'Modern International Healthcare Services', rk: 1 },
  ];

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
  const appointmentRef = useRef<AgGridReact<any>>(null)
  const [rowData, setRowData] = useState<any[]>([]);
  const [loading] = useState(false);
  const [searchLoading] = useState(false);
  const size: any = 'h-[calc(100vh-350px)]';
  const [moduleTemplate] = useState('doctor-appointment');
  const [excelName] = useState('doctor-appointment');

  const columnDefs = useMemo<ColDef[]>(() => {
    const base: Partial<ColDef> = { sortable: true, filter: true, flex: 1, minWidth: 160, resizable: true };
    return [
      { ...base, headerName: 'Reference No', field: 'referenceNo' },
      { ...base, headerName: 'Vessel Code', field: 'vesselCode' },
      { ...base, headerName: 'Vessel Name', field: 'vesselName' },
      { ...base, headerName: 'Voyage No', field: 'voyageNo' },
      { ...base, headerName: 'Bound', field: 'bound' },
      { ...base, headerName: 'Crew Name', field: 'crewName' },
      { ...base, headerName: 'Gender', field: 'gender' },
      { ...base, headerName: 'D.O.B', field: 'dob' },
      { ...base, headerName: 'Place Of Birth', field: 'placeOfBirth' },
      { ...base, headerName: 'Type Of Sickness', field: 'typeOfSickness' },
      { ...base, headerName: 'Rank', field: 'rank' },
      { ...base, headerName: 'Hospital Name', field: 'hospitalName' },
      { ...base, headerName: 'Doctor Name', field: 'doctorName' },
      { ...base, headerName: 'Appointment Date', field: 'appointmentDate' },
      { ...base, headerName: 'Vendor Code', field: 'vendorCode' },
      { ...base, headerName: 'Remarks', field: 'remarks', minWidth: 220, flex: 2 },
      { ...base, headerName: 'Status', field: 'status' },
      { ...base, headerName: 'Invoiced', field: 'invoiced' },
    ];
  }, []);

  const onGridReady = useCallback(async () => { setRowData(rowData || []); }, [rowData]);

  // Vendor code/name state
  const [vendorCode, setVendorCode] = useState('');
  const [vendorName, setVendorName] = useState('');

  const openVendorLookup = () => {
    setLookupTitle('Search Vendor');
    setLookupColumnDefs([
      { headerName: 'Vendor Code', field: 'vendorCode', sortable: true, filter: true, flex: 1, minWidth: 160, resizable: true },
      { headerName: 'Vendor Name', field: 'vendorName', sortable: true, filter: true, flex: 2, minWidth: 240, resizable: true },
    ]);
    setLookupRowData(
      DOCTOR_VENDOR_DATA.map((r) => ({ vendorCode: r.C1, vendorName: r.C2, rk: r.rk }))
    );
    setCurrentLookup('vendor');
    setIsLookupOpen(true);
  };

  const handleLookupRowClick = useCallback(
    (params: any) => {
      setSelectedLookupRow(params?.data || null);
    },
    [],
  );

  const handleLookupOk = useCallback(() => {
    if (currentLookup === 'vendor' && selectedLookupRow) {
      setVendorCode(selectedLookupRow.vendorCode || selectedLookupRow.C1 || '');
      setVendorName(selectedLookupRow.vendorName || selectedLookupRow.C2 || '');
    }
    setIsLookupOpen(false);
    setCurrentLookup(null);
    setSelectedLookupRow(null);
  }, [currentLookup, selectedLookupRow]);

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
            <PrlInput label="Hospital/Clinic" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={2}>
          <div className="form-group">
            <label>Appointment Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" defaultValue={dayjs()} style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div className="form-group">
            <label>Vendor Code</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input value={vendorCode} onChange={(e)=>setVendorCode(e.target.value)} style={{ width: 140 }} placeholder="Code" />
              <Tooltip title="Search Vendor">
                <button className="lookup-btn" aria-label="Search Vendor" onClick={openVendorLookup}>
                  <SearchOutlined />
                </button>
              </Tooltip>
              <Input value={vendorName} onChange={(e)=>setVendorName(e.target.value)} style={{ flex: 1 }} placeholder="Vendor Name" />
            </div>
          </div>
        </Col>
        <Col xs={24} md={4}>
          <div className="form-group">
            <PrlInput label="Doctor Name" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={24} md={12}>
          <div className="form-group">
            <label>Remarks</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Input.TextArea style={{ width: '100%', height: 24 }} />
              <Button size="small" style={{ background: '#67c18c', color: '#111' }}>Edit</Button>
            </div>
          </div>
        </Col>
      </Row>

      <div className="ag-theme-quartz" style={{ height: 410, width: '100%' }}>
        <AgGridClientSide
          tabName="doctor-appointment"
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
          <div className="ag-theme-quartz" style={{ height: 410, width: '100%' }}>
            <AgGridClientSide
              tabName="reference-search-doctor"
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
        {/* Lookup placeholder */}
        <Modal
          title={lookupTitle}
          open={isLookupOpen}
          onCancel={() => setIsLookupOpen(false)}
          onOk={handleLookupOk}
          width={900}
          okText="Select"
          okButtonProps={{ style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' } }}
          cancelText="Close"
        >
          <div className="ag-theme-quartz" style={{ height: '65vh', width: '100%' }}>
            <AgGridClientSide
              tabName="lookup-doctor"
              gridRef={appointmentRef}
              gridApi={appointmentRef}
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

export default DoctorAppointment;


