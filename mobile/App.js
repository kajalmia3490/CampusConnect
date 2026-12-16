import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar, Platform } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { COLORS, SHADOWS } from './src/theme/theme';

import { BottomNav } from './src/components/BottomNav';
import { TopWave, BottomWave } from './src/components/DesignFrame';

import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ServicesScreen } from './src/screens/ServicesScreen';
import { NotificationsScreen } from './src/screens/NotificationsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';

function MainApp() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [targetService, setTargetService] = useState(null);

  if (!user) {
    return <AuthScreen />;
  }

  const handleNavigateService = (serviceId) => {
    if (serviceId === 'all') {
      setTargetService(null);
    } else {
      setTargetService(serviceId);
    }
    setActiveTab('services');
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onNavigateService={handleNavigateService}
            onOpenNotice={() => {
              setTargetService('notices');
              setActiveTab('services');
            }}
            onOpenAssignment={() => {
              setTargetService('assignments');
              setActiveTab('services');
            }}
          />
        );
      case 'services':
        return (
          <View style={styles.tabWrapper}>
            <TopWave showPlus={false} />
            <View style={styles.tabBody}>
              <ServicesScreen
                initialService={targetService}
                onResetInitial={() => setTargetService(null)}
              />
            </View>
            <BottomWave />
          </View>
        );
      case 'notifications':
        return (
          <View style={styles.tabWrapper}>
            <TopWave showPlus={false} />
            <View style={styles.tabBody}>
              <NotificationsScreen onNavigateService={handleNavigateService} />
            </View>
            <BottomWave />
          </View>
        );
      case 'profile':
        return (
          <View style={styles.tabWrapper}>
            <TopWave showPlus={false} />
            <View style={styles.tabBody}>
              <ProfileScreen />
            </View>
            <BottomWave />
          </View>
        );
      default:
        return <HomeScreen onNavigateService={handleNavigateService} />;
    }
  };

  return (
    <View style={styles.outerCanvas}>
      <StatusBar barStyle="light-content" backgroundColor="#1D3BB9" />
      <View style={styles.phoneContainer}>
        <View style={styles.body}>{renderActiveScreen()}</View>
        <BottomNav
          activeTab={activeTab}
          onTabSelect={(tab) => {
            if (tab === 'services' && activeTab !== 'services') {
              setTargetService(null);
            }
            setActiveTab(tab);
          }}
        />
      </View>
    </View>
  );
}

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.title = 'CampusConnect';
      const styleId = 'campusconnect-trebuchet-font';
      let style = document.getElementById(styleId);
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
      }
      style.textContent = `
          html, body, #root, input, textarea, button {
            font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif !important;
          }
          div[dir="auto"]:not([style*="font-family"]),
          span:not([style*="font-family"]) {
            font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif !important;
          }
          * {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }
          *::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
          input, textarea {
            color: #000000 !important;
          }
          input::placeholder, textarea::placeholder {
            color: #B0B7C3 !important;
            opacity: 1 !important;
          }
        `;
    }
  }, []);

  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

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
    backgroundColor: '#FFFFFF',
    borderRadius: 36,
    overflow: 'hidden',
    position: 'relative',
    ...SHADOWS.glow,
  },
  body: {
    flex: 1,
  },
  tabWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  tabBody: {
    flex: 1,
  },
});
