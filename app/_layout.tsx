// root/app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import LottieView from 'lottie-react-native';

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading && !authLoading) {
      if (isAuthenticated && user) {
        // Redirect based on user role
        switch (user.role) {
          case 'Farmer':
            router.replace('/(farmer)/dashboard');
            break;
          case 'Lab':
            router.replace('/(lab)/dashboard');
            break;
          case 'Processor':
            router.replace('/(processor)/dashboard');
            break;
          case 'Manufacturer':
            router.replace('/(manufacturer)/dashboard');
            break;
          case 'Consumer':
            router.replace('/(consumer)/dashboard');
            break;
          default:
            router.replace('/login');
        }
      } else {
        router.replace('/login');
      }
    }
  }, [isAuthenticated, user, isLoading, authLoading]);

  if (isLoading || authLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <LottieView
          source={require('@/assets/animations/splash.json')}
          autoPlay
          loop={false}
          style={{ width: 200, height: 200 }}
        />
        <ActivityIndicator size="large" color="#1D72AA" style={{ marginTop: 20 }} />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="(farmer)" />
        <Stack.Screen name="(lab)" />
        <Stack.Screen name="(processor)" />
        <Stack.Screen name="(manufacturer)" />
        <Stack.Screen name="(consumer)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}