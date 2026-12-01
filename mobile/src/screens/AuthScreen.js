import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../theme/theme';
import { useAuth, DEMO_ACCOUNTS } from '../context/AuthContext';

const DEPARTMENTS = [
  { id: 1, code: 'CSE' },
  { id: 2, code: 'EEE' },
  { id: 3, code: 'BBA' },
  { id: 4, code: 'ENG' },
  { id: 5, code: 'LAW' },
];

export const AuthScreen = () => {
  const { login, register, quickLogin } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);

  // Login states
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Register states
  const [regUid, setRegUid] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regDeptId, setRegDeptId] = useState(1);
  const [regSemester, setRegSemester] = useState('6');
  const [regSection, setRegSection] = useState('1');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!userId.trim() || !password) {
      setErrorMsg('Please enter your User ID and Password.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    const res = await login(userId.trim(), password);
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.message || 'Invalid User ID or Password.');
    }
  };

  const handleRegister = async () => {
    if (!regName.trim() || !regEmail.trim() || !regPassword) {
      setErrorMsg('Please enter your Full Name, Email, and Password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    const res = await register({
      university_id: regUid.trim() || 'BUBT-' + Math.floor(100000 + Math.random() * 900000),
      full_name: regName.trim(),
      email: regEmail.trim(),
      password: regPassword,
      department_id: regDeptId,
      semester: parseInt(regSemester, 10) || 1,
      section: regSection.trim() || '1',
    });
    setIsSubmitting(false);
    if (!res.success) {
      setErrorMsg(res.message || 'Registration failed.');
    }
  };

  return (
    <View style={styles.outerCanvas}>
      <View style={styles.phoneContainer}>
        {/* Top Brand Header */}
        <View style={styles.brandHeader}>
          <View style={styles.logoBox}>
            <Ionicons name="school" size={28} color="#FFFFFF" />
          </View>
          <Text style={styles.brandTitle}>CampusConnect</Text>
          <Text style={styles.brandSub}>Bangladesh University of Business & Technology</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Mode Switcher Tabs */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabBtn, isLoginView && styles.tabBtnActive]}
              onPress={() => {
                setIsLoginView(true);
                setErrorMsg('');
              }}
            >
              <Text style={[styles.tabText, isLoginView && styles.tabTextActive]}>Sign In</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabBtn, !isLoginView && styles.tabBtnActive]}
              onPress={() => {
                setIsLoginView(false);
                setErrorMsg('');
              }}
            >
              <Text style={[styles.tabText, !isLoginView && styles.tabTextActive]}>Create Account</Text>
            </TouchableOpacity>
          </View>

          {Boolean(errorMsg) && (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle-outline" size={16} color={COLORS.danger} />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          )}

          {isLoginView ? (
            <View style={styles.formCard}>
              <Text style={styles.formHeading}>Welcome Back</Text>
              <Text style={styles.formSub}>Sign in with your University User ID and Password</Text>

              {/* User ID */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>User ID</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="person-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. 20244203028, T-1001, ADMIN-001"
                    placeholderTextColor={COLORS.textMuted}
                    value={userId}
                    onChangeText={setUserId}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="lock-closed-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    onSubmitEditing={handleLogin}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword((prev) => !prev)}
                    style={styles.eyeBtn}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={18}
                      color={COLORS.textMuted}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Login Submit Button */}
              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleLogin}
                disabled={isSubmitting}
                activeOpacity={0.85}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitBtnText}>Login</Text>
                )}
              </TouchableOpacity>

              {/* Quick Demo Login Grid */}
              <View style={styles.demoSection}>
                <Text style={styles.demoLabel}>Quick Demo Login (Password: Password123!)</Text>
                <View style={styles.demoGrid}>
                  {DEMO_ACCOUNTS.map((acc) => (
                    <TouchableOpacity
                      key={acc.id}
                      style={styles.demoCell}
                      onPress={() => {
                        setUserId(acc.id);
                        setPassword(acc.password);
                        quickLogin(acc.id, acc.password);
                      }}
                    >
                      <Text style={styles.demoRole}>{acc.role}</Text>
                      <Text style={styles.demoId}>{acc.id}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.formCard}>
              <Text style={styles.formHeading}>Student Registration</Text>
              <Text style={styles.formSub}>Create your CampusConnect student account</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>User ID (Student ID)</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="card-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. 20244203099"
                    placeholderTextColor={COLORS.textMuted}
                    value={regUid}
                    onChangeText={setRegUid}
                    autoCapitalize="characters"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="person-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter full name"
                    placeholderTextColor={COLORS.textMuted}
                    value={regName}
                    onChangeText={setRegName}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>University Email</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="mail-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="student@bubt.edu.bd"
                    placeholderTextColor={COLORS.textMuted}
                    value={regEmail}
                    onChangeText={setRegEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="lock-closed-outline" size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Minimum 6 characters"
                    placeholderTextColor={COLORS.textMuted}
                    value={regPassword}
                    onChangeText={setRegPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              <Text style={styles.inputLabel}>Department</Text>
              <View style={styles.deptGrid}>
                {DEPARTMENTS.map((d) => (
                  <TouchableOpacity
                    key={d.id}
                    style={[styles.deptCell, regDeptId === d.id && styles.deptCellActive]}
                    onPress={() => setRegDeptId(d.id)}
                  >
                    <Text style={[styles.deptText, regDeptId === d.id && styles.deptTextActive]}>{d.code}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Semester</Text>
                  <View style={styles.inputRow}>
                    <TextInput
                      style={[styles.textInput, { paddingLeft: 12 }]}
                      placeholder="6"
                      placeholderTextColor={COLORS.textMuted}
                      value={regSemester}
                      onChangeText={setRegSemester}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Section</Text>
                  <View style={styles.inputRow}>
                    <TextInput
                      style={[styles.textInput, { paddingLeft: 12 }]}
                      placeholder="1"
                      placeholderTextColor={COLORS.textMuted}
                      value={regSection}
                      onChangeText={setRegSection}
                    />
                  </View>
                </View>
              </View>

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleRegister}
                disabled={isSubmitting}
                activeOpacity={0.85}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitBtnText}>Create Account</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerCanvas: {
    flex: 1,
    backgroundColor: COLORS.canvasBg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  phoneContainer: {
    width: '100%',
    maxWidth: 400,
    height: '96%',
    maxHeight: 740,
    backgroundColor: COLORS.background,
    borderRadius: 36,
    overflow: 'hidden',
    ...SHADOWS.glow,
  },
  brandHeader: {
    backgroundColor: COLORS.primary,
    paddingTop: 28,
    paddingBottom: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logoBox: {
    width: 52,
    height: 52,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  brandSub: {
    fontSize: 11,
    color: '#DBEAFE',
    marginTop: 3,
    textAlign: 'center',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  tabRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    marginBottom: 14,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.dangerLight,
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 12,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
  },
  formHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  formSub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 46,
  },
  inputIcon: {
    marginLeft: 12,
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    height: 46,
    fontSize: 14,
    color: COLORS.textPrimary,
    paddingRight: 10,
  },
  eyeBtn: {
    paddingHorizontal: 12,
    height: 46,
    justifyContent: 'center',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  demoSection: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  demoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginBottom: 8,
    textAlign: 'center',
  },
  demoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.border,
  },
  demoCell: {
    width: '50%',
    paddingVertical: 9,
    paddingHorizontal: 8,
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  demoRole: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  demoId: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  deptGrid: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  deptCell: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  deptCellActive: {
    backgroundColor: COLORS.primary,
  },
  deptText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  deptTextActive: {
    color: '#FFFFFF',
  },
});
