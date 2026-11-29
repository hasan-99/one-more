import { FontDisplay, loadAsync, useFonts } from 'expo-font';
import { Link, usePathname, type Href } from 'expo-router';
import { useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/brand-mark';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { LanguageSwitcher } from '@/components/preferences-switchers';
import { AppNavigation } from '@/components/layout/AppNavigation';
import { translations } from '@/i18n';
import { useAppPreferences } from '@/preferences/AppPreferencesProvider';

function activeSection(pathname: string) {
  if (
    pathname.startsWith('/explore') ||
    pathname.startsWith('/matches') ||
    pathname.startsWith('/chat')
  ) {
    return 'explore';
  }
  if (pathname.startsWith('/create')) return 'create';
  if (pathname.startsWith('/teams') || pathname.startsWith('/challenges')) return 'teams';
  if (
    pathname.startsWith('/profile') ||
    pathname.startsWith('/settings') ||
    pathname.startsWith('/notifications')
  ) {
    return 'profile';
  }
  return 'home';
}

export function AppShell({ children }: PropsWithChildren) {
  const { colors, locale } = useAppPreferences();
  useFonts({
    BarlowCondensed_700Bold: {
      uri: require('@/assets/fonts/BarlowCondensed-Bold.ttf'),
      display: FontDisplay.SWAP,
    },
    BarlowCondensed_800ExtraBold: {
      uri: require('@/assets/fonts/BarlowCondensed-ExtraBold.ttf'),
      display: FontDisplay.SWAP,
    },
    Barlow_400Regular: {
      uri: require('@/assets/fonts/Barlow-Regular.ttf'),
      display: FontDisplay.SWAP,
    },
    Barlow_500Medium: {
      uri: require('@/assets/fonts/Barlow-Medium.ttf'),
      display: FontDisplay.SWAP,
    },
    Barlow_600SemiBold: {
      uri: require('@/assets/fonts/Barlow-SemiBold.ttf'),
      display: FontDisplay.SWAP,
    },
    Inter_600SemiBold: {
      uri: require('@/assets/fonts/Inter-SemiBold.ttf'),
      display: FontDisplay.SWAP,
    },
  });
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const [responsiveLayoutReady, setResponsiveLayoutReady] = useState(false);
  const insets = useSafeAreaInsets();
  const copy = translations[locale];
  const active = activeSection(pathname);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  useEffect(() => {
    if (locale !== 'el') return;
    void loadAsync({
      Inter_400Regular: {
        uri: require('@/assets/fonts/Inter-Regular.ttf'),
        display: FontDisplay.SWAP,
      },
      FiraSansCondensed_700Bold: {
        uri: require('@/assets/fonts/FiraSansCondensed-Bold.ttf'),
        display: FontDisplay.SWAP,
      },
    }).catch((error: unknown) => {
      console.error('Unable to load Greek fonts.', error);
    });
  }, [locale]);
  useEffect(() => {
    const timer = setTimeout(() => setResponsiveLayoutReady(true), 0);
    return () => clearTimeout(timer);
  }, []);
  const responsiveWidth = responsiveLayoutReady ? width : 0;
  const showSide = responsiveWidth >= 1024;
  const showRow = responsiveWidth >= 600 && responsiveWidth < 1024;
  const showBottom = responsiveWidth < 600;
  // Creating or editing a game is a full-screen flow.
  const creatingGame = pathname === '/create';
  const immersive =
    pathname === '/teams/create' ||
    pathname === '/challenges/create' ||
    pathname === '/onboarding' ||
    pathname === '/profile-edit' ||
    creatingGame;
  const profileFullBleed = pathname === '/profile';

  if (immersive) {
    return (
      <View style={StyleSheet.flatten([styles.root, { backgroundColor: colors.background }])}>
        <View style={[styles.main, styles.immersiveMain]}>
          <View nativeID="main-content" accessibilityRole="main" style={styles.routeContent}>
            {children}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <SkipLink label={copy.appSkipToContent} />
      {showSide ? (
        <View nativeID="app-sidebar" style={styles.sidebar}>
          <BrandMark />
          <AppNavigation active={active} variant="side" />
          <View style={styles.sidebarSpacer} />
          <Text style={styles.previewLabel}>{copy.appGuestPreview}</Text>
          {__DEV__ ? (
            <Link href={'/design-review' as Href} style={styles.reviewLink}>
              {copy.galleryNavReview}
            </Link>
          ) : null}
        </View>
      ) : null}
      <View style={styles.main}>
        {!profileFullBleed ? (
          <View
            style={[
              styles.topBar,
              pathname.startsWith('/explore') && styles.exploreTopBar,
              { paddingTop: Math.max(insets.top, 10) + 8 },
            ]}
          >
            <View style={styles.titleBlock}>{!showSide ? <BrandMark prominent /> : null}</View>
            <View style={styles.topActions}>
              <NotificationBell />
              <LanguageSwitcher compact />
            </View>
          </View>
        ) : null}
        {showRow ? (
          <View nativeID="app-tablet-nav" style={styles.tabletNav}>
            <AppNavigation active={active} variant="row" />
          </View>
        ) : null}
        <View nativeID="main-content" accessibilityRole="main" style={styles.routeContent}>
          {children}
        </View>
        {showBottom ? (
          <View
            nativeID="app-mobile-nav"
            style={[styles.mobileNav, { paddingBottom: Math.max(insets.bottom, 12) }]}
          >
            <AppNavigation active={active} variant="bottom" />
          </View>
        ) : null}
      </View>
    </View>
  );
}

function makeStyles(colors: ReturnType<typeof useAppPreferences>['colors']) {
  return StyleSheet.create({
    root: {
      flex: 1,
      minHeight: '100%',
      flexDirection: 'row',
      backgroundColor: colors.background,
    },
    sidebar: {
      width: 236,
      paddingHorizontal: 18,
      paddingTop: 26,
      paddingBottom: 20,
      gap: 28,
      borderRightWidth: 1,
      borderRightColor: colors.border,
      backgroundColor: colors.surface,
    },
    sidebarSpacer: { flex: 1 },
    previewLabel: { color: colors.textMuted, fontSize: 11, paddingHorizontal: 12 },
    reviewLink: {
      color: colors.textMuted,
      fontSize: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      textDecorationLine: 'none',
    },
    main: { flex: 1, minWidth: 0, minHeight: '100%', backgroundColor: colors.background },
    immersiveMain: { minHeight: 0 },
    topBar: {
      minHeight: 72,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      backgroundColor: colors.background,
    },
    exploreTopBar: {
      minHeight: 68,
      paddingVertical: 12,
      paddingHorizontal: 18,
      borderBottomColor: colors.navBorder,
    },
    titleBlock: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    sectionTitle: {
      color: colors.textSecondary,
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
      fontWeight: '600',
    },
    exploreSectionTitle: {
      color: colors.textPrimary,
      fontFamily: 'BarlowCondensed_800ExtraBold',
      fontSize: 24,
      lineHeight: 26,
      fontWeight: '800',
    },
    tabletNav: {
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: 16,
      paddingVertical: 6,
    },
    topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    routeContent: { flex: 1, minWidth: 0, minHeight: 0 },
    mobileNav: {
      zIndex: 20,
      paddingTop: 8,
      paddingHorizontal: 10,
      borderTopWidth: 1,
      borderTopColor: colors.navBorder,
      backgroundColor: colors.navBar,
    },
  });
}

// Keyboard users can jump past the navigation straight to the page content (web only).
function SkipLink({ label }: { label: string }) {
  const [focused, setFocused] = useState(false);
  if (Platform.OS !== 'web') return null;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onPress={() => document.getElementById('main-content')?.focus()}
      style={{
        position: 'absolute',
        top: 8,
        left: 8,
        zIndex: 100,
        padding: 12,
        borderRadius: 10,
        backgroundColor: '#cfff4a',
        opacity: focused ? 1 : 0,
        pointerEvents: focused ? 'auto' : 'none',
      }}
    >
      <Text style={{ color: '#10170f', fontWeight: '800' }}>{label}</Text>
    </Pressable>
  );
}
