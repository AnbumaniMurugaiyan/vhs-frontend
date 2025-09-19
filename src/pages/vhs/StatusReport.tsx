import { Row, Col, DatePicker, Button, Tabs, Tooltip } from "antd";
import dayjs from "dayjs";
import { useMemo, useCallback, useRef, useState } from "react";
import {
  SearchOutlined,
  FileAddOutlined,
  FileTextOutlined,
  EditOutlined,
  DeleteOutlined,
  UndoOutlined,
  SaveOutlined,
  PrinterOutlined,
  LeftOutlined,
  RightOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  ExportOutlined,
} from "@ant-design/icons";
import { AgGridReact } from "ag-grid-react";
import AgGridClientSide from "@/components/ag-grid/AgGridClientSide";
import type { ColDef } from "ag-grid-community";
import "./VesselHusbandingSystem.css";

const StatusReport: React.FC = () => {
  // Dates are controlled by DatePicker components directly; no local state yet

  const columnDefs = useMemo<ColDef[]>(
    () => {
      const base = {
        sortable: true,
        filter: true,
        flex: 1,
        minWidth: 200,
        maxWidth: 300,
        resizable: true,
        pivot: true,
      } as Partial<ColDef>;

      return [
        // Visa Process & Hotel Booking
        { ...base, headerName: "Reference No", field: "referenceNo" },
        { ...base, headerName: "Type of Visa", field: "typeOfVisa" },
        { ...base, headerName: "Crew Name", field: "crewName" },
        { ...base, headerName: "Visa Number", field: "visaNumber" },
        { ...base, headerName: "Status", field: "visaStatus" },
        { ...base, headerName: "Hotel Name", field: "hotelName" },
        { ...base, headerName: "Hotel Book Number", field: "hotelBookNumber" },
        { ...base, headerName: "Book Date", field: "hotelBookDate" },
        { ...base, headerName: "Check-in Date", field: "checkInDate" },
        { ...base, headerName: "Check-out Date", field: "checkOutDate" },
        { ...base, headerName: "Status", field: "hotelStatus" },
        { ...base, headerName: "Vendor", field: "vendor" },
        { ...base, headerName: "Book Number", field: "bookNumber" },

        // Transport Booking & Doctor Appointment
        { ...base, headerName: "Book Date", field: "transportBookDate" },
        { ...base, headerName: "Pick-up Location", field: "pickupLocation" },
        { ...base, headerName: "Drop Location", field: "dropLocation" },
        { ...base, headerName: "Pick-up Date and Time", field: "pickupDateTime" },
        { ...base, headerName: "Drop Date and Time", field: "dropDateTime" },
        { ...base, headerName: "Status", field: "transportStatus" },
        { ...base, headerName: "Invoiced", field: "invoiced" },
        { ...base, headerName: "Vendor Code", field: "vendorCode" },
        { ...base, headerName: "Hospital / Clinic", field: "hospitalOrClinic" },
        { ...base, headerName: "Hospitalization Ref Number", field: "hospitalizationRefNumber" },
        { ...base, headerName: "Appointment Date", field: "appointmentDate" },
      ];
    },
    []
  );

  const invoiceColumnDefs = useMemo<ColDef[]>(
    () => {
      const base = {
        sortable: true,
        filter: true,
        flex: 1,
        minWidth: 200,
        maxWidth: 300,
        resizable: true,
        pivot: true,
      } as Partial<ColDef>;
      return [
        { ...base, headerName: "Service Registration Number", field: "serviceRegistrationNumber" },
        { ...base, headerName: "Requested Date", field: "requestedDate" },
        { ...base, headerName: "Management Company Code", field: "managementCompanyCode" },
        { ...base, headerName: "Management Company Name", field: "managementCompanyName" },
        { ...base, headerName: "Vessel Code", field: "vesselCode" },
        { ...base, headerName: "Voyage Number", field: "voyageNumber" },
        { ...base, headerName: "Bound", field: "bound" },
        { ...base, headerName: "Port Code", field: "portCode" },
        { ...base, headerName: "Terminal Code", field: "terminalCode" },
        { ...base, headerName: "ETA", field: "eta" },
        { ...base, headerName: "Primary Contact", field: "primaryContact" },
        { ...base, headerName: "Service Invoice Number", field: "serviceInvoiceNumber" },
        { ...base, headerName: "Service Invoice Date", field: "serviceInvoiceDate" },
        { ...base, headerName: "Invoice Amount in USD", field: "serviceInvoiceAmountUsd" },
        { ...base, headerName: "Balance Amount in USD", field: "serviceBalanceAmountUsd" },
        { ...base, headerName: "Payable Invoice Number", field: "payableInvoiceNumber" },
        { ...base, headerName: "Payable Invoice Date", field: "payableInvoiceDate" },
        { ...base, headerName: "Vendor Code", field: "vendorCode" },
        { ...base, headerName: "Vendor Name", field: "vendorName" },
        { ...base, headerName: "Invoice Amount in USD", field: "payableInvoiceAmountUsd" },
        { ...base, headerName: "Balance Amount in USD", field: "payableBalanceAmountUsd" },
        { ...base, headerName: "Service Receipt Number", field: "serviceReceiptNumber" },
        { ...base, headerName: "Service Receipt Date", field: "serviceReceiptDate" },
        { ...base, headerName: "Service Receipt Amount", field: "serviceReceiptAmount" },
        { ...base, headerName: "Deposit Bank", field: "depositBank" },
        { ...base, headerName: "Deposit Reference Number", field: "depositReferenceNumber" },
        { ...base, headerName: "Realization Number", field: "realizationNumber" },
        { ...base, headerName: "Payable Payment Number", field: "payablePaymentNumber" },
        { ...base, headerName: "Payable Payment Date", field: "payablePaymentDate" },
        { ...base, headerName: "Payable Payment Amount", field: "payablePaymentAmount" },
      ];
    },
    []
  );

  // Invoice grid state and helpers (pattern from VHS.tsx)
  const gridRefInvoice = useRef<AgGridReact<any>>(null);
  const [rowDataInvoice, setRowDataInvoice] = useState<any[]>([]);
  const [loadingInvoice] = useState(false);
  const [searchLoadingInvoice] = useState(false);
  const sizeInvoice: any = "h-[calc(100vh-350px)]";
  const [moduleTemplateInvoice] = useState("invoice-details");
  const [computedExcelNameInvoice] = useState("invoice-details");
  const onGridReadyInvoice = useCallback(async () => {
    setRowDataInvoice(rowDataInvoice || []);
  }, [rowDataInvoice]);
  const onRowClickedInvoice = useCallback((params: any) => {
    // Placeholder for future row click behavior
    console.log(params);
  }, []);

  // Request grid state and helpers (use same real AgGrid wrapper)
  const gridRefRequest = useRef<AgGridReact<any>>(null);
  const [rowDataRequest, setRowDataRequest] = useState<any[]>([]);
  const [loadingRequest] = useState(false);
  const [searchLoadingRequest] = useState(false);
  const sizeRequest: any = "h-[calc(100vh-350px)]";
  const [moduleTemplateRequest] = useState("request-details");
  const [computedExcelNameRequest] = useState("request-details");
  const onGridReadyRequest = useCallback(async () => {
    setRowDataRequest(rowDataRequest || []);
  }, [rowDataRequest]);
  const onRowClickedRequest = useCallback((params: any) => {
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
        <span>Hotel Booking</span>
      </a>
      <a href="#" className="link-btn" aria-label="Transport">
        <ExportOutlined style={{ color: "#fff", fontSize: 14 }} />
        <span>Service Registration</span>
      </a>
    </div>
  </div>
  );

  return (
    <>
      <div className="vessel-husb-system">
        <div className="main-content">
          {toolbar}
          <Row gutter={16} style={{ marginBottom: 8, marginTop: 8 }}>
          <Col xs={8} sm={6} md={4} lg={2}>
              <div className="form-group">
                <label>From Date</label>
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" defaultValue={dayjs()} />
              </div>
            </Col>
            <Col xs={8} sm={6} md={4} lg={2}>
              <div className="form-group">
                <label>To Date</label>
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" size="small" placeholder="" defaultValue={dayjs()} />
              </div>
            </Col>
            <Col xs={24} md={8} lg={4} style={{ display: "flex", alignItems: "end" }}>
              <Button type="primary" size="small" style={{ background: "#ff9800", borderColor: "#ff9800" }}>Show</Button>
            </Col>
          </Row>

          <Tabs
            size="small"
            defaultActiveKey="request"
            items={[
              {
                key: "invoice",
                label: "Invoice Details",
                children: (
                  <div className="ag-theme-quartz" style={{ height: 380, width: "100%" }}>
                    <AgGridClientSide
                      tabName="invoice-details"
                      gridRef={gridRefInvoice}
                      gridApi={gridRefInvoice}
                      columnDefs={invoiceColumnDefs}
                      originalScheduleList={[]}
                      setSelectedScheduleList={() => {}}
                      gridSize={sizeInvoice}
                      fetchRowData={onGridReadyInvoice}
                      rowData={rowDataInvoice}
                      onRowClicked={onRowClickedInvoice}
                      moduleTemplate={moduleTemplateInvoice}
                      isLoading={loadingInvoice || searchLoadingInvoice}
                      showEmail
                      excelName={computedExcelNameInvoice}
                    />
                  </div>
                ),
              },
              {
                key: "request",
                label: "Request Details",
                children: (
                    <div className="ag-theme-quartz" style={{ height: 380, width: "100%" }}>
                      <AgGridClientSide
                        tabName="request-details"
                        gridRef={gridRefRequest}
                        gridApi={gridRefRequest}
                        columnDefs={columnDefs}
                        originalScheduleList={[]}
                        setSelectedScheduleList={() => {}}
                        gridSize={sizeRequest}
                        fetchRowData={onGridReadyRequest}
                        rowData={rowDataRequest}
                        onRowClicked={onRowClickedRequest}
                        moduleTemplate={moduleTemplateRequest}
                        isLoading={loadingRequest || searchLoadingRequest}
                        showEmail
                        excelName={computedExcelNameRequest}
                      />
                    </div>
                ),
              },
            ]}
          />
        </div>

        <div className="footer-bar">
          <div>Version : 1.0.0.1</div>
        </div>
      </div>
    </>
  );
};

export default StatusReport;


