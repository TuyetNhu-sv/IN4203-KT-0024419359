# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: La Thị Tuyết Như
- MSSV: 0024419359
- Lớp: ĐHCNTT24E-IT

## Phần 1. Chức năng đã làm

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng | chạy được |
| 2 | Thẻ homestay | chạy được |
| 3 | Danh sách | chạy được |
| 4 | Tìm kiếm | chạy được |
| 5 | Chi tiết | chạy được |
| 6 | Đặt phòng | chạy được | 
| 7 | Xác nhận | chạy được|
| 8 | Cơ chế | chạy được |


## Phần 2. Ý tưởng của em

- Tên chức năng: Mã đặt phòng mang MSSV + thời điểm đặt, kèm thông báo đặt phòng thành công.
- Giúp ai, trong việc gì: Giúp khách có một mã đặt phòng riêng để đối chiếu khi nhận phòng, đồng thời nhìn lại ngay đầy đủ thông tin vừa gửi (homestay, họ tên, số điện thoại, ăn sáng) thay vì chỉ quay về danh sách.
- Dùng kiến thức của bài nào: Bài xử lý form/validate và `Modal` (bài 8, 9); `useState` lưu `bookingCode`; hàm `new Date()` và `String(n).padStart(2, '0')` để tạo chuỗi mã; dùng lại hằng `MY_MSSV` từ `utils/booking.ts` (cũng là nguồn của tiêu đề màn hình trong `App.tsx`). Không cài thêm thư viện.
- Cách dùng thử (mở màn hình nào, chạm vào đâu): Màn hình Chi tiết → chạm `Đặt phòng` → nhập họ tên, số điện thoại, tick `Có ăn sáng` → chạm `Xác nhận đặt phòng` → trong hộp «Thông tin đặt phòng» chạm `Đồng ý` → hộp «Đặt phòng thành công!» hiện mã dạng `HS-0024419359-184205` cùng toàn bộ thông tin → chạm `Về danh sách` quay về Home. Chạm `Hủy` ở bước trước thì giữ nguyên dữ liệu đã nhập.

> Thanh điều hướng dưới đáy (`components/BottomBar.tsx`) có 3 tab: **Danh sách**, **♥ Yêu thích (n)** và **Đã đặt (n)**. Khi bấm `Đồng ý`, `BookingScreen.tsx` gọi `addBooking()` qua `BookingsContext` (`utils/booking.ts`) nên phòng vừa đặt xuất hiện ngay trong `screens/BookingsScreen.tsx` (mã, tên homestay, họ tên, SĐT, ăn sáng, giá). Các thẻ ♥ được lưu chung qua `FavoritesContext` (`utils/favorites.ts`), nên `screens/FavoritesScreen.tsx` hiện đúng các homestay đã nhấn giữ ở Danh sách (nhấn giữ lại trong tab Yêu thích để bỏ ♥). Thanh chỉ hiện ở 3 tab chính, ẩn trên màn hình Chi tiết/Đặt phòng; có `paddingBottom` theo `insets.bottom` nên không vướng thanh home Android.


