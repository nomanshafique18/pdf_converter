import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import './App.css';

function App() {
  // Convert to PDF states
  const [selectedType, setSelectedType] = useState('');
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);

  // Convert from PDF states
  const [selectedFromType, setSelectedFromType] = useState('');
  const [pdfFile, setPdfFile] = useState(null);

  // Handlers for "Convert to PDF"
  const handleTypeChange = (type) => {
    setSelectedType(type);
    setFile(null);
    setImage(null);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (selectedType === 'image') {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImage(event.target.result);
        };
        reader.readAsDataURL(e.target.files[0]);
      }
    }
  };

  const handleConvert = () => {
    if (!file && !image) return;
    switch (selectedType) {
      case 'image':
        const pdf = new jsPDF();
        pdf.addImage(image, 'JPEG', 10, 10, 180, 160);
        pdf.save('image.pdf');
        break;
      case 'word':
        alert('Word to PDF conversion requires backend or third-party API.');
        break;
      case 'excel':
        alert('Excel to PDF conversion requires backend or third-party API.');
        break;
      case 'ppt':
        alert('PowerPoint to PDF conversion requires backend or third-party API.');
        break;
      case 'html':
        alert('HTML to PDF conversion requires backend or third-party API.');
        break;
      default:
        break;
    }
  };

  // Handlers for "Convert from PDF"
  const handleFromTypeChange = (type) => {
    setSelectedFromType(type);
    setPdfFile(null);
  };

  const handlePdfFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPdfFile(e.target.files[0]);
    }
  };

  const handleFromConvert = () => {
    if (!pdfFile) return;
    switch (selectedFromType) {
      case 'pdf-word':
        alert('PDF to Word conversion requires backend or third-party API.');
        break;
      case 'pdf-excel':
        alert('PDF to Excel conversion requires backend or third-party API.');
        break;
      case 'pdf-ppt':
        alert('PDF to PowerPoint conversion requires backend or third-party API.');
        break;
      case 'pdf-image':
        alert('PDF to Image conversion requires backend or third-party API.');
        break;
      case 'pdf-pdfa':
        alert('PDF to PDF/A conversion requires backend or third-party API.');
        break;
      default:
        break;
    }
  };

  // Button styles
  const btnStyles = {
    word: { background: '#1976d2', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    excel: { background: '#388e3c', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    ppt: { background: '#d84315', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    image: { background: '#6d4c41', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    html: { background: '#fbc02d', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    pdfWord: { background: '#0288d1', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    pdfExcel: { background: '#43a047', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    pdfPpt: { background: '#e64a19', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    pdfImage: { background: '#8d6e63', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' },
    pdfA: { background: '#fbc02d', color: '#fff', margin: '5px', border: 'none', padding: '10px 18px', borderRadius: '5px', cursor: 'pointer' }
  };

  // Header and Footer styles
  const headerStyle = {
    background: '#1976d2',
    color: '#fff',
    padding: '20px 0',
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
  };

  const footerStyle = {
    background: '#1976d2',
    color: '#fff',
    padding: '15px 0',
    textAlign: 'center',
    fontSize: '1rem',
    left: 0,
    bottom: 0,
    width: '100%',
    letterSpacing: '1px'
  };

  return (
    <>
      <header style={headerStyle}>
        PDF Converter
      </header>
      <div className="App" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '96%', margin: '40px auto 80px auto', fontFamily: 'Arial, sans-serif' }}>
        {/* Convert to PDF Section */}
        <section style={{ width: '45%', background: '#f5f5f5', padding: '30px 20px', borderRadius: '10px',  boxShadow: '0 2px 8px #eee' }}>
          <h2 style={{ color: '#1976d2', marginBottom: '10px' }}>Convert to PDF</h2>
          <p style={{ color: '#555', marginBottom: '20px' }}>Transform your files into PDF format</p>
          <div style={{ marginBottom: '20px', display: 'flex', flexWrap: 'wrap' }}>
            <button style={btnStyles.word} onClick={() => handleTypeChange('word')}>Word to PDF</button>
            <button style={btnStyles.excel} onClick={() => handleTypeChange('excel')}>Excel to PDF</button>
            <button style={btnStyles.ppt} onClick={() => handleTypeChange('ppt')}>PowerPoint to PDF</button>
            <button style={btnStyles.image} onClick={() => handleTypeChange('image')}>Image to PDF</button>
            <button style={btnStyles.html} onClick={() => handleTypeChange('html')}>HTML to PDF</button>
          </div>
          {selectedType && (
            <div style={{ marginTop: '10px' }}>
              <input
                type="file"
                accept={
                  selectedType === 'word'
                    ? '.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                    : selectedType === 'excel'
                    ? '.xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                    : selectedType === 'ppt'
                    ? '.ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation'
                    : selectedType === 'image'
                    ? 'image/*'
                    : selectedType === 'html'
                    ? '.html,text/html'
                    : '*'
                }
                onChange={handleFileChange}
                style={{ marginBottom: '10px' }}
              />
              {selectedType === 'image' && image && (
                <div>
                  <img src={image} alt="Preview" style={{ maxWidth: '300px', margin: '20px 0', borderRadius: '8px', boxShadow: '0 2px 8px #ccc' }} />
                </div>
              )}
              <br />
              <button style={{ ...btnStyles.word, background: '#1976d2', marginTop: '10px' }} onClick={handleConvert}>Convert to PDF</button>
            </div>
          )}
        </section>

        {/* Convert from PDF Section */}
        <section style={{ width: '45%', background: '#f5f5f5', padding: '30px 20px', borderRadius: '10px', boxShadow: '0 2px 8px #eee' }}>
          <h2 style={{ color: '#0288d1', marginBottom: '10px' }}>Convert from PDF</h2>
          <p style={{ color: '#555', marginBottom: '20px' }}>Extract and convert PDF content to other formats</p>
          <div style={{ marginBottom: '20px', display: 'flex', flexWrap: 'wrap' }}>
            <button style={btnStyles.pdfWord} onClick={() => handleFromTypeChange('pdf-word')}>PDF to Word</button>
            <button style={btnStyles.pdfExcel} onClick={() => handleFromTypeChange('pdf-excel')}>PDF to Excel</button>
            <button style={btnStyles.pdfPpt} onClick={() => handleFromTypeChange('pdf-ppt')}>PDF to PowerPoint</button>
            <button style={btnStyles.pdfImage} onClick={() => handleFromTypeChange('pdf-image')}>PDF to Image</button>
            <button style={btnStyles.pdfA} onClick={() => handleFromTypeChange('pdf-pdfa')}>PDF to PDF/A</button>
          </div>
          {selectedFromType && (
            <div style={{ marginTop: '10px' }}>
              <input
                type="file"
                accept="application/pdf"
                onChange={handlePdfFileChange}
                style={{ marginBottom: '10px' }}
              />
              <br />
              <button style={{ ...btnStyles.pdfWord, background: '#0288d1', marginTop: '10px' }} onClick={handleFromConvert}>Convert from PDF</button>
            </div>
          )}
        </section>
      </div>
      <footer style={footerStyle}>
        &copy; {new Date().getFullYear()} PDF Converter. All rights reserved.
      </footer>
    </>
  );
}

export default App;