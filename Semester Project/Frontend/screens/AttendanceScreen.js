
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  white: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  placeholder: '#8C959F',
  green: '#1F883D',
  greenLight: '#DAFBE1',
  red: '#CF222E',
  redLight: '#FFEBE9',
  blue: '#0969DA',
  blueLight: '#DDF4FF',
  orange: '#BF8700',
  orangeLight: '#FFF8C5',
};

export default function AttendanceScreen({ route }) {
  // Admin detail screen se employeeId aur isAdminView bhejta hai
  const { employeeId, isAdminView } = route.params || {};

  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [todayStatus, setTodayStatus] = useState(null);
  const [historyLoading, setHistoryLoading] = useState(true);

  // History fetch karne ka function
  const fetchHistory = async () => {
    setHistoryLoading(true);
    try {
      // Agar Admin hai toh specific employee ki history, warna apni
      const url = isAdminView
        ? `/employees/${employeeId}/attendance`
        : '/employees/attendance/history';

      const response = await api.get(url);
      setHistory(response.data);

      const today = new Date().setHours(0, 0, 0, 0);
      const todayRecord = response.data.find(
        item => new Date(item.date).setHours(0, 0, 0, 0) === today
      );

      if (todayRecord) setTodayStatus(todayRecord.status);

    } catch (error) {
      console.log("History Error:", error);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Attendance mark karne ka function (Sirf Employee ke liye)
  const markAttendance = async (status) => {
    if (isAdminView) return;

    if (todayStatus) {
      Alert.alert("Info", "Aaj ki attendance pehle hi mark hai!");
      return;
    }

    setLoading(true);
    try {
      let { status: permissionStatus } =
        await Location.requestForegroundPermissionsAsync();

      if (permissionStatus !== 'granted') {
        Alert.alert("Permission Denied", "Location permission zaroori hai.");
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      await api.post('/employees/attendance/mark', {
        status: status,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address: 'Asli GPS Location'
      });

      Alert.alert("Success", `Attendance marked as ${status}!`);
      setTodayStatus(status);
      fetchHistory();

    } catch (error) {
      const msg =
        error.response?.data?.message || "Attendance mark nahi ho saki.";

      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  // Google Maps mein location kholne ka function
  const openMap = (lat, lng) => {
    if (!lat || !lng) {
      Alert.alert("Info", "Is attendance ki location record nahi hui.");
      return;
    }

    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    Linking.openURL(url);
  };

  const getStatusStyle = (status) => {
    if (status === 'present') {
      return {
        tag: styles.presentTag,
        text: styles.presentText,
      };
    }

    if (status === 'leave') {
      return {
        tag: styles.leaveTag,
        text: styles.leaveText,
      };
    }

    return {
      tag: styles.absentTag,
      text: styles.absentText,
    };
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Attendance</Text>

        <Text style={styles.locationText}>
          {isAdminView
            ? 'Employee Attendance History'
            : 'GPS Location Active'}
        </Text>

        {!isAdminView && (
          <View style={styles.gpsBadge}>
            <View style={styles.gpsDot} />
            <Text style={styles.gpsText}>GPS ready</Text>
          </View>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Mark Attendance Buttons (Sirf Employee ke liye) */}
        {!isAdminView && (
          <View>
            <Text style={styles.sectionTitle}>Mark today</Text>

            <View style={styles.markCard}>
              <Text style={styles.cardDescription}>
                Select your attendance status for today.
              </Text>

              <View style={styles.buttonRow}>
                {['present', 'absent', 'leave'].map((status) => {
                  const isActive = todayStatus === status;
                  const label =
                    status.charAt(0).toUpperCase() + status.slice(1);

                  return (
                    <TouchableOpacity
                      key={status}
                      style={[
                        styles.markBtn,
                        isActive && styles.activeBtn,
                      ]}
                      onPress={() => markAttendance(status)}
                      disabled={loading}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.markBtnText,
                          isActive && styles.activeBtnText,
                        ]}
                      >
                        {label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {todayStatus && (
                <View style={styles.markedMessage}>
                  <Text style={styles.markedMessageText}>
                    Today's attendance has already been marked.
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {loading && (
          <ActivityIndicator
            size="large"
            color={COLORS.green}
            style={styles.loadingIndicator}
          />
        )}

        {/* History Section */}
        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>Attendance history</Text>
          {!historyLoading && (
            <Text style={styles.recordCount}>
              {history.length} records
            </Text>
          )}
        </View>

        {historyLoading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.green}
            style={styles.historyLoader}
          />
        ) : history.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No attendance records</Text>
            <Text style={styles.emptyText}>
              Abhi tak koi attendance nahi hai.
            </Text>
          </View>
        ) : (
          history.map((item, index) => {
            const dateObj = new Date(item.date);
            const dateStr = dateObj.toLocaleDateString('en-GB', {
              weekday: 'short',
              day: '2-digit',
              month: 'short'
            });

            const statusStyle = getStatusStyle(item.status);

            return (
              <View key={index} style={styles.historyCard}>
                <View style={styles.historyRow}>
                  <View style={styles.dateContainer}>
                    <Text style={styles.historyDate}>{dateStr}</Text>
                    <Text style={styles.dateSubtext}>
                      Attendance record
                    </Text>
                  </View>

                  <View style={[styles.statusTag, statusStyle.tag]}>
                    <Text style={[styles.statusText, statusStyle.text]}>
                      {item.status.charAt(0).toUpperCase() +
                        item.status.slice(1)}
                    </Text>
                  </View>
                </View>

                {/* Map par location dekhne ka button */}
                {isAdminView &&
                  item.location &&
                  item.location.latitude && (
                    <TouchableOpacity
                      style={styles.locationBtn}
                      onPress={() =>
                        openMap(
                          item.location.latitude,
                          item.location.longitude
                        )
                      }
                      activeOpacity={0.7}
                    >
                      <Text style={styles.locationBtnText}>
                        View Location on Map
                      </Text>
                    </TouchableOpacity>
                  )}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
  },

  locationText: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 5,
  },

  gpsBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: COLORS.greenLight,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  gpsDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.green,
    marginRight: 7,
  },

  gpsText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '600',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },

  markCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
    marginBottom: 24,
  },

  cardDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    marginBottom: 16,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },

  markBtn: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeBtn: {
    backgroundColor: COLORS.green,
    borderColor: COLORS.green,
  },

  markBtnText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 14,
  },

  activeBtnText: {
    color: COLORS.white,
  },

  markedMessage: {
    marginTop: 14,
    padding: 10,
    backgroundColor: COLORS.greenLight,
    borderRadius: 6,
  },

  markedMessageText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '600',
  },

  loadingIndicator: {
    marginBottom: 20,
  },

  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  recordCount: {
    color: COLORS.secondary,
    fontSize: 12,
    marginBottom: 12,
  },

  historyLoader: {
    marginTop: 25,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 24,
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 6,
  },

  emptyText: {
    color: COLORS.secondary,
    fontSize: 13,
    textAlign: 'center',
  },

  historyCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
    marginBottom: 10,
  },

  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dateContainer: {
    flex: 1,
  },

  historyDate: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },

  dateSubtext: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 4,
  },

  statusTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  presentTag: {
    backgroundColor: COLORS.greenLight,
  },

  leaveTag: {
    backgroundColor: COLORS.blueLight,
  },

  absentTag: {
    backgroundColor: COLORS.redLight,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  presentText: {
    color: COLORS.green,
  },

  leaveText: {
    color: COLORS.blue,
  },

  absentText: {
    color: COLORS.red,
  },

  locationBtn: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  locationBtnText: {
    color: COLORS.blue,
    fontWeight: '600',
    fontSize: 13,
  },
});
