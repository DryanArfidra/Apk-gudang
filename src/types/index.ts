
export type StockStatus = 'READY' | 'INCOMING';

export interface ContainerStock {
  containerName: string;
  code: string;
  description: string;
  qty: number;
}

export interface ContainerGroup {
  name: string;
  items: ContainerStock[];
  totalQty: number;
  status: StockStatus;
}

export interface Testimonial {
  id: string;
  code: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  caption: string;
  date?: string;
  featured: boolean;
}
