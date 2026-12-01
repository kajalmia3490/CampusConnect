import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../theme/theme';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';
import { api } from '../services/api';
import { StatusBadge } from '../components/StatusBadge';

export const HomeScreen = ({ onNavigateService, onOpenNotice, onOpenAssignment }) => {
  const { user, quickLogin, refreshUnread } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [todayDay, setTodayDay] = useState('');
  const [todayClasses, setTodayClasses] = useState([]);
  const [notices, setNotices] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [events, setEvents] = useState([]);

  const fetchDashboard = useCallback(async () => {
    try {
      const [routineRes, noticeRes, assignRes, eventRes] = await Promise.all([
        api.getTodayRoutines().catch(() => ({ success: false, routines: [] })),
        api.getNotices().catch(() => ({ success: false, notices: [] })),
        api.getAssignments({ upcoming_only: 'true' }).catch(() => ({ success: false, assignments: [] })),
        api.getEvents().catch(() => ({ success: false, events: [] })),
      ]);

      if (routineRes.success) {
        setTodayDay(routineRes.day || '');
        setTodayClasses(routineRes.routines || routineRes.classes || []);
      }
      if (noticeRes.success) setNotices((noticeRes.notices || []).slice(0, 3));
      if (assignRes.success) setAssignments((assignRes.assignments || []).slice(0, 3));
      if (eventRes.success) setEvents((eventRes.events || []).slice(0, 2));
      refreshUnread();
    } catch (e) {
      console.error('Dashboard fetch error:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [refreshUnread]);

  useEffect(() => {
    setLoading(true);
    fetchDashboard();
  }, [user?.user_id, fetchDashboard]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
  };

  const quickActions = [
    { id: 'routine', title: 'Routine', icon: 'calendar', color: '#2563EB', bg: '#EFF6FF' },
    { id: 'courses', title: 'Courses', icon: 'book', color: '#7C3AED', bg: '#F5F3FF' },
    { id: 'materials', title: 'Materials', icon: 'document-text', color: '#0891B2', bg: '#ECFEFF' },
    { id: 'complaints', title: 'Complaints', icon: 'construct', color: '#EA580C', bg: '#FFF7ED' },
    { id: 'lostfound', title: 'Lost & Found', icon: 'search', color: '#059669', bg: '#ECFDF5' },
    ...(user?.role === 'ADMIN'
      ? [{ id: 'admin', title: 'Admin Hub', icon: 'shield-checkmark', color: '#DC2626', bg: '#FEF2F2' }]
      : [{ id: 'events', title: 'Events', icon: 'sparkles', color: '#D97706', bg: '#FFFBEB' }]),
  ];

  const firstName = user?.full_name ? user.full_name.split(' ')[0] : 'Student';

  return (
    <View style={styles.container}>
      {/* Branded Header */}
      <View style={styles.headerBanner}>
        <View style={styles.headerTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.brandSub}>BUBT • CampusConnect</Text>
            <Text style={styles.greeting}>Hello, {firstName} 👋</Text>
            <Text style={styles.metaText}>
              {user?.department_code || 'BUBT'}
              {user?.role === 'STUDENT' ? ` • Sem ${user?.semester || 6} • Sec ${user?.section || '1'}` : ` • ${user?.university_id}`}
            </Text>
          </View>
          <StatusBadge label={user?.role} />
        </View>

        {/* Quick 1-Click Role Switcher Bar */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.roleBar}>
          {DEMO_ACCOUNTS.map((acc) => {
            const active = user?.role === acc.role;
            return (
              <TouchableOpacity
                key={acc.role}
                style={[styles.roleChip, active && styles.roleChipActive]}
                onPress={() => quickLogin(acc.id, acc.password)}
              >
                <Text style={[styles.roleChipText, active && styles.roleChipTextActive]}>
                  {acc.role}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          showsVerticalScrollIndicator={false}
        >
          {/* KPI Summary Strip - Flush grid divided by off-white borders */}
          <View style={styles.kpiRow}>
            <TouchableOpacity style={[styles.kpiCard, styles.kpiCardDivider]} onPress={() => onNavigateService('routine')}>
              <Text style={styles.kpiValue}>{todayClasses.length}</Text>
              <Text style={styles.kpiLabel}>Today Classes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.kpiCard, styles.kpiCardDivider]} onPress={() => (onOpenNotice ? onOpenNotice() : onNavigateService('notices'))}>
              <Text style={[styles.kpiValue, { color: '#D97706' }]}>{notices.length}</Text>
              <Text style={styles.kpiLabel}>Notices</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.kpiCard, styles.kpiCardDivider]} onPress={() => (onOpenAssignment ? onOpenAssignment() : onNavigateService('assignments'))}>
              <Text style={[styles.kpiValue, { color: '#7C3AED' }]}>{assignments.length}</Text>
              <Text style={styles.kpiLabel}>Due Tasks</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.kpiCard} onPress={() => onNavigateService('events')}>
              <Text style={[styles.kpiValue, { color: '#059669' }]}>{events.length}</Text>
              <Text style={styles.kpiLabel}>Events</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Actions Grid - Flush 3x2 grid divided by off-white borders */}
          <View style={styles.quickGrid}>
            {quickActions.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickItem}
                onPress={() => onNavigateService(item.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.quickIconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={styles.quickLabel} numberOfLines={1}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 1. Today's Classes */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Classes {todayDay ? `(${todayDay})` : ''}</Text>
            <TouchableOpacity onPress={() => onNavigateService('routine')}>
              <Text style={styles.seeAll}>Full Routine</Text>
            </TouchableOpacity>
          </View>

          {todayClasses.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="cafe-outline" size={22} color={COLORS.textMuted} />
              <Text style={styles.emptyCardText}>No classes scheduled for today.</Text>
            </View>
          ) : (
            todayClasses.map((cls) => (
              <TouchableOpacity
                key={cls.routine_id}
                style={styles.classCard}
                onPress={() => onNavigateService('routine')}
              >
                <View style={styles.timeBadge}>
                  <Text style={styles.timeText}>{cls.start_time}</Text>
                  <Text style={styles.timeSub}>{cls.end_time}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.courseCode}>{cls.course_code} • Room {cls.room_number}</Text>
                  <Text style={styles.cardTitle} numberOfLines={1}>{cls.course_title}</Text>
                  <Text style={styles.cardSub}>{cls.teacher_name}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}

          {/* 2. Latest Notices */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Latest Notices</Text>
            <TouchableOpacity onPress={() => (onOpenNotice ? onOpenNotice() : onNavigateService('notices'))}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {notices.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyCardText}>No active campus notices.</Text>
            </View>
          ) : (
            notices.map((n) => (
              <TouchableOpacity
                key={n.notice_id}
                style={styles.listCard}
                onPress={() => (onOpenNotice ? onOpenNotice() : onNavigateService('notices'))}
              >
                <View style={styles.cardTopRow}>
                  <View style={styles.tagPill}>
                    <Text style={styles.tagText}>{n.category}</Text>
                  </View>
                  <StatusBadge label={n.priority} />
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>{n.title}</Text>
                <Text style={styles.cardSub} numberOfLines={2}>{n.content}</Text>
              </TouchableOpacity>
            ))
          )}

          {/* 3. Upcoming Assignments */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Assignments</Text>
            <TouchableOpacity onPress={() => (onOpenAssignment ? onOpenAssignment() : onNavigateService('assignments'))}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {assignments.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyCardText}>No upcoming assignments due.</Text>
            </View>
          ) : (
            assignments.map((a) => (
              <TouchableOpacity
                key={a.assignment_id}
                style={styles.listCard}
                onPress={() => (onOpenAssignment ? onOpenAssignment() : onNavigateService('assignments'))}
              >
                <View style={styles.cardTopRow}>
                  <Text style={styles.courseCode}>{a.course_code}</Text>
                  <StatusBadge label={a.my_submission_status || 'Pending'} />
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>{a.title}</Text>
                <Text style={styles.cardSub}>
                  Due: {new Date(a.due_date).toLocaleDateString()} • Total Marks: {a.total_marks}
                </Text>
              </TouchableOpacity>
            ))
          )}

          {/* 4. Upcoming Campus Events */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity onPress={() => onNavigateService('events')}>
              <Text style={styles.seeAll}>Explore</Text>
            </TouchableOpacity>
          </View>

          {events.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyCardText}>No upcoming events right now.</Text>
            </View>
          ) : (
            events.map((ev) => (
              <TouchableOpacity
                key={ev.event_id}
                style={styles.listCard}
                onPress={() => onNavigateService('events')}
              >
                <View style={styles.cardTopRow}>
                  <Text style={styles.courseCode}>{ev.organizer}</Text>
                  <Text style={styles.eventDateText}>{new Date(ev.event_date).toLocaleDateString()}</Text>
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>{ev.title}</Text>
                <Text style={styles.cardSub}>
                  {ev.venue} • {ev.registered_count || 0}/{ev.capacity} registered
                </Text>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerBanner: {
    backgroundColor: '#1D3BB9',
    paddingTop: 18,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  headerTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandSub: { fontSize: 11, fontWeight: '700', color: '#BFDBFE', letterSpacing: 0.4 },
  greeting: { fontSize: 20, fontWeight: '800', color: '#FFFFFF', marginTop: 2 },
  metaText: { fontSize: 12, color: '#DBEAFE', marginTop: 2 },
  roleBar: { flexDirection: 'row', gap: 6, marginTop: 12 },
  roleChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  roleChipActive: { backgroundColor: '#FBBF24' },
  roleChipText: { fontSize: 10, fontWeight: '700', color: '#E0E7FF' },
  roleChipTextActive: { color: '#1E293B' },

  scrollContent: { padding: 14, paddingBottom: 24 },
  kpiRow: {
    flexDirection: 'row',
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: '#ECEFF4',
    borderRadius: 0,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    paddingVertical: 12,
    alignItems: 'center',
  },
  kpiCardDivider: {
    borderRightWidth: 1,
    borderRightColor: '#ECEFF4',
  },
  kpiValue: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  kpiLabel: { fontSize: 10, fontWeight: '600', color: COLORS.textMuted, marginTop: 2 },

  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: '#ECEFF4',
    borderRadius: 0,
  },
  quickItem: {
    width: '33.3333%',
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ECEFF4',
  },
  quickIconBox: {
    width: 36,
    height: 36,
    borderRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickLabel: { fontSize: 11, fontWeight: '700', color: COLORS.textPrimary },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: COLORS.primaryDark },
  seeAll: { fontSize: 12, fontWeight: '700', color: COLORS.primary },

  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#ECEFF4',
    marginBottom: 8,
  },
  emptyCardText: { fontSize: 12, color: COLORS.textMuted },

  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    padding: 12,
    marginBottom: 0,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    borderWidth: 1,
    borderColor: '#ECEFF4',
    gap: 12,
  },
  timeBadge: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 0,
    alignItems: 'center',
    minWidth: 74,
  },
  timeText: { fontSize: 11, fontWeight: '800', color: COLORS.primary },
  timeSub: { fontSize: 10, color: COLORS.textMuted, marginTop: 1 },

  listCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 0,
    padding: 12,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#ECEFF4',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  tagPill: { backgroundColor: '#EFF6FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  tagText: { fontSize: 10, fontWeight: '700', color: COLORS.primary },
  courseCode: { fontSize: 11, fontWeight: '800', color: COLORS.primary },
  eventDateText: { fontSize: 11, fontWeight: '700', color: '#D97706' },
  cardTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginTop: 2 },
  cardSub: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2, lineHeight: 16 },
});
