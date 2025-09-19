import {
  AppstoreOutlined,
  CloseOutlined,
  DashboardOutlined,
  DeleteOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  EditOutlined,
  ExportOutlined,
  FileAddOutlined,
  FileTextOutlined,
  LeftOutlined,
  LogoutOutlined,
  MenuOutlined,
  PrinterOutlined,
  PushpinOutlined,
  RightOutlined,
  SaveOutlined,
  SearchOutlined,
  UndoOutlined,
  UserOutlined,
  StarOutlined,
  StarFilled,
} from "@ant-design/icons";
import type { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { Col, DatePicker, Modal, Row, Tooltip, Select, Input, Button } from "antd";
import { PrlSelect } from '@/components/form-fields';
import React, { useCallback, useMemo, useRef, useState } from "react";
import AgGridClientSide from '@/components/ag-grid/AgGridClientSide';
import "./VesselHusbandingSystem.css";

// Static dataset for Type of Visa lookup
const TYPE_OF_VISA_DATA = [
  { C1: 'ESF', C2: 'Exit Stamp Fees', rk: 0 },
  { C1: 'L14', C2: 'Liesure 14 days', rk: 1 },
  { C1: 'L30', C2: 'Liesure 30 days', rk: 2 },
  { C1: 'SEF', C2: 'Service Visa Fee', rk: 3 },
  { C1: 'SSF', C2: 'Short Stay Visa Fee', rk: 4 },
  { C1: 'SVF', C2: 'Seamen Visa Fee', rk: 5 },
  { C1: 'SWG', C2: 'SHORT WORK GOVERNMENT', rk: 6 },
  { C1: 'TOU', C2: 'Tourist Visa', rk: 7 },
  { C1: 'TRV', C2: 'Transit Visa', rk: 8 },
  { C1: 'UAR', C2: 'U.A.E Resident', rk: 9 },
  { C1: 'V96', C2: '96 Hours Visa  Off Sign', rk: 10 },
  { C1: 'V97', C2: '96 Hours Visa On Sign', rk: 11 },
  { C1: 'VCF', C2: 'Visa Cancellation Fees', rk: 12 },
  { C1: 'WPT', C2: 'Work Permit visa', rk: 13 },
];

// Use Ant Design Tooltip for hover hints in toolbar and fields

interface VisaProcessProps { embedded?: boolean }
const VisaProcess: React.FC<VisaProcessProps> = ({ embedded }) => {
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [lookupTitle, setLookupTitle] = useState("Search");
  const [typeValue, setTypeValue] = useState("ALL");
  const [lookupColumnDefs, setLookupColumnDefs] = useState<ColDef[]>([]);
  const [lookupRowData, setLookupRowData] = useState<any[]>([]);
  const [isRefSearchOpen, setIsRefSearchOpen] = useState(false);
  const [refSearchTab, setRefSearchTab] = useState<'search' | 'advanced'>('search');
  const [refFavorite, setRefFavorite] = useState(false);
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

  // Reference search state (simple 3 rows like image)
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

  const openLookup = (title?: string) => {
    if (title) setLookupTitle(title);

    // Set up lookup data based on title
    if (title && title.includes('Type Of Visa')) {
      setLookupColumnDefs([
        { headerName: 'Visa Type Code', field: 'C1', sortable: true, filter: true, flex: 1 },
        { headerName: 'Visa Type Name', field: 'C2', sortable: true, filter: true, flex: 2 },
      ]);
      setLookupRowData(TYPE_OF_VISA_DATA);
    } else {
      setLookupColumnDefs([]);
      setLookupRowData([]);
    }

    setIsLookupOpen(true);
  };
  const closeLookup = () => setIsLookupOpen(false);

  const [columnDefs] = useState<ColDef[]>([
    { headerName: "Reference No", field: "referenceNo", sortable: true, filter: true, flex: 1 },
    { headerName: "Type", field: "type", sortable: true, filter: true, flex: 1 },
    { headerName: "Crew Name", field: "crewName", sortable: true, filter: true, flex: 1 },
    { headerName: "Type Of Visa", field: "typeOfVisa", sortable: true, filter: true, flex: 1 },
    { headerName: "Visa Number", field: "visaNumber", sortable: true, filter: true, flex: 1 },
    { headerName: "Valid From", field: "validFrom", sortable: true, filter: true, flex: 1 },
    { headerName: "Valid To", field: "validTo", sortable: true, filter: true, flex: 1 },
    { headerName: "Remarks", field: "remarks", sortable: true, filter: true, flex: 1 },
    { headerName: "Status", field: "status", sortable: true, filter: true, flex: 1 },
    { headerName: "Invoiced", field: "invoiced", sortable: true, filter: true, flex: 1 },
  ]);

  const [rowData, setRowData] = useState<any[]>([]);
  const gridRefVisa = useRef<AgGridReact<any>>(null);
  const gridRefVisaLookup = useRef<AgGridReact<any>>(null);
  // Make the grid taller so the page utilizes full viewport height
  // Previous value subtracted too much, leaving extra white space below
  const sizeVisa: any = 'h-[calc(100vh-260px)]';
  const [moduleTemplateVisa] = useState('visa-process');
  const [loadingVisa] = useState(false);
  const [searchLoadingVisa] = useState(false);

  const onGridReadyVisa = useCallback(async () => {
    setRowData(rowData || []);
  }, [rowData]);

  const onRowClickedVisa = useCallback((params: any) => {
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
        Hotel Booking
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
            <Row gutter={8} style={{ marginBottom: "8px" }}>
              <Col xs={24} sm={12} md={8} lg={4}>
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
              <Col xs={24} sm={12} md={8} lg={4}>
                <div className="form-group">
                  <label>Vessel Name</label>
                  <input type="text" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <div className="form-group">
                  <label>Vessel Call ID</label>
                  <input type="text" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={6} lg={2}>
                <div className="form-group">
                  <label>Type</label>
                  <PrlSelect
                    value={typeValue}
                    onChange={(value) => setTypeValue(value)}
                    options={[
                      { value: "ALL", label: "ALL" },
                      { value: "CREW", label: "Crew" },
                      { value: "VISITOR", label: "Visitor" },
                      { value: "MEDICAL", label: "Medical" },
                      { value: "OTHER", label: "Other" },
                    ]}
                    size="small"
                  />
                </div>
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <div className="form-group">
                  <label>Crew Name</label>
                  <input type="text" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={8} lg={4}>
                <div className="form-group">
                  <label>Type of Visa</label>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <input type="text" style={{ flex: 1 }} />
                    <Tooltip title="Search Type Of Visa">
                      <button className="lookup-btn" aria-label="Search Type Of Visa" onClick={() => openLookup("Search Type Of Visa")}>
                        <SearchOutlined />
                      </button>
                    </Tooltip>
                  </div>
                </div>
              </Col>
              <Col xs={24} sm={12} md={6} lg={2}>
                <div className="form-group">
                  <label>Visa Number</label>
                  <input type="text" />
                </div>
              </Col>
            </Row>

            <Row gutter={8} style={{ marginBottom: "8px" }}>
            
              <Col xs={24} sm={12} md={6} lg={2}>
                <div className="form-group">
                  <label>Valid From</label>
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={6} lg={2}>
                <div className="form-group">
                  <label>Valid To</label>
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" />
                </div>
              </Col>
            <Col xs={24} sm={24} md={12} lg={14}>
                <div className="form-group">
                  <label>Remarks</label>
                  <textarea className="border-[1px] border-gray-300" style={{ width: "100%", height: 24 }} />
                 
                </div>
              </Col>
              <Col xs={24} sm={24} md={6} lg={4}>
              <div style={{ display: 'flex', gap: 8, marginTop: 15}}>
                    <button className="action-btn add-btn">
                      <EditOutlined /> Edit
                    </button>
                    <button className="action-btn clear-btn">
                      <UndoOutlined /> Clear
                    </button>
                  </div>
              </Col>

            </Row>

            {/* Data Grid */}
            <div className="ag-theme-quartz" style={{ height: 310, width: "100%" }}>
              <AgGridClientSide
                tabName="visa-process"
                gridRef={gridRefVisa}
                gridApi={gridRefVisa}
                columnDefs={columnDefs}
                originalScheduleList={[]}
                setSelectedScheduleList={() => {}}
                gridSize={sizeVisa}
                fetchRowData={onGridReadyVisa}
                rowData={rowData}
                onRowClicked={onRowClickedVisa}
                moduleTemplate={moduleTemplateVisa}
                isLoading={loadingVisa || searchLoadingVisa}
                showEmail
                excelName={'Visa-Process'}
              />
            </div>
            {/* Status Legend */}
            <div className="visa-legend">
              <div className="legend-item"><span className="legend-color applied"></span><span>Applied</span></div>
              <div className="legend-item"><span className="legend-color issued"></span><span>Issued</span></div>
              <div className="legend-item"><span className="legend-color cancelled"></span><span>Cancelled</span></div>
            </div>
          </div>
  );

  if (embedded) {
    return (
      <>
        {toolbar}
        {mainForm}
        {/* Reference Search Modal (embedded) intentionally removed to avoid duplicate popups */}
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
              {refFavorite ? <StarFilled style={{ color: '#facc15' }} /> : <StarOutlined />}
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
        {/* Lookup Modal */}
        <Modal
          title={lookupTitle}
          open={isLookupOpen}
          onCancel={closeLookup}
          onOk={closeLookup}
          width={900}
          bodyStyle={{ maxHeight: '75vh' }}
          okText="Select"
          okButtonProps={{ style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' } }}
          cancelText="Cancel"
        >
          <div className="ag-theme-quartz" style={{ height: 410, width: "100%" }}>
            <AgGridClientSide
              tabName="lookup"
              gridRef={gridRefVisaLookup}
              gridApi={gridRefVisaLookup}
              columnDefs={lookupColumnDefs}
              rowData={lookupRowData}
              gridSize={'h-[40vh]'}
              moduleTemplate={'lookup'}
              isLoading={false}
              excelName={'Type-Of-Visa'}
            />
          </div>
        </Modal>
      </>
    );
  }

  return (
    <>
      <div className="vessel-husb-system">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <span className="user-info">
              <UserOutlined style={{ fontSize: 18 }} /> SUPERUSER [ Line/EHS ] ~
            </span>
          </div>
          <div className="system-title">Vessel Husbanding System</div>
          <div className="header-right">
            {/* Navigation Menu */}
            <div className="nav-menu">
              <a href="#" className="nav-item">Settings</a>
              <a href="/visa-process" target="_blank" rel="noopener noreferrer" className="nav-item">Services</a>
              <a href="#" className="nav-item">Accounting</a>
            </div>
            <input
              type="text"
              className="search-box"
              placeholder="Module Search"
            />
            <Tooltip title="Menu">
              <span className="icon-tile icon-blue">
                <MenuOutlined style={{ fontSize: 16 }} />
              </span>
            </Tooltip>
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
              <button
                aria-label="Logout"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <span className="icon-tile icon-orange">
                  <LogoutOutlined style={{ fontSize: 16 }} />
                </span>
              </button>
            </Tooltip>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Tooltip title="Home/Dashboard">
            <span>🏠</span>
          </Tooltip>
          <a href="#" className="breadcrumb-item breadcrumb-item-with-actions breadcrumb-primary">
            <span>Visa Process</span>
            <span className="breadcrumb-actions">
              <Tooltip title="Open in New Window">
                <span>
                  <ExportOutlined style={{ color: "#fff", fontSize: 16 }} />
                </span>
              </Tooltip>
              <Tooltip title="Pin/Favorite">
                <span>
                  <PushpinOutlined style={{ color: "#fff", fontSize: 16 }} />
                </span>
              </Tooltip>
              <Tooltip title="Close/Cancel">
                <span>
                  <CloseOutlined style={{ color: "#fff", fontSize: 16 }} />
                </span>
              </Tooltip>
            </span>
          </a>
        </div>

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

      {/* Lookup Modal */}
      <Modal
        title={lookupTitle}
        open={isLookupOpen}
        onCancel={closeLookup}
        onOk={closeLookup}
        width={900}
        okText="Select"
        okButtonProps={{ style: { backgroundColor: '#0B3B85', borderColor: '#0B3B85' } }}
        cancelText="Cancel"
      >
        <div className="ag-theme-quartz" style={{ height: 360, width: "100%" }}>
          <AgGridClientSide
            tabName="lookup"
            gridRef={gridRefVisaLookup}
            gridApi={gridRefVisaLookup}
            columnDefs={lookupColumnDefs}
            rowData={lookupRowData}
            gridSize={'h-[360px]'}
            moduleTemplate={'lookup'}
            isLoading={false}
            excelName={'Type-Of-Visa'}
          />
        </div>
      </Modal>
    </>
  );
};

export default VisaProcess;


