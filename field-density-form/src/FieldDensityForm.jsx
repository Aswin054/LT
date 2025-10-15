import React, { useState, useEffect } from 'react';
import './FieldDensityForm.css';

const FieldDensityForm = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    // Header Info
    testingLocationStrech: 'Ch. 240+350 to 241+000',
    rfiNo: 'MAHSR/C6/Sec-2/FSLM/007',
    side: 'MCW RHS',
    dateOfTesting: '2025-11-09',
    typeOfLayer: 'Embankment',
    layerNo: 'Top',
    borrowAreaNo: 'BA - 1',
    borrowAreaLocation: 'Chalisgaon',
    mdd: 1.952,
    kValue: 1.338,
    omc: 10.55,
    widthOfTestBed: 10,
    lengthOfTestBed: 650,
    ndgSlNo: 2256,
    
    // Test Pit Data (8 pits)
    testPits: [
      { no: 1, chainage: '240+350', offset: 3, depth: 200, moisture: 10.1, wetDensity: 2.076, fieldDryDensity: 1.886, compaction: 96.6 },
      { no: 2, chainage: '240+400', offset: 6, depth: 200, moisture: 10.2, wetDensity: 2.078, fieldDryDensity: 1.889, compaction: 96.7 },
      { no: 3, chainage: '240+450', offset: 2, depth: 200, moisture: 10.3, wetDensity: 2.079, fieldDryDensity: 1.885, compaction: 96.8 },
      { no: 4, chainage: '240+500', offset: 9, depth: 200, moisture: 10.4, wetDensity: 2.075, fieldDryDensity: 1.887, compaction: 96.9 },
      { no: 5, chainage: '240+550', offset: 11, depth: 200, moisture: 10.2, wetDensity: 2.072, fieldDryDensity: 1.883, compaction: 97.0 },
      { no: 6, chainage: '240+600', offset: 8, depth: 200, moisture: 9.9, wetDensity: 2.075, fieldDryDensity: 1.887, compaction: 97.1 },
      { no: 7, chainage: '240+550', offset: 11, depth: 200, moisture: 10.2, wetDensity: 2.076, fieldDryDensity: 1.886, compaction: 97.2 },
      { no: 8, chainage: '240+600', offset: 8, depth: 200, moisture: 10.1, wetDensity: 2.078, fieldDryDensity: 1.889, compaction: 97.3 }
    ]
  });

  const [calculatedValues, setCalculatedValues] = useState({
    noOfTestPits: 0,
    averageCompaction: 0,
    meanDensity: 0,
    standardDeviation: 0,
    testResult: 'Pass'
  });

  // Dropdown options
  const sideOptions = ['MCW LHS', 'MCW RHS', 'Median', 'Shoulder LHS', 'Shoulder RHS', 'SR LHS', 'SR RHS'];
  const typeOfLayerOptions = ['Embankment', 'Subgrade', 'Side Slope Works', 'Re Fill', 'Backfilling'];
  const layerOptions = ['Top', '1', '2', '3', '4', '5', '6', '7'];
  const borrowAreaOptions = ['BA - 1', 'BA - 2', 'BA - 3', 'BA - 4', 'BA - 5', 'BA - 6', 'BA - 7', 'BA - 10', 'BA - 11', 'BA - 12', 'BA - 13', 'BA - 14', 'BA - 15', 'BA - 21', 'BA - 22'];

  useEffect(() => {
    calculateValues();
  }, [formData]);

  const calculateValues = () => {
    const testPits = formData.testPits;
    const numPits = testPits.length;
    
    // Calculate average compaction
    const avgCompaction = testPits.reduce((sum, pit) => sum + pit.compaction, 0) / numPits;
    
    // Calculate mean density
    const meanDens = testPits.reduce((sum, pit) => sum + pit.fieldDryDensity, 0) / numPits;
    
    // Calculate standard deviation
    const variance = testPits.reduce((sum, pit) => sum + Math.pow(pit.fieldDryDensity - meanDens, 2), 0) / numPits;
    const stdDev = Math.sqrt(variance);
    
    // Calculate number of test pits needed
    const calculatedPits = (formData.lengthOfTestBed * formData.widthOfTestBed) / 150;
    
    // Determine test result
    const minCompaction = formData.typeOfLayer === 'Embankment' ? 95 : 97;
    const result = avgCompaction >= minCompaction ? 'Pass' : 'Fail';
    
    setCalculatedValues({
      noOfTestPits: calculatedPits.toFixed(2),
      averageCompaction: avgCompaction.toFixed(2),
      meanDensity: meanDens.toFixed(4),
      standardDeviation: stdDev.toFixed(6),
      testResult: result
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestPitChange = (index, field, value) => {
    const newTestPits = [...formData.testPits];
    
    if (field === 'chainage') {
      newTestPits[index][field] = value;
    } else {
      newTestPits[index][field] = parseFloat(value) || 0;
    }
    
    // Auto-calculate field dry density and compaction
    if (field === 'wetDensity' || field === 'moisture') {
      const pit = newTestPits[index];
      pit.fieldDryDensity = pit.wetDensity / (1 + pit.moisture / 100);
      pit.compaction = (pit.fieldDryDensity / formData.mdd) * 100;
    }
    
    setFormData(prev => ({
      ...prev,
      testPits: newTestPits
    }));
  };

  const handleSubmit = () => {
    console.log('Form Data:', formData);
    console.log('Calculated Values:', calculatedValues);
    alert('Form submitted successfully!');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="field-density-container">
      {/* Print Header - Only visible in print */}
      <div className="print-header">
        <div className="print-logo">L&T Portal</div>
        <div className="print-title">
          <h1>Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</h1>
        </div>
      </div>

      {/* Screen Header - Hidden in print */}
      <div className="header-section screen-only">
        <div className="project-info">
          <h1>Mumbai Ahmedabad High Speed Rail Project</h1>
          <h2>(Package No. MAHSR –C-6)</h2>
        </div>
        <div className="format-number">
          <p>Format No. - XXX- 1010 - ABC-1</p>
        </div>
      </div>

      {/* Print Button - Hidden in print */}
      <div className="screen-only" style={{textAlign: 'right', marginBottom: '15px'}}>
        <button className="print-btn" onClick={handlePrint}>🖨️ Print</button>
      </div>

      {/* Project Details */}
      <div className="project-details">
        <div className="detail-row">
          <span className="label">Project:</span>
          <span className="value">Mumbai Ahmedabad High Speed Rail (Package No. MAHSR –C-6)</span>
        </div>
        <div className="detail-row">
          <span className="label">Client:</span>
          <span className="value">National High Speed Rail Corporation Limited (NHSRCL)</span>
        </div>
        <div className="detail-row">
          <span className="label">Consultant:</span>
          <span className="value">Tata Consulting Engineers Limited</span>
          <span className="revision">Format No: R-0</span>
        </div>
        <div className="detail-row">
          <span className="label">Contractor:</span>
          <span className="value">Larsen & Toubro Ltd, TI IC - RBF SBG</span>
        </div>
      </div>

      {/* Title */}
      <div className="form-title">
        <h2>FIELD DENSITY TEST BY NUCLEAR DENSITY GAUGE - Earthen Works</h2>
        <p>(As per ASTM D 2950)</p>
      </div>

      {/* Main Form Section - Table Format with Two Columns */}
      <div className="form-table-wrapper">
        <table className="form-table">
          <tbody>
            <tr>
              <td className="label-cell">Testing Location Strech</td>
              <td className="input-cell">
                <input 
                  type="text" 
                  value={formData.testingLocationStrech}
                  onChange={(e) => handleInputChange('testingLocationStrech', e.target.value)}
                />
              </td>
              <td className="label-cell">RFI No.</td>
              <td className="input-cell">
                <input 
                  type="text" 
                  value={formData.rfiNo}
                  onChange={(e) => handleInputChange('rfiNo', e.target.value)}
                />
              </td>
            </tr>
            
            <tr>
              <td className="label-cell">Side</td>
              <td className="input-cell">
                <select 
                  value={formData.side}
                  onChange={(e) => handleInputChange('side', e.target.value)}
                >
                  {sideOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </td>
              <td className="label-cell">Date of Testing</td>
              <td className="input-cell">
                <input 
                  type="date" 
                  value={formData.dateOfTesting}
                  onChange={(e) => handleInputChange('dateOfTesting', e.target.value)}
                />
              </td>
            </tr>

            <tr>
              <td className="label-cell">Type of Layer</td>
              <td className="input-cell">
                <select 
                  value={formData.typeOfLayer}
                  onChange={(e) => handleInputChange('typeOfLayer', e.target.value)}
                >
                  {typeOfLayerOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </td>
              <td className="label-cell">Layer No</td>
              <td className="input-cell">
                <select 
                  value={formData.layerNo}
                  onChange={(e) => handleInputChange('layerNo', e.target.value)}
                >
                  {layerOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </td>
            </tr>

            <tr>
              <td className="label-cell">Borrow Area No.</td>
              <td className="input-cell">
                <select 
                  value={formData.borrowAreaNo}
                  onChange={(e) => handleInputChange('borrowAreaNo', e.target.value)}
                >
                  {borrowAreaOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </td>
              <td className="label-cell">Maximum Dry Density (MDD)</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  step="0.001"
                  value={formData.mdd}
                  onChange={(e) => handleInputChange('mdd', parseFloat(e.target.value))}
                />
              </td>
            </tr>

            <tr>
              <td className="label-cell">Borrow Area Location</td>
              <td className="input-cell">
                <input 
                  type="text" 
                  value={formData.borrowAreaLocation}
                  onChange={(e) => handleInputChange('borrowAreaLocation', e.target.value)}
                />
              </td>
              <td className="label-cell">Optimum Moisture Content (OMC)</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  step="0.01"
                  value={formData.omc}
                  onChange={(e) => handleInputChange('omc', parseFloat(e.target.value))}
                />
              </td>
            </tr>

            <tr>
              <td className="label-cell">K' Value for NDG</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  step="0.001"
                  value={formData.kValue}
                  onChange={(e) => handleInputChange('kValue', parseFloat(e.target.value))}
                />
              </td>
              <td className="label-cell">Length of Test Bed</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  value={formData.lengthOfTestBed}
                  onChange={(e) => handleInputChange('lengthOfTestBed', parseFloat(e.target.value))}
                />
              </td>
            </tr>

            <tr>
              <td className="label-cell">Width of Test Bed</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  value={formData.widthOfTestBed}
                  onChange={(e) => handleInputChange('widthOfTestBed', parseFloat(e.target.value))}
                />
              </td>
              <td className="label-cell">No of Test Pits</td>
              <td className="input-cell calculated">
                <input 
                  type="text" 
                  value={calculatedValues.noOfTestPits}
                  readOnly
                />
              </td>
            </tr>

            <tr>
              <td className="label-cell">NDG Sl. NO</td>
              <td className="input-cell">
                <input 
                  type="number" 
                  value={formData.ndgSlNo}
                  onChange={(e) => handleInputChange('ndgSlNo', parseInt(e.target.value))}
                />
              </td>
              <td className="label-cell"></td>
              <td className="input-cell"></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Test Pit Table - No Inner Boxes */}
      <div className="test-pit-section">
        <h3>Density Test Pit</h3>
        <div className="table-wrapper">
          <table className="test-pit-table">
            <thead>
              <tr>
                <th>Test Pit No</th>
                <th>Test Pit Location Chainage (km)</th>
                <th>Offset from Median Center Line (m)</th>
                <th>Depth of Test Pit /Hole (mm)</th>
                <th>Moisture Content (%)</th>
                <th>Wet Density (gm/cc)</th>
                <th>Field Dry Density (gm/cc)</th>
                <th>Compaction obtained (%)</th>
              </tr>
            </thead>
            <tbody>
              {formData.testPits.map((pit, index) => (
                <tr key={pit.no}>
                  <td>{pit.no}</td>
                  <td 
                    className="editable-cell"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTestPitChange(index, 'chainage', e.target.textContent)}
                  >
                    {pit.chainage}
                  </td>
                  <td 
                    className="editable-cell"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTestPitChange(index, 'offset', e.target.textContent)}
                  >
                    {pit.offset}
                  </td>
                  <td 
                    className="editable-cell"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTestPitChange(index, 'depth', e.target.textContent)}
                  >
                    {pit.depth}
                  </td>
                  <td 
                    className="editable-cell"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTestPitChange(index, 'moisture', e.target.textContent)}
                  >
                    {pit.moisture}
                  </td>
                  <td 
                    className="editable-cell"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTestPitChange(index, 'wetDensity', e.target.textContent)}
                  >
                    {pit.wetDensity}
                  </td>
                  <td className="calculated-cell">{pit.fieldDryDensity.toFixed(3)}</td>
                  <td className="calculated-cell">{pit.compaction.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results Section */}
      <div className="results-section">
        <div className="result-row">
          <span className="label">Average Compaction obtained:</span>
          <span className="value calculated">{calculatedValues.averageCompaction} %</span>
        </div>
        <div className="result-row">
          <span className="label">Minimum Compaction required:</span>
          <span className="value">{formData.typeOfLayer === 'Embankment' ? '95' : '97'} %</span>
        </div>
        <div className="result-row">
          <span className="label">Mean Density:</span>
          <span className="value calculated">{calculatedValues.meanDensity} gm/cc</span>
        </div>
        <div className="result-row">
          <span className="label">Standard Deviation:</span>
          <span className="value calculated">{calculatedValues.standardDeviation}</span>
        </div>
        <div className="result-row highlight">
          <span className="label">Test Result:</span>
          <span className={`value ${calculatedValues.testResult.toLowerCase()}`}>{calculatedValues.testResult}</span>
        </div>
      </div>

      {/* Acceptance Criteria */}
      <div className="acceptance-criteria">
        <h3>Acceptance Criteria: Minimum Field Compaction required as % of MDD</h3>
        <ul>
          <li>1. Embankment - 95 %</li>
          <li>2. Subgrade - 97 %</li>
          <li>3. Shoulder - 97 %</li>
        </ul>
      </div>

      {/* Signature Section - Fully Responsive */}
      <div className="signature-section">
        <div className="signature-box">
          <h4>For L&T Construction</h4>
          <div className="signature-content">
            <div className="signature-field">
              <label>Name</label>
              <input type="text" placeholder="" />
            </div>
            <div className="signature-field">
              <label>Sign</label>
              <div className="signature-line"></div>
            </div>
            <div className="signature-field">
              <label>Date</label>
              <input type="date" />
            </div>
          </div>
        </div>
        
        <div className="signature-box">
          <h4>For Engineer Representation</h4>
          <div className="signature-content">
            <div className="signature-field">
              <label>Name</label>
              <input type="text" placeholder="" />
            </div>
            <div className="signature-field">
              <label>Sign</label>
              <div className="signature-line"></div>
            </div>
            <div className="signature-field">
              <label>Date</label>
              <input type="date" />
            </div>
          </div>
        </div>
        
        <div className="signature-box">
          <h4>For Employeer</h4>
          <div className="signature-content">
            <div className="signature-field">
              <label>Name</label>
              <input type="text" placeholder="" />
            </div>
            <div className="signature-field">
              <label>Sign</label>
              <div className="signature-line"></div>
            </div>
            <div className="signature-field">
              <label>Date</label>
              <input type="date" />
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="submit-section screen-only">
        <button className="submit-btn" onClick={handleSubmit}>Submit</button>
      </div>

      {/* Page Navigation - Only if navigation function is provided */}
      {onNavigate && (
        <div className="form-page-navigation screen-only">
          <button 
            className="page-nav-btn"
            onClick={() => onNavigate(2)}
          >
            Next: Page 2 - Sand Replacement Method →
          </button>
        </div>
      )}
    </div>
  );
};

export default FieldDensityForm;
