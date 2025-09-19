import React, { useRef } from 'react';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Tooltip as AntdTooltip, Button } from 'antd';
import { Download, Printer } from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

type ChartDatum = { label: string; value: number; color: string };

interface BarChartCardProps {
  title: string;
  yAxisTitle?: string;
  data: ChartDatum[];
}

const BarChartCard: React.FC<BarChartCardProps> = ({ title, yAxisTitle, data }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const downloadPng = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: '#ffffff' });
    const link = document.createElement('a');
    link.download = `${title.replace(/\s+/g, '_').toLowerCase()}.png`;
    link.href = dataUrl;
    link.click();
  };

  const printChart = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: '#ffffff' });
    const w = window.open('', '_blank', 'noopener,noreferrer');
    if (!w) return;
    w.document.write(`<html><head><title>${title}</title></head><body style="margin:0"><img src="${dataUrl}" style="width:100%"/></body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => {
      w.print();
      w.close();
    }, 400);
  };

  const downloadPdf = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: '#ffffff' });
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    // Add margins and fit image
    const margin = 24;
    const maxW = pageWidth - margin * 2;
    const maxH = pageHeight - margin * 2;
    // Create an image to compute aspect ratio
    const img = new Image();
    img.src = dataUrl;
    await new Promise((res) => (img.onload = res));
    const ratio = Math.min(maxW / img.width, maxH / img.height);
    const drawW = img.width * ratio;
    const drawH = img.height * ratio;
    const x = (pageWidth - drawW) / 2;
    const y = (pageHeight - drawH) / 2;
    pdf.addImage(dataUrl, 'PNG', x, y, drawW, drawH, undefined, 'FAST');
    pdf.save(`${title.replace(/\s+/g, '_').toLowerCase()}.pdf`);
  };

  return (
    <div className="chart-card" ref={cardRef}>
      <div className="chart-card-header">
        <span>{title}</span>
        {/* <span className="chart-actions">
          <AntdTooltip title="Download PNG">
            <Button size="small" type="text" icon={<Download size={16} />} onClick={downloadPng} aria-label={`Download ${title}`} />
          </AntdTooltip>
          <AntdTooltip title="Download PDF">
            <Button size="small" type="text" onClick={downloadPdf} aria-label={`Download ${title} as PDF`}/>
              
          </AntdTooltip>
          <AntdTooltip title="Print">
            <Button size="small" type="text" icon={<Printer size={16} />} onClick={printChart} aria-label={`Print ${title}`} />
          </AntdTooltip>
        </span> */}
      </div>
      <div className="chart-card-body" style={{ minHeight: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ReBarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={0} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => v.toLocaleString()}
              width={64}
              label={
                yAxisTitle
                  ? {
                      value: yAxisTitle,
                      angle: -90,
                      position: 'insideLeft',
                      offset: 24, // add gap between title and axis
                      style: { fontSize: 10, fill: '#6b7280' },
                    }
                  : undefined
              }
            />
            <Tooltip formatter={(v: any) => v.toLocaleString()} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={`cell-${entry.label}`} fill={entry.color} />
              ))}
            </Bar>
          </ReBarChart>
        </ResponsiveContainer>
        <div className="chart-legend">
          {data.map((d) => (
            <div key={d.label} className="legend-item">
              <span className="legend-swatch" style={{ background: d.color }} />
              <span>{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const hotelData: ChartDatum[] = [
    { label: 'Requested', value: 180, color: '#f59e0b' },
    { label: 'Open', value: 2200, color: '#10b981' },
    { label: 'Confirmed', value: 900, color: '#6366f1' },
    { label: 'Cancelled', value: 120, color: '#ef4444' },
  ];

  const transportData: ChartDatum[] = [
    { label: 'Open', value: 1300, color: '#7c3aed' },
    { label: 'Confirmed', value: 2600, color: '#64748b' },
    { label: 'Cancelled', value: 140, color: '#facc15' },
  ];

  const visaData: ChartDatum[] = [
    { label: 'Open', value: 900, color: '#ef4444' },
    { label: 'Issued', value: 1850, color: '#7c3aed' },
    { label: 'Cancelled', value: 30, color: '#14b8a6' },
  ];

  return (
    <div className="vhs-dashboard">
      <div className="dashboard-grid">
        <div className="grid-row">
          <div className="grid-cell">
            <BarChartCard title="Hotel Booking" yAxisTitle="Hotel Booking" data={hotelData} />
          </div>
          <div className="grid-cell">
            <BarChartCard title="Transport Booking" yAxisTitle="Transport Booking" data={transportData} />
          </div>
        </div>
        <div className="grid-row">
          <div className="grid-cell">
            <BarChartCard title="Visa Process" yAxisTitle="Visa Process" data={visaData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;


