export interface ServiceItem {
  title: string;
  description: string;
  price: string;
  isEngine?: boolean;
  isElectric?: boolean;
}

export interface VehicleDetail {
  icon: string;
  name: string;
  description: string;
  services: ServiceItem[];
}

export interface VehicleData {
  [key: string]: VehicleDetail;
}

export type CategoryType = 'honda' | 'engine' | 'electric' | 'scooty';

export interface BookingForm {
  name: string;
  phone: string;
  bikeModel: string;
  serviceType: string;
  message: string;
}