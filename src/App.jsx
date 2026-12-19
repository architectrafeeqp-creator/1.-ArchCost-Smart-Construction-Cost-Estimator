import { useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import {
  Activity, ArrowDownToLine, Building2, Calculator, Check, ChevronDown,
  CircleHelp, FileText, IndianRupee, Layers3, Plus, RotateCcw, Ruler,
  Settings2, Sparkles, Wallet
} from "lucide-react";

const initialRates = {
  concrete: 8500, steel: 78, masonry: 105, plaster: 32,
  flooring: 1250, paint: 28, electrical: 950, plumbing: 780
};
const money = (n) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(n) || 0);
const number = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(n);

function makeBOQ(area, floors, rates) {
  const built = area * floors;
  const items = [
    ["RCC concrete", "m³", built * 0.075, rates.concrete],
  ];
  return [
    { name: "RCC concrete (indicative)", unit: "m³", qty: built * 0.override, rate: rates.concrete },
    { name: "Reinforcement steel (indicative)", unit: "kg", qty: built * 4.2, rate: rates.steel },
    { name: "Brick / block masonry", unit: "m²", qty: built * 1.35, rate: rates.masonry },
    { name: "Internal & external plaster", unit: "m²", qty: built * 3.1, rate: rates.plaster },
    { name: "Floor finish", unit: "m²", qty: built * 0.88, rate: rates.flooring },
    { name: "Painting", unit: "m²", qty: built * 2.8, rate: rates.paint },
    { name: "Electrical works allowance", unit: "m²", qty: built, rate: rates.electrical },
    { name: "Plumbing works allowance", unit: "m²", qty: built, rate: rates.plumbing }
  ].map((x, i) => ({ ...x, id: i + 1, amount: x.qty * x.rate }));
}

export default function App() {
  const [project, setProject] = useState("New Residence");
  const [location, setLocation] = useState("Kerala, India");
  const [area, setArea] = useState(2000);
  const [floors, setFloors] = useState(2);
  const [contingency, setContingency] = useState(5);
  const [rates, setRates] = useState(initialRates);
  const [showRates, setShowRates] = useState(false);
  const [activeTab, setActiveTab] = useState("estimate");

  const boq = useMemo(() => makeBOQ(Number(area) || 0, Number(floors) || 1, rates), [area, floors, rates]);
  const subtotal = boq.reduce((sum, item) => sum + item.amount, 0);
  const contingencyAmount = subtotal * (Number(contingency) || 0) / 100;
  const total = subtotal + contingencyAmount;
  const builtUp = (Number(area) || 0) * (Number(floors) || 1);
  const perSqft = builtUp ? total / builtUp : 0;

  const updateRate = (key, value) => setRates((old) => ({ ...old, [key]: Number(value) || 0 }));
  const reset = () => {
    setProject("New Residence"); setLocation("Kerala, India"); setArea(2000);
    setFloors(2); setContingency(5); setRates(initialRates);
  };

  function downloadPDF() {
    const doc = new jsPDF();
    doc.setFillColor(17, 24, 39);
    doc.rect(0, 0, 210, 38, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22); doc.text("ArchCost", 15, 18);
    doc.setFontSize(9); doc.text("SMART CONSTRUCTION COST ESTIMATE", 15, 27);
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(15); doc.text(project || "Construction Estimate", 15, 51);
    doc.setFontSize(10);
    doc.text(`Location: ${location}`, 15, 60);
    doc.text(`Built-up area: ${number(builtUp)} sq.ft.   |   Floors: ${floors}`, 15, 67);
    doc.text(`Prepared: ${new Date().toLocaleDateString("en-IN")}`, 15, 74);
    let y = 89;
    doc.setFillColor(238, 242, 247); doc.rect(15, y - 6, 180, 9, "F");
    doc.setFont(undefined, "bold"); doc.text("DESCRIPTION", 18, y);
    doc.text("QTY", 111, y); doc.text("RATE (INR)", 139, y); doc.text("AMOUNT", 174, y);
    doc.setFont(undefined, "normal"); y += 11;
    boq.forEach((item) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.text(item.name, 18, y);
      doc.text(`${number(item.qty)} ${item.unit}`, 111, y);
      doc.text(number(item.rate), 139, y);
      doc.text(number(item.amount), 174, y);
      y += 9;
    });
    y += 5;
    doc.line(15, y, 195, y); y += 9;
    doc.setFont(undefined, "bold");
    doc.text(`Subtotal: ${money(subtotal)}`, 125, y); y += 8;
    doc.text(`Contingency (${contingency}%): ${money(contingencyAmount)}`, 125, y); y += 9;
    doc.setFontSize(13); doc.text(`ESTIMATED TOTAL: ${money(total)}`, 125, y);
    doc.setFontSize(8); doc.setFont(undefined, "normal");
    doc.text("Note: Preliminary budget estimate only. Verify quantities, specifications and local rates before tender or execution.", 15, 285);
    doc.save("ArchCost-Estimate.pdf");
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Building2 size={21}/></div><span>arch<span className="brand-light">cost</span><sup>®</sup></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <button className={`nav-item ${activeTab === "estimate" ? "selected" : ""}`} onClick={() => setActiveTab("estimate")}><Calculator size={18}/> Cost estimator</button>
        <button className={`nav-item ${activeTab === "boq" ? "selected" : ""}`} onClick={() => setActiveTab("boq")}><Layers3 size={18}/> BOQ breakdown</button>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><b>Need a hand?</b><p>Estimation is a starting point. Always verify site quantities.</p><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub project ↗</a></div>
          <div className="profile"><div className="avatar">AC</div><div><b>ArchCost Studio</b><small>Personal workspace</small></div><ChevronDown size={16}/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar"><div className="breadcrumb">Projects <span>/</span> <b>{project || "Untitled project"}</b></div><div className="top-actions"><span className="saved"><Check size={14}/> All changes saved</span><button className="btn btn-outline" onClick={reset}><RotateCcw size={15}/> Reset</button><button className="btn btn-primary" onClick={downloadPDF}><ArrowDownToLine size={16}/> Export PDF</button></div></header>
        <div className="content">
          <div className="page-heading"><div><div className="eyebrow"><Sparkles size={14}/> PROJECT ESTIMATION</div><h1>Build your estimate.</h1><p>Turn your project inputs into a clear cost plan and preliminary BOQ.</p></div><div className="estimate-tag"><span className="live-dot"/> LIVE ESTIMATE</div></div>

          <section className="summary-grid">
            <div className="metric-card total-card"><div className="metric-top"><span>Estimated project cost</span><div className="metric-icon"><Wallet size={18}/></div></div><div className="metric-value">{money(total)}</div><div className="metric-foot"><span className="positive"><Activity size={13}/> Indicative budget</span><span>INR</span></div></div>
            <div className="metric-card"><div className="metric-top"><span>Built-up area</span><div className="metric-icon pale"><Ruler size={18}/></div></div><div className="metric-value">{number(builtUp)} <small>sq.ft.</small></div><div className="metric-foot">Across {floors} floor{floors === 1 ? "" : "s"}</div></div>
            <div className="metric-card"><div className="metric-top"><span>Cost per sq.ft.</span><div className="metric-icon pale"><IndianRupee size={18}/></div></div><div className="metric-value">{money(perSqft)}</div><div className="metric-foot">Including contingency</div></div>
          </section>

          <div className="section-tabs"><button className={activeTab === "estimate" ? "tab active" : "tab"} onClick={() => setActiveTab("estimate")}>Project inputs</button><button className={activeTab === "boq" ? "tab active" : "tab"} onClick={() => setActiveTab("boq")}>BOQ & cost summary</button></div>

          {activeTab === "estimate" ? <div className="work-grid">
            <section className="panel input-panel"><div className="panel-heading"><div><div className="panel-icon"><Building2 size={17}/></div><h2>Project details</h2><p>Set up the basic information for your estimate.</p></div><span className="step">01 / 02</span></div>
              <label>Project name</label><input value={project} onChange={e => setProject(e.target.value)} placeholder="e.g. Family residence"/>
              <label>Project location</label><input value={location} onChange={e => setLocation(e.target.value)} placeholder="City, State"/>
              <div className="field-row"><div><label>Floor plate area <em>sq.ft. per floor</em></label><input type="number" min="0" value={area} onChange={e => setArea(e.target.value)}/></div><div><label>Number of floors</label><select value={floors} onChange={e => setFloors(Number(e.target.value))}>{[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} {n === 1 ? "floor" : "floors"}</option>)}</select></div></div>
              <div className="field-row"><div><label>Contingency <em>%</em></label><div className="input-suffix"><input type="number" min="0" max="50" value={contingency} onChange={e => setContingency(e.target.value)}/><span>%</span></div></div><div><label>Construction type</label><div className="static-select">RCC framed structure <ChevronDown size={15}/></div></div></div>
              <div className="info-note"><CircleHelp size={16}/><span>Quantities are generated using conceptual area-based factors. Replace them with measured quantities for a project-specific BOQ.</span></div>
            </section>

            <section className="panel preview-panel"><div className="panel-heading"><div><div className="panel-icon purple"><Calculator size={17}/></div><h2>Cost overview</h2><p>Live summary of your current inputs.</p></div><span className="step">AUTO</span></div>
              <div className="cost-hero"><span>Estimated total</span><strong>{money(total)}</strong><small>Including {contingency}% contingency</small></div>
              <div className="cost-breakdown">{boq.slice(0,5).map(item => <div className="cost-line" key={item.id}><span>{item.name.replace(" (indicative)", "")}</span><b>{money(item.amount)}</b></div>)}</div>
              <div className="breakdown-link" onClick={() => setActiveTab("boq")}>View complete BOQ <span>→</span></div>
              <div className="rate-control" onClick={() => setShowRates(!showRates)}><span><Settings2 size={16}/> Customize material rates</span><ChevronDown size={16} className={showRates ? "rotated" : ""}/></div>
              {showRates && <div className="rate-list">{Object.entries(rates).map(([key, val]) => <div className="rate-row" key={key}><label>{key.charAt(0).toUpperCase()+key.slice(1)} <small>{key === "concrete" ? "per m³" : key === "steel" ? "per kg" : key === "masonry" || key === "plaster" || key === "paint" ? "per m²" : "per m²"}</small></label><input type="number" value={val} onChange={e => updateRate(key,e.target.value)}/></div>)}</div>}
            </section>
          </div> : <section className="panel boq-panel"><div className="panel-heading"><div><div className="panel-icon"><Layers3 size={17}/></div><h2>Bill of quantities</h2><p>Indicative quantities and editable unit rates for {project || "your project"}.</p></div><button className="btn btn-outline" onClick={downloadPDF}><FileText size={15}/> Download report</button></div>
            <div className="table-wrap"><table><thead><tr><th>ITEM DESCRIPTION</th><th>UNIT</th><th className="right">QUANTITY</th><th className="right">RATE (₹)</th><th className="right">AMOUNT (₹)</th></tr></thead><tbody>{boq.map(item => <tr key={item.id}><td><b>{item.name}</b><small>Work package {String(item.id).padStart(2,"0")}</small></td><td>{item.unit}</td><td className="right">{number(item.qty)}</td><td className="right">{number(item.rate)}</td><td className="right amount">{number(item.amount)}</td></tr>)}</tbody></table></div>
            <div className="totals"><div><span>Sub-total</span><b>{money(subtotal)}</b></div><div><span>Contingency ({contingency}%)</span><b>{money(contingencyAmount)}</b></div><div className="grand-total"><span>Estimated total</span><strong>{money(total)}</strong></div></div>
            <div className="info-note"><CircleHelp size={16}/><span>Rates are sample allowances and may not reflect current market quotations. GST, approvals, land, professional fees and site-specific items are excluded.</span></div>
          </section>}

          <footer className="footer"><span>© 2026 ArchCost. Built for better project planning.</span><span>Version 1.0.0 <i/> Preliminary estimate only</span></footer>
        </div>
      </main>
    </div>
  );
}