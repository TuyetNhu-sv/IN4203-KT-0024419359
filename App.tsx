import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import BookingScreen from './screens/BookingScreen';
import BookingsScreen from './screens/BookingsScreen';
import BottomBar from './components/BottomBar';
import { BookingsContext, MY_MSSV } from './utils/booking';
import type { BookingRecord, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const navRef = createNavigationContainerRef<RootStackParamList>();

export default function App() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [routeName, setRouteName] = useState<string>('Home');
  const tab = routeName === 'Bookings' ? 'bookings' : 'home';
  const showBar = routeName === 'Home' || routeName === 'Bookings';

  const addBooking = (record: BookingRecord) => {
    setBookings((prev) => [...prev, record]);
  };

  const selectTab = (next: 'home' | 'bookings') => {
    if (!navRef.isReady()) return;
    navRef.navigate(next === 'home' ? 'Home' : 'Bookings');
  };

  return (
    <BookingsContext.Provider value={{ bookings, addBooking }}>
      <SafeAreaProvider>
        <NavigationContainer
          ref={navRef}
          onStateChange={() => {
            const name = navRef.getCurrentRoute()?.name;
            if (name) setRouteName(name);
          }}
        >
          <View style={styles.root}>
            <View style={styles.content}>
              <Stack.Navigator>
                <Stack.Screen
                  name="Home"
                  component={HomeScreen}
                  options={{ title: `Homestay - ${MY_MSSV}` }}
                />
                <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
                <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt phòng' }} />
                <Stack.Screen name="Bookings" component={BookingsScreen} options={{ title: 'Phòng đã đặt' }} />
              </Stack.Navigator>
            </View>
            {showBar && (
              <BottomBar active={tab} bookingCount={bookings.length} onSelect={selectTab} />
            )}
          </View>
        </NavigationContainer>
      </SafeAreaProvider>
    </BookingsContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
});
