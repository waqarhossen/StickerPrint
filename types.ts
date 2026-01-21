
export interface StickerData {
  productName: string;
  packingDate: string;
  expireDate: string;
  mrp: string;
  quantity: number;
  columns: number;
  gap: number; // Space between stickers in pixels/mm
}

export interface StickerProps {
  data: Omit<StickerData, 'quantity' | 'columns' | 'gap'>;
  columnCount: number;
}
