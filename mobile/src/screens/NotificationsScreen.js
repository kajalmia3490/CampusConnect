import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Modal, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const NotificationsScreen = ({ onNavigateService }) => {
  const { refreshUnread } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [prefModalVisible, setPrefModalVisible] = useState(false);
  const [prefs, setPrefs] = useState({
    notices: true,
    assignments: true,
    complaints: true,
    events: true,
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.getNotifications();
      if (res.success) {
        setNotifications(res.notifications || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (n) => {
    try {
      await api.markNotificationRead(n.notification_id);
      fetchNotifications();
      refreshUnread();
    } catch (e) {
      console.error(e);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsRead();
      fetchNotifications();
      refreshUnread();
    } catch (e) {
      console.error(e);
    }
  };

  const handleNotificationPress = async (n) => {
    if (!n.is_read) {
      await handleMarkRead(n);
    }
    if (onNavigateService) {
      const routeMap = {
        Notice: 'notices',
        Assignment: 'assignments',
        Complaint: 'complaints',
        Material: 'materials',
        Event: 'events',
      };
      if (routeMap[n.type]) {
        onNavigateService(routeMap[n.type]);
      }
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Notice':
        return { name: 'alert-circle-outline', color: '#DC2626', bg: '#FEE2E2' };
      case 'Assignment':
        return { name: 'checkbox-outline', color: '#D97706', bg: '#FEF3C7' };
      case 'Complaint':
        return { name: 'construct-outline', color: '#2563EB', bg: '#EFF6FF' };
      case 'Event':
        return { name: 'sparkles-outline', color: '#7C3AED', bg: '#F5F3FF' };
      default:
        return { name: 'notifications-outline', color: '#059669', bg: '#D1FAE5' };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Notification Center</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {notifications.some(n => !n.is_read) && (
            <TouchableOpacity style={styles.readAllBtn} onPress={handleMarkAllRead}>
              <Text style={styles.readAllText}>Mark all read</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={() => setPrefModalVisible(true)} style={{ padding: 6 }}>
            <Ionicons name="options-outline" size={20} color={COLORS.primaryDark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {loading ? (
          <ActivityIndicator color={COLORS.primary} style={{ marginTop: 40 }} />
        ) : notifications.filter((n) => {
          const map = { Notice: 'notices', Assignment: 'assignments', Complaint: 'complaints', Event: 'events' };
          const key = map[n.type];
          return !key || prefs[key];
        }).length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.emptyTitle}>You're all caught up!</Text>
            <Text style={styles.emptySub}>No matching notifications at this time.</Text>
          </View>
        ) : (
          notifications
            .filter((n) => {
              const map = { Notice: 'notices', Assignment: 'assignments', Complaint: 'complaints', Event: 'events' };
              const key = map[n.type];
              return !key || prefs[key];
            })
            .map((n) => {
            const iconConfig = getTypeIcon(n.type);

            return (
              <TouchableOpacity
                key={n.notification_id}
                style={[styles.card, !n.is_read && styles.unreadCard]}
                onPress={() => handleNotificationPress(n)}
                activeOpacity={0.8}
              >
                <View style={styles.iconCircle}>
                  <Ionicons name={iconConfig.name} size={22} color={iconConfig.color} />
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <Text style={[styles.cardTitle, !n.is_read && styles.unreadTitle]}>{n.title}</Text>
                    {!n.is_read && <View style={styles.unreadDot} />}
                  </View>
                  <Text style={styles.cardMessage}>{n.message}</Text>
                  <Text style={styles.cardTime}>
                    {new Date(n.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Notification Preferences Modal */}
      <Modal visible={prefModalVisible} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: COLORS.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.primaryDark }}>Notification Preferences</Text>
              <TouchableOpacity onPress={() => setPrefModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
            {[
              { key: 'notices', label: 'Official Campus Notices' },
              { key: 'assignments', label: 'Assignments & Grading' },
              { key: 'complaints', label: 'Complaint Status Updates' },
              { key: 'events', label: 'Campus Events & Seminars' },
            ].map((item) => (
              <View key={item.key} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.textPrimary }}>{item.label}</Text>
                <Switch
                  value={prefs[item.key]}
                  onValueChange={(val) => setPrefs((p) => ({ ...p, [item.key]: val }))}
                  trackColor={{ true: COLORS.primary, false: '#CBD5E1' }}
                />
              </View>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  headerSub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  readAllBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
  },
  readAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    padding: 14,
    marginBottom: 0,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  unreadCard: {
    borderColor: '#BFDBFE',
    backgroundColor: '#F8FAFC',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 0,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    flex: 1,
  },
  unreadTitle: {
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primaryLight,
    marginLeft: 6,
  },
  cardMessage: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 6,
  },
  cardTime: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginTop: 10,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
  },
});
