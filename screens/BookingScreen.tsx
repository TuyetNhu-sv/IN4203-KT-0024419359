import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, space } from '../theme';
import { BookingsContext, createBookingCode } from '../utils/booking';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { addBooking } = useContext(BookingsContext);
  const { homestay } = route.params;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const handledBack = useRef(false);

  const nameError = fullName.trim().length === 0 ? 'Họ tên không được trống' : '';
  const phoneError = !/^0\d{9}$/.test(phone.trim())
    ? 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0'
    : '';

  const isValid = !nameError && !phoneError;

  const goHome = useCallback(() => {
    handledBack.current = true;
    setBookingCode(null);
    setShowConfirm(false);
    navigation.popToTop();
  }, [navigation]);

  const handleConfirm = () => {
    const code = createBookingCode();
    addBooking({
      code,
      homestayName: homestay.name,
      price: homestay.price,
      fullName: fullName.trim(),
      phone: phone.trim(),
      breakfast,
    });
    setBookingCode(code);
    setShowConfirm(false);
  };

  // Chặn mọi kiểu Back (mũi tên header, phím Back Android, vuốt) sau khi đặt thành công
  // để luôn về thẳng danh sách, không lùi lại màn hình Chi tiết và không thêm mũi tên thứ 2.
  useEffect(() => {
    handledBack.current = false;
    if (!bookingCode) return;
    return navigation.addListener('beforeRemove', (e) => {
      if (handledBack.current) return;
      e.preventDefault();
      goHome();
    });
  }, [bookingCode, goHome, navigation]);

  const handleBookingRequest = () => {
    setHasSubmitted(true);
    if (isValid) {
      setShowConfirm(true);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: insets.bottom + space.md },
      ]}
    >
      <Text style={styles.subtitle}>{homestay.name}</Text>
      <Text style={styles.price}>{homestay.price.toLocaleString('vi-VN')} đ / đêm</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Họ tên</Text>
        <TextInput
          style={[styles.input, hasSubmitted && nameError ? styles.inputError : null]}
          placeholder="Nhập họ tên"
          placeholderTextColor={colors.mute}
          value={fullName}
          onChangeText={setFullName}
        />
        {hasSubmitted && !!nameError && <Text style={styles.error}>{nameError}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Số điện thoại</Text>
        <TextInput
          style={[styles.input, hasSubmitted && phoneError ? styles.inputError : null]}
          placeholder="Ví dụ: 0901234567"
          placeholderTextColor={colors.mute}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={10}
        />
        {hasSubmitted && !!phoneError && <Text style={styles.error}>{phoneError}</Text>}
      </View>

      <Pressable style={styles.checkRow} onPress={() => setBreakfast(!breakfast)}>
        <View style={[styles.checkbox, breakfast && styles.checkboxOn]}>
          {breakfast && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.checkLabel}>Có ăn sáng</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={handleBookingRequest}
      >
        <Text style={styles.buttonText}>Xác nhận đặt phòng</Text>
      </Pressable>

      <Modal visible={showConfirm} transparent animationType="fade">
        <View style={[styles.overlay, { paddingBottom: insets.bottom + space.lg }]}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Thông tin đặt phòng</Text>
            <Text style={styles.dialogLine}>Homestay: {homestay.name}</Text>
            <Text style={styles.dialogLine}>Họ tên: {fullName.trim()}</Text>
            <Text style={styles.dialogLine}>Số điện thoại: {phone.trim()}</Text>
            <Text style={styles.dialogLine}>Có ăn sáng: {breakfast ? 'Có' : 'Không'}</Text>

            <View style={styles.dialogActions}>
              <Pressable style={styles.cancelBtn} onPress={() => setShowConfirm(false)}>
                <Text style={styles.cancelText}>Hủy</Text>
              </Pressable>
              <Pressable style={styles.okBtn} onPress={handleConfirm}>
                <Text style={styles.okText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Thông báo đặt phòng thành công kèm mã mang MSSV + thời điểm */}
      <Modal visible={bookingCode !== null} transparent animationType="fade">
        <View style={[styles.overlay, { paddingBottom: insets.bottom + space.lg }]}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Đặt phòng thành công!</Text>
            <View style={styles.codeBox}>
              <Text style={styles.codeLabel}>Mã đặt phòng</Text>
              <Text style={styles.codeText}>{bookingCode}</Text>
            </View>
            <Text style={styles.dialogLine}>Homestay: {homestay.name}</Text>
            <Text style={styles.dialogLine}>Họ tên: {fullName.trim()}</Text>
            <Text style={styles.dialogLine}>Số điện thoại: {phone.trim()}</Text>
            <Text style={styles.dialogLine}>Có ăn sáng: {breakfast ? 'Có' : 'Không'}</Text>

            <Pressable style={styles.doneBtn} onPress={goHome}>
              <Text style={styles.okText}>Về danh sách</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: space.md,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  subtitle: { color: colors.mute, fontSize: 14, fontWeight: '600' },
  price: { color: colors.brand, fontSize: 18, fontWeight: '700' },
  field: { gap: 6 },
  label: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    paddingHorizontal: space.md,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
  },
  inputError: { borderColor: colors.accent },
  error: { color: colors.accent, fontSize: 12 },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: space.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: colors.brand },
  checkMark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  checkLabel: { color: colors.ink, fontSize: 15 },
  button: {
    backgroundColor: colors.brand,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: space.md,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
  },
  dialog: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.sm,
  },
  dialogTitle: { color: colors.ink, fontSize: 18, fontWeight: '700', marginBottom: 4 },
  codeBox: {
    backgroundColor: '#e8f2ff',
    borderRadius: 12,
    padding: space.md,
    gap: 4,
  },
  codeLabel: { color: colors.mute, fontSize: 12 },
  codeText: { color: colors.brand, fontSize: 16, fontWeight: '700' },
  dialogLine: { color: colors.ink, fontSize: 14 },
  dialogActions: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#f2f2f7',
  },
  cancelText: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  okBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.brand,
  },
  doneBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.brand,
    marginTop: space.sm,
  },
  okText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
