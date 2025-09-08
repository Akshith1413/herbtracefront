
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import Lottie from 'react-lottie-player';
import splashAnimation from '@/assets/animations/splash.json'; // Make sure this is a JSON import
import { useAuth } from './context/AuthContext';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)/index');
      } else {
        router.replace('/login');
      }
    }, 3000);

    return () => clearTimeout(timeout);
  }, [isAuthenticated]);

  return (
    <View style={styles.container}>
      <Lottie
        loop
        animationData={splashAnimation}
        play
        style={{ width: 200, height: 200 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
