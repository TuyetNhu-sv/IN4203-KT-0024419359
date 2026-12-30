export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
}

export interface BookingRecord {
  code: string;
  homestayName: string;
  price: number;
  fullName: string;
  phone: string;
  breakfast: boolean;
}

// Screens of the app and the params each one receives
export type RootStackParamList = {
  Home: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
  Bookings: undefined;
  Favorites: undefined;
};
