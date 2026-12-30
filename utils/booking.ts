import React from 'react';
import type { BookingRecord } from '../types';

export const MY_MSSV = '0024419359';

// Mã đặt phòng gồm MSSV + giờ/phút/giây hiện tại => mỗi lần đặt là khác nhau
export function createBookingCode(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const time = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  return `HS-${MY_MSSV}-${time}`;
}

// Chia sẻ danh sách phòng đã đặt giữa BookingScreen và tab "Đã đặt"
export const BookingsContext = React.createContext<{
  bookings: BookingRecord[];
  addBooking: (record: BookingRecord) => void;
}>({
  bookings: [],
  addBooking: () => {},
});
