
import React, { useState, useCallback } from 'react';
import { StickerData } from './types';
import Sticker from './components/Sticker';

const App: React.FC = () => {
  const [formData, setFormData] = useState<StickerData>({
    productName: '',
    packingDate: '',
    expireDate: '',
    mrp: '',
    quantity: 12,
    columns: 4,
    gap: 4,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'quantity' || name === 'columns' || name === 'gap') ? parseInt(value) || 0 : value
    }));
  };

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const stickers = Array.from({ length: Math.max(0, formData.quantity) });

  const gridColsClass = {
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  }[formData.columns as 3 | 4 | 5] || 'grid-cols-4';

  const gridStyle = {
    gap: `${formData.gap}px`,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f2f5] text-[rgba(0,0,0,0.85)] font-sans antialiased">
      {/* Ant Design Light Header */}
      <header className="no-print bg-white border-b border-[#f0f0f0] px-4 h-[64px] flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1890ff] rounded-[2px] flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 1024 1024" className="w-5 h-5 text-white fill-current">
              <path d="M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474c-6.1-7.7-15.3-12.2-25.1-12.2H112c-6.7 0-10.4 7.7-6.3 12.9l273.9 347c12.8 16.2 37.4 16.2 50.3 0l488.4-618.9c4.1-5.1.4-12.8-6.3-12.8z"/>
            </svg>
          </div>
          <h1 className="text-[18px] font-semibold text-[rgba(0,0,0,0.85)]">Sticker Printing System</h1>
        </div>
        
        <button 
          onClick={handlePrint}
          className="bg-[#1890ff] hover:bg-[#40a9ff] active:bg-[#096dd9] text-white h-[32px] px-[15px] rounded-[2px] transition-all duration-300 flex items-center gap-2 text-[14px] font-normal shadow-sm"
        >
          <svg viewBox="64 64 896 896" className="w-4 h-4 fill-current">
            <path d="M820 436h-40c-4.4 0-8 3.6-8 8v40c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-40c0-4.4-3.6-8-8-8zm32-260H172c-4.4 0-8 3.6-8 8v131c0 4.4 3.6 8 8 8h680c4.4 0 8-3.6 8-8V184c0-4.4-3.6-8-8-8zm0 544H172c-4.4 0-8 3.6-8 8v131c0 4.4 3.6 8 8 8h680c4.4 0 8-3.6 8-8V728c0-4.4-3.6-8-8-8zM442 432H202c-4.4 0-8 3.6-8 8v184c0 4.4 3.6 8 8 8h240c4.4 0 8-3.6 8-8V440c0-4.4-3.6-8-8-8z"/>
          </svg>
          Print Labels
        </button>
      </header>

      <div className="flex-grow flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
        {/* Ant Design White Sider */}
        <aside className="no-print w-full md:w-[320px] bg-white border-r border-[#f0f0f0] p-6 flex-shrink-0 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <h2 className="text-[14px] font-medium border-b border-[#f0f0f0] pb-3 mb-4">Label Configuration</h2>
            
            <div className="space-y-4">
              <div className="form-item">
                <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)] after:content-[':'] after:ml-0.5">Product Name</label>
                <input 
                  type="text" 
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="Enter product title"
                  className="w-full h-[32px] px-[11px] py-[4px] border border-[#d9d9d9] rounded-[2px] transition-all hover:border-[#40a9ff] focus:border-[#40a9ff] focus:ring-2 focus:ring-[#e6f7ff] outline-none text-[14px] bg-white text-[rgba(0,0,0,0.85)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">Packing Date</label>
                  <input 
                    type="date" 
                    name="packingDate"
                    value={formData.packingDate}
                    onChange={handleChange}
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] bg-white text-[rgba(0,0,0,0.85)]"
                  />
                </div>
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">Expire Date</label>
                  <input 
                    type="date" 
                    name="expireDate"
                    value={formData.expireDate}
                    onChange={handleChange}
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] bg-white text-[rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">MRP (৳)</label>
                  <input 
                    type="text" 
                    name="mrp"
                    value={formData.mrp}
                    onChange={handleChange}
                    placeholder="Price"
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] font-medium bg-white text-[rgba(0,0,0,0.85)]"
                  />
                </div>
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">Layout (Cols)</label>
                  <select 
                    name="columns"
                    value={formData.columns}
                    onChange={handleChange}
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] bg-white cursor-pointer text-[rgba(0,0,0,0.85)]"
                  >
                    <option value={3}>3 Columns</option>
                    <option value={4}>4 Columns</option>
                    <option value={5}>5 Columns</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">Copy Quantity</label>
                  <input 
                    type="number" 
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] bg-white text-[rgba(0,0,0,0.85)]"
                  />
                </div>
                <div className="form-item">
                  <label className="block text-[14px] mb-[8px] text-[rgba(0,0,0,0.85)]">Gutter (Gap)</label>
                  <input 
                    type="number" 
                    name="gap"
                    min="0"
                    value={formData.gap}
                    onChange={handleChange}
                    className="w-full h-[32px] px-[11px] border border-[#d9d9d9] rounded-[2px] hover:border-[#40a9ff] focus:border-[#40a9ff] outline-none text-[14px] bg-white text-[rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#f0f0f0]">
            <div className="text-[12px] text-gray-500 font-medium">
              Developed with ❤️ by <a href="https://waqarh.com" target="_blank" rel="noopener noreferrer" className="text-[#1890ff] hover:underline font-semibold">Waqar H.</a>
            </div>
          </div>
        </aside>

        {/* Content Area - Light Theme */}
        <main className="flex-grow p-8 flex flex-col items-center overflow-auto no-print bg-[#f0f2f5]">
          <div className="mb-4 text-[14px] text-gray-400 font-medium">
            A4 Document Preview • Standard 10mm Print Margins Applied
          </div>
          <div className="a4-preview shadow-lg">
            <div className={`grid ${gridColsClass}`} style={gridStyle}>
              {stickers.map((_, idx) => (
                <Sticker key={idx} data={formData} columnCount={formData.columns} />
              ))}
            </div>
          </div>
        </main>

        {/* Print only view */}
        <div className="hidden print:block">
          <div className="print-area">
            <div className={`grid ${gridColsClass}`} style={gridStyle}>
              {stickers.map((_, idx) => (
                <Sticker key={idx} data={formData} columnCount={formData.columns} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
