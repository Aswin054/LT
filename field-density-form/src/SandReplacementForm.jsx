import React, { useState, useEffect } from 'react';
import './SandReplacementForm.css';

const SandReplacementForm = ({ onNavigate }) => {
  const [portraitMode, setPortraitMode] = useState(false);

  const [formData, setFormData] = useState({
    testingLocationStrech: 'Ch. 240+350 to 241+000',
    rfiNo: 'MAHSR/C6/Sec-2/FSLM/007',
    side: 'MCW RHS',
    dateOfTesting: '2025-11-09',
    typeOfLayer: 'Embankment',
    layerNo: 'Top',
    borrowAreaNo: 'BA - 1',
    borrowAreaLocation: 'Chalisgaon',
    mdd: 2.29,
    bulkDensityOfSand: 1.338,
    omc: 4.4,
    widthOfTestBed: 10,
    lengthOfTestBed: 650,
    testPits: [
      { no: 1, chainage: '240+350', offset: 3, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10383, sandCylinderBefore: 28700, sandCylinderAfter: 20396, sandInCone: 2393, sandInHole: 5911, bulkDensity: 2.350, wetSoil: 500, drySoil: 481, water: 19, moistureContent: 3.95, fieldDryDensity: 2.261, compaction: 98.73 },
      { no: 2, chainage: '240+400', offset: 6, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10970, sandCylinderBefore: 28700, sandCylinderAfter: 20077, sandInCone: 2393, sandInHole: 6230, bulkDensity: 2.356, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.285, compaction: 99.80 },
      { no: 3, chainage: '240+450', offset: 2, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10063, sandCylinderBefore: 28700, sandCylinderAfter: 20560, sandInCone: 2393, sandInHole: 5747, bulkDensity: 2.343, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.273, compaction: 99.24 },
      { no: 4, chainage: '240+500', offset: 9, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10131, sandCylinderBefore: 28700, sandCylinderAfter: 20447, sandInCone: 2393, sandInHole: 5860, bulkDensity: 2.313, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.244, compaction: 97.98 },
      { no: 5, chainage: '240+550', offset: 11, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10236, sandCylinderBefore: 28700, sandCylinderAfter: 20432, sandInCone: 2393, sandInHole: 5875, bulkDensity: 2.331, wetSoil: 500, drySoil: 486, water: 14, moistureContent: 2.88, fieldDryDensity: 2.266, compaction: 98.95 },
      { no: 6, chainage: '240+600', offset: 8, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10814, sandCylinderBefore: 28700, sandCylinderAfter: 20092, sandInCone: 2393, sandInHole: 6215, bulkDensity: 2.328, wetSoil: 500, drySoil: 487, water: 13, moistureContent: 2.67, fieldDryDensity: 2.268, compaction: 99.02 }
    ]
  });

  const [calculatedValues, setCalculatedValues] = useState({
    noOfTestPits: 0,
    averageCompaction: 0,
    meanDensity: 0,
    standardDeviation: 0,
    testResult: 'Pass'
  });

  const sideOptions = ['MCW LHS', 'MCW RHS', 'Median', 'Shoulder LHS', 'Shoulder RHS', 'SR LHS', 'SR RHS'];
  const typeOfLayerOptions = ['Embankment', 'Subgrade', 'Side Slope Works', 'Re Fill', 'Backfilling'];
  const layerOptions = ['Top', '1', '2', '3', '4', '5', '6', '7'];
  const borrowAreaOptions = ['BA - 1', 'BA - 2', 'BA - 3', 'BA - 4', 'BA - 5', 'BA - 6', 'BA - 7', 'BA - 10', 'BA - 11', 'BA - 12', 'BA - 13', 'BA - 14', 'BA - 15', 'BA - 21', 'BA - 22'];

  useEffect(() => {
    const pits = formData.testPits;
    const n = pits.length;
    const avgComp = pits.reduce((s, p) => s + p.compaction, 0) / n;
    const meanD = pits.reduce((s, p) => s + p.fieldDryDensity, 0) / n;
    const varD = pits.reduce((s, p) => s + Math.pow(p.fieldDryDensity - meanD, 2), 0) / n;
    const sd = Math.sqrt(varD);
    const calcPits = (formData.lengthOfTestBed * formData.widthOfTestBed) / 30;
    const minComp = formData.typeOfLayer === 'Embankment' ? 95 : 97;
    setCalculatedValues({
      noOfTestPits: calcPits.toFixed(2),
      averageCompaction: avgComp.toFixed(2),
      meanDensity: meanD.toFixed(4),
      standardDeviation: sd.toFixed(6),
      testResult: avgComp >= minComp ? 'Pass' : 'Fail'
    });
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTestPitChange = (index, field, value) => {
    const pits = [...formData.testPits];
    if (field === 'chainage') {
      pits[index][field] = value;
    } else {
      pits[index][field] = parseFloat(value) || 0;
    }

    const p = pits[index];
    p.sandInHole = p.sandCylinderBefore - p.sandCylinderAfter - p.sandInCone;
    if (p.sandInHole > 0) p.bulkDensity = (p.wetMaterial / p.sandInHole) * formData.bulkDensityOfSand;
    p.water = p.wetSoil - p.drySoil;
    if (p.drySoil > 0) p.moistureContent = (p.water / p.drySoil) * 100;
    p.fieldDryDensity = (p.bulkDensity / (100 + p.moistureContent)) * 100;
    p.compaction = (p.fieldDryDensity / formData.mdd) * 100;

    setFormData(prev => ({ ...prev, testPits: pits }));
  };

  const handlePrintLandscape = () => {
    setPortraitMode(false);
    setTimeout(() => window.print(), 50);
  };

  const handlePrintPortrait = () => {
    setPortraitMode(true);
    setTimeout(() => window.print(), 50);
  };

  return (
    <div className={`field-density-container ${portraitMode ? 'portrait-print' : ''}`}>
      {/* Print Header */}
      <div className="print-header">
        <div className="print-logo">L&T Portal</div>
        <div className="print-title">
          <h1>Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</h1>
        </div>
      </div>

      {/* Screen Header */}
      <div className="header-section screen-only">
        <div className="project-info">
          <h1>Mumbai Ahmedabad High Speed Rail Project</h1>
          <h2>(Package No. MAHSR –C-6)</h2>
        </div>
        <div className="format-number">
          <p>Format No. - XXX- 1010 - ABC-1</p>
        </div>
      </div>

      {/* Print Buttons */}
      <div className="screen-only" style={{display: 'flex', gap: 10, justifyContent: 'flex-end', marginBottom: 15}}>
        <button className="print-btn" onClick={handlePrintLandscape}>🖨️ Print Landscape</button>
        <button className="print-btn primary" onClick={handlePrintPortrait}>🖨️ Print Portrait (A4)</button>
      </div>

      {/* Project Details */}
      <div className="project-details">
        <div className="detail-row"><span className="label">Project:</span><span className="value">Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</span></div>
        <div className="detail-row"><span className="label">Employer:</span><span className="value">National High Speed Rail Corporation Limited (NHSRCL)</span></div>
        <div className="detail-row"><span className="label">Engineer / Consultant:</span><span className="value">Tata Consulting Engineers Limited</span><span className="revision">Rev . No. - R0</span></div>
        <div className="detail-row"><span className="label">Contractor:</span><span className="value">Larsen & Toubro Ltd, TI IC - RBF SBG</span></div>
      </div>

      {/* Title */}
      <div className="form-title">
        <h2>FIELD DENSITY TEST BY SAND REPLACEMENT METHOD - Earthen Works</h2>
        <p>(As per IS 2720, Part - 28)</p>
      </div>

      {/* Header form table */}
      <div className="form-table-wrapper">
        <table className="form-table">
          <tbody>
            <tr>
              <td className="label-cell">Testing Location Strech</td>
              <td className="input-cell"><input type="text" value={formData.testingLocationStrech} onChange={(e)=>handleInputChange('testingLocationStrech', e.target.value)} /></td>
              <td className="label-cell">RFI No.</td>
              <td className="input-cell"><input type="text" value={formData.rfiNo} onChange={(e)=>handleInputChange('rfiNo', e.target.value)} /></td>
            </tr>
            <tr>
              <td className="label-cell">Side</td>
              <td className="input-cell">
                <select value={formData.side} onChange={(e)=>handleInputChange('side', e.target.value)}>
                  {['MCW LHS','MCW RHS','Median','Shoulder LHS','Shoulder RHS','SR LHS','SR RHS'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Date of Testing</td>
              <td className="input-cell"><input type="date" value={formData.dateOfTesting} onChange={(e)=>handleInputChange('dateOfTesting', e.target.value)} /></td>
            </tr>
            <tr>
              <td className="label-cell">Type of Layer</td>
              <td className="input-cell">
                <select value={formData.typeOfLayer} onChange={(e)=>handleInputChange('typeOfLayer', e.target.value)}>
                  {['Embankment','Subgrade','Side Slope Works','Re Fill','Backfilling'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Layer No</td>
              <td className="input-cell">
                <select value={formData.layerNo} onChange={(e)=>handleInputChange('layerNo', e.target.value)}>
                  {['Top','1','2','3','4','5','6','7'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
            </tr>
            <tr>
              <td className="label-cell">Borrow Area No.</td>
              <td className="input-cell">
                <select value={formData.borrowAreaNo} onChange={(e)=>handleInputChange('borrowAreaNo', e.target.value)}>
                  {['BA - 1','BA - 2','BA - 3','BA - 4','BA - 5','BA - 6','BA - 7','BA - 10','BA - 11','BA - 12','BA - 13','BA - 14','BA - 15','BA - 21','BA - 22'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Maximum Dry Density (MDD)</td>
              <td className="input-cell"><input type="number" step="0.001" value={formData.mdd} onChange={(e)=>handleInputChange('mdd', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Borrow Area Location</td>
              <td className="input-cell"><input type="text" value={formData.borrowAreaLocation} onChange={(e)=>handleInputChange('borrowAreaLocation', e.target.value)} /></td>
              <td className="label-cell">Optimum Moisture Content (OMC)</td>
              <td className="input-cell"><input type="number" step="0.01" value={formData.omc} onChange={(e)=>handleInputChange('omc', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Bulk Density of Sand (Ys), gm/cc</td>
              <td className="input-cell"><input type="number" step="0.001" value={formData.bulkDensityOfSand} onChange={(e)=>handleInputChange('bulkDensityOfSand', parseFloat(e.target.value))} /></td>
              <td className="label-cell">Length of Test Bed</td>
              <td className="input-cell"><input type="number" value={formData.lengthOfTestBed} onChange={(e)=>handleInputChange('lengthOfTestBed', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Width of Test Bed</td>
              <td className="input-cell"><input type="number" value={formData.widthOfTestBed} onChange={(e)=>handleInputChange('widthOfTestBed', parseFloat(e.target.value))} /></td>
              <td className="label-cell">No of Test Pits</td>
              <td className="input-cell calculated"><input type="text" value={calculatedValues.noOfTestPits} readOnly /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Wide table for screen and landscape print */}
      <div className="test-pit-section">
        <h3>Density Test Pit</h3>
        <div className="table-wrapper">
          <table className="test-pit-table">
            <thead>
              <tr>
                <th rowSpan="2">Test Pit No</th>
                <th rowSpan="2">Chainage (km)</th>
                <th rowSpan="2">Offset (m)</th>
                <th rowSpan="2">Depth (mm)</th>
                <th colSpan="9">Field Density Measurements</th>
                <th colSpan="5">Moisture Content Determination</th>
                <th colSpan="2">Field Dry Density Results</th>
              </tr>
              <tr>
                <th>Dia (mm)</th>
                <th>Cyl No.</th>
                <th>Wet Mat (gm)</th>
                <th>Sand+Cyl Bef (gm)</th>
                <th>Sand+Cyl Aft (gm)</th>
                <th>Sand Cone (gm)</th>
                <th>Sand Hole (gm)</th>
                <th>Bulk Den (gm/cc)</th>
                <th>RMM %</th>
                <th>Wet Soil (gm)</th>
                <th>Dry Soil (gm)</th>
                <th>Water (gm)</th>
                <th>Moist %</th>
                <th>RMM %</th>
                <th>Dry Den (gm/cc)</th>
                <th>Comp %</th>
              </tr>
            </thead>
            <tbody>
              {formData.testPits.map((p, idx) => (
                <tr key={p.no}>
                  <td>{p.no}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'chainage',e.target.textContent)}>{p.chainage}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'offset',e.target.textContent)}>{p.offset}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'depth',e.target.textContent)}>{p.depth}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'diameter',e.target.textContent)}>{p.diameter}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'cylinderNo',e.target.textContent)}>{p.cylinderNo}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'wetMaterial',e.target.textContent)}>{p.wetMaterial}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandCylinderBefore',e.target.textContent)}>{p.sandCylinderBefore}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandCylinderAfter',e.target.textContent)}>{p.sandCylinderAfter}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandInCone',e.target.textContent)}>{p.sandInCone}</td>
                  <td className="calculated-cell">{p.sandInHole}</td>
                  <td className="calculated-cell">{p.bulkDensity?.toFixed(3)}</td>
                  <td className="editable-cell"></td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'wetSoil',e.target.textContent)}>{p.wetSoil}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'drySoil',e.target.textContent)}>{p.drySoil}</td>
                  <td className="calculated-cell">{p.water}</td>
                  <td className="calculated-cell">{p.moistureContent?.toFixed(2)}</td>
                  <td className="editable-cell"></td>
                  <td className="calculated-cell">{p.fieldDryDensity?.toFixed(3)}</td>
                  <td className="calculated-cell">{p.compaction?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Portrait-only reflowed tables */}
      <div className="portrait-only-block">
        <h3>Density Test Pit - Part A (Identity & Density)</h3>
        <table className="portrait-table portrait-partA">
          <thead>
            <tr>
              <th>TP No</th>
              <th>Location</th>
              <th>Depth</th>
              <th>Bulk Density</th>
              <th>Dry Density</th>
              <th>Compaction %</th>
            </tr>
          </thead>
          <tbody>
            {formData.testPits.map(p => (
              <tr key={`A-${p.no}`} className="row-block">
                <td>{p.no}</td>
                <td className="stack">
                  <span className="lbl">Chainage</span>
                  <span className="val">{p.chainage}</span>
                  <span className="lbl">Offset</span>
                  <span className="val">{p.offset} m</span>
                </td>
                <td>{p.depth} mm</td>
                <td>{p.bulkDensity?.toFixed(3)}</td>
                <td>{p.fieldDryDensity?.toFixed(3)}</td>
                <td>{p.compaction?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>Density Test Pit - Part B (Sand & Moisture)</h3>
        <table className="portrait-table portrait-partB">
          <thead>
            <tr>
              <th>TP No</th>
              <th>Sand Weights</th>
              <th>Wet / Dry Soil</th>
              <th>Water & Moist %</th>
              <th>Dia / Cylinder</th>
            </tr>
          </thead>
          <tbody>
            {formData.testPits.map(p => (
              <tr key={`B-${p.no}`} className="row-block">
                <td>{p.no}</td>
                <td className="stack">
                  <span className="lbl">Sand+Cyl Before</span>
                  <span className="val">{p.sandCylinderBefore}</span>
                  <span className="lbl">Sand+Cyl After</span>
                  <span className="val">{p.sandCylinderAfter}</span>
                  <span className="lbl">Cone / Hole</span>
                  <span className="val">{p.sandInCone} / {p.sandInHole}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Wet Soil</span>
                  <span className="val">{p.wetSoil}</span>
                  <span className="lbl">Dry Soil</span>
                  <span className="val">{p.drySoil}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Water</span>
                  <span className="val">{p.water}</span>
                  <span className="lbl">Moisture %</span>
                  <span className="val">{p.moistureContent?.toFixed(2)}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Dia (mm)</span>
                  <span className="val">{p.diameter}</span>
                  <span className="lbl">Cylinder No</span>
                  <span className="val">{p.cylinderNo}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Results */}
      <div className="results-section">
        <div className="result-row"><span className="label">Average Compaction obtained:</span><span className="value calculated">{calculatedValues.averageCompaction} %</span></div>
        <div className="result-row"><span className="label">Minimum Compaction required:</span><span className="value">{formData.typeOfLayer === 'Embankment' ? '95' : '97'} %</span></div>
        <div className="result-row"><span className="label">Mean Density:</span><span className="value calculated">{calculatedValues.meanDensity} gm/cc</span></div>
        <div className="result-row"><span className="label">Standard Deviation:</span><span className="value calculated">{calculatedValues.standardDeviation}</span></div>
        <div className="result-row highlight"><span className="label">Test Result:</span><span className={`value ${calculatedValues.testResult.toLowerCase()}`}>{calculatedValues.testResult}</span></div>
      </div>

      {/* Acceptance */}
      <div className="acceptance-criteria">
        <h3>Acceptance Criteria: Minimum Field Compaction required as % of MDD</h3>
        <ul>
          <li>1. Embankment - 95 %</li>
          <li>2. Subgrade - 97 %</li>
          <li>3. Shoulder - 97 %</li>
        </ul>
      </div>

      {/* Signatures */}
      <div className="signature-section">
        <div className="signature-box">
          <h4>For L&T Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
        <div className="signature-box">
          <h4>For Engineer Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
        <div className="signature-box">
          <h4>For Employers Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {onNavigate && (
        <div className="form-page-navigation screen-only">
          <button className="page-nav-btn prev" onClick={() => onNavigate(1)}>
            ← Previous: Page 1 - Nuclear Density Gauge
          </button>
        </div>
      )}
    </div>
  );
};

export default SandReplacementForm;
import React, { useState, useEffect } from 'react';
import './SandReplacementForm.css';

const SandReplacementForm = ({ onNavigate }) => {
  const [portraitMode, setPortraitMode] = useState(false);

  const [formData, setFormData] = useState({
    testingLocationStrech: 'Ch. 240+350 to 241+000',
    rfiNo: 'MAHSR/C6/Sec-2/FSLM/007',
    side: 'MCW RHS',
    dateOfTesting: '2025-11-09',
    typeOfLayer: 'Embankment',
    layerNo: 'Top',
    borrowAreaNo: 'BA - 1',
    borrowAreaLocation: 'Chalisgaon',
    mdd: 2.29,
    bulkDensityOfSand: 1.338,
    omc: 4.4,
    widthOfTestBed: 10,
    lengthOfTestBed: 650,
    testPits: [
      { no: 1, chainage: '240+350', offset: 3, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10383, sandCylinderBefore: 28700, sandCylinderAfter: 20396, sandInCone: 2393, sandInHole: 5911, bulkDensity: 2.350, wetSoil: 500, drySoil: 481, water: 19, moistureContent: 3.95, fieldDryDensity: 2.261, compaction: 98.73 },
      { no: 2, chainage: '240+400', offset: 6, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10970, sandCylinderBefore: 28700, sandCylinderAfter: 20077, sandInCone: 2393, sandInHole: 6230, bulkDensity: 2.356, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.285, compaction: 99.80 },
      { no: 3, chainage: '240+450', offset: 2, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10063, sandCylinderBefore: 28700, sandCylinderAfter: 20560, sandInCone: 2393, sandInHole: 5747, bulkDensity: 2.343, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.273, compaction: 99.24 },
      { no: 4, chainage: '240+500', offset: 9, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10131, sandCylinderBefore: 28700, sandCylinderAfter: 20447, sandInCone: 2393, sandInHole: 5860, bulkDensity: 2.313, wetSoil: 500, drySoil: 485, water: 15, moistureContent: 3.09, fieldDryDensity: 2.244, compaction: 97.98 },
      { no: 5, chainage: '240+550', offset: 11, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10236, sandCylinderBefore: 28700, sandCylinderAfter: 20432, sandInCone: 2393, sandInHole: 5875, bulkDensity: 2.331, wetSoil: 500, drySoil: 486, water: 14, moistureContent: 2.88, fieldDryDensity: 2.266, compaction: 98.95 },
      { no: 6, chainage: '240+600', offset: 8, depth: 200, diameter: 200, cylinderNo: 1, wetMaterial: 10814, sandCylinderBefore: 28700, sandCylinderAfter: 20092, sandInCone: 2393, sandInHole: 6215, bulkDensity: 2.328, wetSoil: 500, drySoil: 487, water: 13, moistureContent: 2.67, fieldDryDensity: 2.268, compaction: 99.02 }
    ]
  });

  const [calculatedValues, setCalculatedValues] = useState({
    noOfTestPits: 0,
    averageCompaction: 0,
    meanDensity: 0,
    standardDeviation: 0,
    testResult: 'Pass'
  });

  const sideOptions = ['MCW LHS', 'MCW RHS', 'Median', 'Shoulder LHS', 'Shoulder RHS', 'SR LHS', 'SR RHS'];
  const typeOfLayerOptions = ['Embankment', 'Subgrade', 'Side Slope Works', 'Re Fill', 'Backfilling'];
  const layerOptions = ['Top', '1', '2', '3', '4', '5', '6', '7'];
  const borrowAreaOptions = ['BA - 1', 'BA - 2', 'BA - 3', 'BA - 4', 'BA - 5', 'BA - 6', 'BA - 7', 'BA - 10', 'BA - 11', 'BA - 12', 'BA - 13', 'BA - 14', 'BA - 15', 'BA - 21', 'BA - 22'];

  useEffect(() => {
    const pits = formData.testPits;
    const n = pits.length;
    const avgComp = pits.reduce((s, p) => s + p.compaction, 0) / n;
    const meanD = pits.reduce((s, p) => s + p.fieldDryDensity, 0) / n;
    const varD = pits.reduce((s, p) => s + Math.pow(p.fieldDryDensity - meanD, 2), 0) / n;
    const sd = Math.sqrt(varD);
    const calcPits = (formData.lengthOfTestBed * formData.widthOfTestBed) / 30;
    const minComp = formData.typeOfLayer === 'Embankment' ? 95 : 97;
    setCalculatedValues({
      noOfTestPits: calcPits.toFixed(2),
      averageCompaction: avgComp.toFixed(2),
      meanDensity: meanD.toFixed(4),
      standardDeviation: sd.toFixed(6),
      testResult: avgComp >= minComp ? 'Pass' : 'Fail'
    });
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTestPitChange = (index, field, value) => {
    const pits = [...formData.testPits];
    if (field === 'chainage') {
      pits[index][field] = value;
    } else {
      pits[index][field] = parseFloat(value) || 0;
    }

    const p = pits[index];
    p.sandInHole = p.sandCylinderBefore - p.sandCylinderAfter - p.sandInCone;
    if (p.sandInHole > 0) p.bulkDensity = (p.wetMaterial / p.sandInHole) * formData.bulkDensityOfSand;
    p.water = p.wetSoil - p.drySoil;
    if (p.drySoil > 0) p.moistureContent = (p.water / p.drySoil) * 100;
    p.fieldDryDensity = (p.bulkDensity / (100 + p.moistureContent)) * 100;
    p.compaction = (p.fieldDryDensity / formData.mdd) * 100;

    setFormData(prev => ({ ...prev, testPits: pits }));
  };

  const handlePrintLandscape = () => {
    setPortraitMode(false);
    setTimeout(() => window.print(), 50);
  };

  const handlePrintPortrait = () => {
    setPortraitMode(true);
    setTimeout(() => window.print(), 50);
  };

  return (
    <div className={`field-density-container ${portraitMode ? 'portrait-print' : ''}`}>
      {/* Print Header */}
      <div className="print-header">
        <div className="print-logo">L&T Portal</div>
        <div className="print-title">
          <h1>Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</h1>
        </div>
      </div>

      {/* Screen Header */}
      <div className="header-section screen-only">
        <div className="project-info">
          <h1>Mumbai Ahmedabad High Speed Rail Project</h1>
          <h2>(Package No. MAHSR –C-6)</h2>
        </div>
        <div className="format-number">
          <p>Format No. - XXX- 1010 - ABC-1</p>
        </div>
      </div>

      {/* Print Buttons */}
      <div className="screen-only" style={{display: 'flex', gap: 10, justifyContent: 'flex-end', marginBottom: 15}}>
        <button className="print-btn" onClick={handlePrintLandscape}>🖨️ Print Landscape</button>
        <button className="print-btn primary" onClick={handlePrintPortrait}>🖨️ Print Portrait (A4)</button>
      </div>

      {/* Project Details */}
      <div className="project-details">
        <div className="detail-row"><span className="label">Project:</span><span className="value">Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</span></div>
        <div className="detail-row"><span className="label">Employer:</span><span className="value">National High Speed Rail Corporation Limited (NHSRCL)</span></div>
        <div className="detail-row"><span className="label">Engineer / Consultant:</span><span className="value">Tata Consulting Engineers Limited</span><span className="revision">Rev . No. - R0</span></div>
        <div className="detail-row"><span className="label">Contractor:</span><span className="value">Larsen & Toubro Ltd, TI IC - RBF SBG</span></div>
      </div>

      {/* Title */}
      <div className="form-title">
        <h2>FIELD DENSITY TEST BY SAND REPLACEMENT METHOD - Earthen Works</h2>
        <p>(As per IS 2720, Part - 28)</p>
      </div>

      {/* Header form table */}
      <div className="form-table-wrapper">
        <table className="form-table">
          <tbody>
            <tr>
              <td className="label-cell">Testing Location Strech</td>
              <td className="input-cell"><input type="text" value={formData.testingLocationStrech} onChange={(e)=>handleInputChange('testingLocationStrech', e.target.value)} /></td>
              <td className="label-cell">RFI No.</td>
              <td className="input-cell"><input type="text" value={formData.rfiNo} onChange={(e)=>handleInputChange('rfiNo', e.target.value)} /></td>
            </tr>
            <tr>
              <td className="label-cell">Side</td>
              <td className="input-cell">
                <select value={formData.side} onChange={(e)=>handleInputChange('side', e.target.value)}>
                  {['MCW LHS','MCW RHS','Median','Shoulder LHS','Shoulder RHS','SR LHS','SR RHS'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Date of Testing</td>
              <td className="input-cell"><input type="date" value={formData.dateOfTesting} onChange={(e)=>handleInputChange('dateOfTesting', e.target.value)} /></td>
            </tr>
            <tr>
              <td className="label-cell">Type of Layer</td>
              <td className="input-cell">
                <select value={formData.typeOfLayer} onChange={(e)=>handleInputChange('typeOfLayer', e.target.value)}>
                  {['Embankment','Subgrade','Side Slope Works','Re Fill','Backfilling'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Layer No</td>
              <td className="input-cell">
                <select value={formData.layerNo} onChange={(e)=>handleInputChange('layerNo', e.target.value)}>
                  {['Top','1','2','3','4','5','6','7'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
            </tr>
            <tr>
              <td className="label-cell">Borrow Area No.</td>
              <td className="input-cell">
                <select value={formData.borrowAreaNo} onChange={(e)=>handleInputChange('borrowAreaNo', e.target.value)}>
                  {['BA - 1','BA - 2','BA - 3','BA - 4','BA - 5','BA - 6','BA - 7','BA - 10','BA - 11','BA - 12','BA - 13','BA - 14','BA - 15','BA - 21','BA - 22'].map(x=><option key={x} value={x}>{x}</option>)}
                </select>
              </td>
              <td className="label-cell">Maximum Dry Density (MDD)</td>
              <td className="input-cell"><input type="number" step="0.001" value={formData.mdd} onChange={(e)=>handleInputChange('mdd', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Borrow Area Location</td>
              <td className="input-cell"><input type="text" value={formData.borrowAreaLocation} onChange={(e)=>handleInputChange('borrowAreaLocation', e.target.value)} /></td>
              <td className="label-cell">Optimum Moisture Content (OMC)</td>
              <td className="input-cell"><input type="number" step="0.01" value={formData.omc} onChange={(e)=>handleInputChange('omc', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Bulk Density of Sand (Ys), gm/cc</td>
              <td className="input-cell"><input type="number" step="0.001" value={formData.bulkDensityOfSand} onChange={(e)=>handleInputChange('bulkDensityOfSand', parseFloat(e.target.value))} /></td>
              <td className="label-cell">Length of Test Bed</td>
              <td className="input-cell"><input type="number" value={formData.lengthOfTestBed} onChange={(e)=>handleInputChange('lengthOfTestBed', parseFloat(e.target.value))} /></td>
            </tr>
            <tr>
              <td className="label-cell">Width of Test Bed</td>
              <td className="input-cell"><input type="number" value={formData.widthOfTestBed} onChange={(e)=>handleInputChange('widthOfTestBed', parseFloat(e.target.value))} /></td>
              <td className="label-cell">No of Test Pits</td>
              <td className="input-cell calculated"><input type="text" value={calculatedValues.noOfTestPits} readOnly /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Wide table for screen and landscape print */}
      <div className="test-pit-section">
        <h3>Density Test Pit</h3>
        <div className="table-wrapper">
          <table className="test-pit-table">
            <thead>
              <tr>
                <th rowSpan="2">Test Pit No</th>
                <th rowSpan="2">Chainage (km)</th>
                <th rowSpan="2">Offset (m)</th>
                <th rowSpan="2">Depth (mm)</th>
                <th colSpan="9">Field Density Measurements</th>
                <th colSpan="5">Moisture Content Determination</th>
                <th colSpan="2">Field Dry Density Results</th>
              </tr>
              <tr>
                <th>Dia (mm)</th>
                <th>Cyl No.</th>
                <th>Wet Mat (gm)</th>
                <th>Sand+Cyl Bef (gm)</th>
                <th>Sand+Cyl Aft (gm)</th>
                <th>Sand Cone (gm)</th>
                <th>Sand Hole (gm)</th>
                <th>Bulk Den (gm/cc)</th>
                <th>RMM %</th>
                <th>Wet Soil (gm)</th>
                <th>Dry Soil (gm)</th>
                <th>Water (gm)</th>
                <th>Moist %</th>
                <th>RMM %</th>
                <th>Dry Den (gm/cc)</th>
                <th>Comp %</th>
              </tr>
            </thead>
            <tbody>
              {formData.testPits.map((p, idx) => (
                <tr key={p.no}>
                  <td>{p.no}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'chainage',e.target.textContent)}>{p.chainage}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'offset',e.target.textContent)}>{p.offset}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'depth',e.target.textContent)}>{p.depth}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'diameter',e.target.textContent)}>{p.diameter}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'cylinderNo',e.target.textContent)}>{p.cylinderNo}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'wetMaterial',e.target.textContent)}>{p.wetMaterial}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandCylinderBefore',e.target.textContent)}>{p.sandCylinderBefore}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandCylinderAfter',e.target.textContent)}>{p.sandCylinderAfter}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'sandInCone',e.target.textContent)}>{p.sandInCone}</td>
                  <td className="calculated-cell">{p.sandInHole}</td>
                  <td className="calculated-cell">{p.bulkDensity?.toFixed(3)}</td>
                  <td className="editable-cell"></td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'wetSoil',e.target.textContent)}>{p.wetSoil}</td>
                  <td className="editable-cell" contentEditable suppressContentEditableWarning onBlur={(e)=>handleTestPitChange(idx,'drySoil',e.target.textContent)}>{p.drySoil}</td>
                  <td className="calculated-cell">{p.water}</td>
                  <td className="calculated-cell">{p.moistureContent?.toFixed(2)}</td>
                  <td className="editable-cell"></td>
                  <td className="calculated-cell">{p.fieldDryDensity?.toFixed(3)}</td>
                  <td className="calculated-cell">{p.compaction?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Portrait-only reflowed tables */}
      <div className="portrait-only-block">
        <h3>Density Test Pit - Part A (Identity & Density)</h3>
        <table className="portrait-table portrait-partA">
          <thead>
            <tr>
              <th>TP No</th>
              <th>Location</th>
              <th>Depth</th>
              <th>Bulk Density</th>
              <th>Dry Density</th>
              <th>Compaction %</th>
            </tr>
          </thead>
          <tbody>
            {formData.testPits.map(p => (
              <tr key={`A-${p.no}`} className="row-block">
                <td>{p.no}</td>
                <td className="stack">
                  <span className="lbl">Chainage</span>
                  <span className="val">{p.chainage}</span>
                  <span className="lbl">Offset</span>
                  <span className="val">{p.offset} m</span>
                </td>
                <td>{p.depth} mm</td>
                <td>{p.bulkDensity?.toFixed(3)}</td>
                <td>{p.fieldDryDensity?.toFixed(3)}</td>
                <td>{p.compaction?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>Density Test Pit - Part B (Sand & Moisture)</h3>
        <table className="portrait-table portrait-partB">
          <thead>
            <tr>
              <th>TP No</th>
              <th>Sand Weights</th>
              <th>Wet / Dry Soil</th>
              <th>Water & Moist %</th>
              <th>Dia / Cylinder</th>
            </tr>
          </thead>
          <tbody>
            {formData.testPits.map(p => (
              <tr key={`B-${p.no}`} className="row-block">
                <td>{p.no}</td>
                <td className="stack">
                  <span className="lbl">Sand+Cyl Before</span>
                  <span className="val">{p.sandCylinderBefore}</span>
                  <span className="lbl">Sand+Cyl After</span>
                  <span className="val">{p.sandCylinderAfter}</span>
                  <span className="lbl">Cone / Hole</span>
                  <span className="val">{p.sandInCone} / {p.sandInHole}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Wet Soil</span>
                  <span className="val">{p.wetSoil}</span>
                  <span className="lbl">Dry Soil</span>
                  <span className="val">{p.drySoil}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Water</span>
                  <span className="val">{p.water}</span>
                  <span className="lbl">Moisture %</span>
                  <span className="val">{p.moistureContent?.toFixed(2)}</span>
                </td>
                <td className="stack">
                  <span className="lbl">Dia (mm)</span>
                  <span className="val">{p.diameter}</span>
                  <span className="lbl">Cylinder No</span>
                  <span className="val">{p.cylinderNo}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Results */}
      <div className="results-section">
        <div className="result-row"><span className="label">Average Compaction obtained:</span><span className="value calculated">{calculatedValues.averageCompaction} %</span></div>
        <div className="result-row"><span className="label">Minimum Compaction required:</span><span className="value">{formData.typeOfLayer === 'Embankment' ? '95' : '97'} %</span></div>
        <div className="result-row"><span className="label">Mean Density:</span><span className="value calculated">{calculatedValues.meanDensity} gm/cc</span></div>
        <div className="result-row"><span className="label">Standard Deviation:</span><span className="value calculated">{calculatedValues.standardDeviation}</span></div>
        <div className="result-row highlight"><span className="label">Test Result:</span><span className={`value ${calculatedValues.testResult.toLowerCase()}`}>{calculatedValues.testResult}</span></div>
      </div>

      {/* Acceptance */}
      <div className="acceptance-criteria">
        <h3>Acceptance Criteria: Minimum Field Compaction required as % of MDD</h3>
        <ul>
          <li>1. Embankment - 95 %</li>
          <li>2. Subgrade - 97 %</li>
          <li>3. Shoulder - 97 %</li>
        </ul>
      </div>

      {/* Signatures */}
      <div className="signature-section">
        <div className="signature-box">
          <h4>For L&T Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
        <div className="signature-box">
          <h4>For Engineer Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
        <div className="signature-box">
          <h4>For Employers Representative</h4>
          <div className="signature-content">
            <div className="signature-field"><label>Name</label><input type="text" /></div>
            <div className="signature-field"><label>Signature</label><div className="signature-line"></div></div>
            <div className="signature-field"><label>Date</label><input type="date" /></div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {onNavigate && (
        <div className="form-page-navigation screen-only">
          <button className="page-nav-btn prev" onClick={() => onNavigate(1)}>
            ← Previous: Page 1 - Nuclear Density Gauge
          </button>
        </div>
      )}
    </div>
  );
};

export default SandReplacementForm;
