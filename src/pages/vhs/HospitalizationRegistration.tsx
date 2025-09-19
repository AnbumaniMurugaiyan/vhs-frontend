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
  UserOutlined,
} from '@ant-design/icons';
import type { ColDef } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { Button, Col, DatePicker, Input, Modal, Row, Tooltip } from 'antd';
import { PrlInput } from '@/components/form-fields';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import './VesselHusbandingSystem.css';

interface HospitalizationRegistrationProps {
  embedded?: boolean;
}

const HospitalizationRegistration: React.FC<HospitalizationRegistrationProps> = ({ embedded }) => {
  // Lookup modal state (reused for multiple fields)
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState('Search');
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);

  // Reference and Crew static datasets (placeholder for now)
  const REFERENCE_DATA = useMemo(
    () => [
      { C1: 'REF-0001', C2: 'MV OCEANIC', C3: 'VSL001' },
      { C1: 'REF-0002', C2: 'MV ATLANTIS', C3: 'VSL002' },
      { C1: 'REF-0003', C2: 'MV SOLARIS', C3: 'VSL003' },
    ],
    [],
  );
  const CREW_DATA = useMemo(
    () => [
      { C1: 'CRW-1001', C2: 'John Carter', C3: 'M', C4: '04/05/1990' },
      { C1: 'CRW-1002', C2: 'Amelia Rose', C3: 'F', C4: '22/08/1992' },
      { C1: 'CRW-1003', C2: 'Rahul Verma', C3: 'M', C4: '11/01/1988' },
    ],
    [],
  );

  const [selectedLookupRow, setSelectedLookupRow] = useState<any | null>(null);
  const [referenceNo, setReferenceNo] = useState('');
  const [crewName, setCrewName] = useState('');
  const [hospitalName, setHospitalName] = useState('');

  const openLookup = (mode: 'reference' | 'crew' | 'hospital') => {
    if (mode === 'reference') {
      setLookupTitle('Search Reference No');
      setLookupColumnDefs([
        { headerName: 'Reference No', field: 'C1', sortable: true, filter: true, flex: 1 },
        { headerName: 'Vessel Name', field: 'C2', sortable: true, filter: true, flex: 1.2 },
        { headerName: 'Vessel Code', field: 'C3', sortable: true, filter: true, flex: 1 },
      ]);
      setLookupRowData(REFERENCE_DATA);
    } else if (mode === 'crew') {
      setLookupTitle('Search Crew Name');
      setLookupColumnDefs([
        { headerName: 'Crew Code', field: 'C1', sortable: true, filter: true, flex: 1 },
        { headerName: 'Crew Name', field: 'C2', sortable: true, filter: true, flex: 1.2 },
        { headerName: 'Gender', field: 'C3', sortable: true, filter: true, width: 120 },
        { headerName: 'DOB', field: 'C4', sortable: true, filter: true, width: 140 },
      ]);
      setLookupRowData(CREW_DATA);
    } else {
      setLookupTitle('Search Hospital / Clinic');
      setLookupColumnDefs([
        { headerName: 'Vendor Code', field: 'C1', sortable: true, filter: true, flex: 1 },
        { headerName: 'Hospital / Clinic', field: 'C2', sortable: true, filter: true, flex: 1.5 },
      ]);
      setLookupRowData([
        { C1: 'H001', C2: 'Dubai City Hospital' },
        { C1: 'H002', C2: 'Jebel Ali Medical Center' },
        { C1: 'H003', C2: 'Fujairah Clinic' },
      ]);
    }
    setIsLookupOpen(true);
  };
  const closeLookup = () => setIsLookupOpen(false);
  const handleLookupRowClick = useCallback((params: any) => {
    setSelectedLookupRow(params?.data || null);
  }, []);
  const handleLookupOk = useCallback(() => {
    if (!selectedLookupRow) { setIsLookupOpen(false); return; }
    if (lookupTitle.includes('Reference')) {
      setReferenceNo(selectedLookupRow.C1 || selectedLookupRow.refno || '');
    } else if (lookupTitle.includes('Crew')) {
      setCrewName(selectedLookupRow.C2 || selectedLookupRow.crewName || '');
    } else if (lookupTitle.includes('Hospital')) {
      setHospitalName(selectedLookupRow.C2 || selectedLookupRow.hospitalName || '');
    }
    setIsLookupOpen(false);
    setSelectedLookupRow(null);
  }, [selectedLookupRow, lookupTitle]);

  // Grid
  const gridRef = useRef<AgGridReact<any>>(null);
  const moduleTemplate = 'hospitalization';
  const [loading] = useState(false);
  const [searchLoading] = useState(false);
  const [rowData, setRowData] = useState<any[]>([]);
  const onGridReady = useCallback(async () => {
    setRowData([
      {
        refNo: 'REF-0001',
        vesselName: 'MV OCEANIC',
        vesselCode: 'VSL001',
        voyageNo: 'VOY-11',
        bound: 'IN',
        crewName: 'John Carter',
        gender: 'M',
        dob: '04/05/1990',
        birthPlace: 'Houston',
        rankCode: 'OILER',
        sickType: 'Fever',
        doctorName: 'Dr. Ahmed',
        appointmentDate: '18/09/2025',
        vendorCode: 'H001',
      },
    ]);
  }, []);
  const excelName = 'Hospitalization-Registration';

  const columnDefs: ColDef[] = useMemo(
    () => [
      { headerName: 'Ref No', field: 'refNo', minWidth: 130 },
      { headerName: 'Vessel Name', field: 'vesselName', minWidth: 160 },
      { headerName: 'Vessel Code', field: 'vesselCode', minWidth: 130 },
      { headerName: 'Voyage No', field: 'voyageNo', minWidth: 130 },
      { headerName: 'Bound', field: 'bound', width: 120 },
      { headerName: 'Crew Name', field: 'crewName', minWidth: 160 },
      { headerName: 'Gender', field: 'gender', width: 110 },
      { headerName: 'DOB', field: 'dob', width: 140 },
      { headerName: 'Birth Place', field: 'birthPlace', minWidth: 150 },
      { headerName: 'Rank Code', field: 'rankCode', minWidth: 130 },
      { headerName: 'Sick Type', field: 'sickType', minWidth: 140 },
      { headerName: 'Doctor Name', field: 'doctorName', minWidth: 160 },
      { headerName: 'Appointment Date', field: 'appointmentDate', minWidth: 170 },
      { headerName: 'Vendor Code', field: 'vendorCode', minWidth: 140 },
    ],
    [],
  );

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

  const mainForm = (
    <div className="main-form">
      {/* Header fields */}
      <Row gutter={8} className="mainform-row" style={{ marginBottom: '6px' }}>
      <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <PrlInput label="Hospitalization No" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <label>Reference No</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input size="small" style={{ flex: 1 }} value={referenceNo} onChange={(e)=>setReferenceNo(e.target.value)} />
              <Tooltip title="Search Reference">
                <button className="lookup-btn" aria-label="Search Reference" onClick={() => openLookup('reference')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <label>Crew Name</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input size="small" style={{ flex: 1 }} value={crewName} onChange={(e)=>setCrewName(e.target.value)} />
              <Tooltip title="Search Crew">
                <button className="lookup-btn" aria-label="Search Crew" onClick={() => openLookup('crew')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
      </Row>

      {/* Grid */}
      <div className="ag-theme-quartz" style={{ height: 410, width: '100%', marginTop: 6 }}>
        <AgGridClientSide
          tabName="hospitalization"
          gridRef={gridRef}
          gridApi={gridRef}
          columnDefs={columnDefs}
          originalScheduleList={[]}
          setSelectedScheduleList={() => {}}
          gridSize={'h-[370px]'}
          fetchRowData={onGridReady}
          rowData={rowData}
          onRowClicked={() => {}}
          moduleTemplate={moduleTemplate}
          isLoading={loading || searchLoading}
          showEmail={false}
          excelName={excelName}
        />
      </div>

      {/* Details section */}
      <Row gutter={8} className="mainform-row" style={{ marginTop: 12 }}>
      <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <label>Hospital/Clinic</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <Input size="small" style={{ flex: 1 }} value={hospitalName} onChange={(e)=>setHospitalName(e.target.value)} />
              <Tooltip title="Search Hospital / Clinic">
                <button className="lookup-btn" aria-label="Search Hospital" onClick={() => openLookup('hospital')}>
                  <SearchOutlined />
                </button>
              </Tooltip>
            </div>
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>From Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>To Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <PrlInput label="Attendant Name" size="small" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>From Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={2}>
          <div className="form-group">
            <label>To Date</label>
            <DatePicker size="small" format="DD/MM/YYYY" style={{ width: '100%' }} />
          </div>
        </Col>
        <Col xs={8} sm={6} md={4} lg={4}>
          <div className="form-group">
            <label>Remarks</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Input.TextArea style={{ width: '100%', height: 24 }} />
              <Button size="small" style={{ background: '#67c18c', color: '#111' }}>Edit</Button>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );

  if (embedded) {
    return (
      <>
        {toolbar}
        {mainForm}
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
              tabName="lookup-hospitalization"
              gridRef={gridRef}
              gridApi={gridRef}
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

  // Standalone render (not used currently)
  return (
    <div className="vessel-husb-system">
      <div className="header">
        <div className="header-left">
          <span className="user-info">
            <UserOutlined style={{ fontSize: 18 }} /> SUPERUSER [ Line/EHS ] ~
          </span>
        </div>
        <div className="system-title">Vessel Husbanding System</div>
      </div>
      {toolbar}
      {mainForm}
    </div>
  );
};

export default HospitalizationRegistration;


