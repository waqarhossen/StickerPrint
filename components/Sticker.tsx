
import React from 'react';
import { StickerProps } from '../types';

const Sticker: React.FC<StickerProps> = ({ data, columnCount }) => {
  const nameSize = columnCount >= 5 ? 'text-[11px]' : 'text-[13px]';
  const labelSize = columnCount >= 5 ? 'text-[9px]' : 'text-[11px]';
  const priceSize = columnCount >= 5 ? 'text-[14px]' : 'text-[16px]';

  return (
    <div className="border border-black p-3 flex flex-col justify-center h-32 overflow-hidden bg-white text-black">
      {/* Label Header */}
      {data.productName && (
        <div className={`font-bold border-b border-black pb-1 mb-2 truncate uppercase ${nameSize} tracking-normal text-center`}>
          {data.productName}
        </div>
      )}
      
      {/* Label Details */}
      <div className={`grid grid-cols-1 gap-1 ${labelSize}`}>
        <div className="flex justify-between items-center">
          <span className="font-normal opacity-80 whitespace-nowrap mr-2 uppercase">Packing Date :</span>
          <span className="font-bold">{data.packingDate || '---'}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-normal opacity-80 whitespace-nowrap mr-2 uppercase">Expire Date :</span>
          <span className="font-bold">{data.expireDate || '---'}</span>
        </div>
        
        {/* Price Tag */}
        <div className="flex justify-between items-center mt-2 pt-1 border-t border-dotted border-black">
          <span className="font-bold uppercase">MRP :</span>
          <span className={`font-black ${priceSize}`}>৳ {data.mrp || '0'}</span>
        </div>
      </div>
    </div>
  );
};

export default Sticker;
