/**
 * 引导页路由
 */

import { OnboardingScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';
import { useRouter } from 'expo-router';

export default function Onboarding() {
  const { handleOnboardingComplete } = useApp();
  const router = useRouter();

  const onComplete = (user: any) => {
    handleOnboardingComplete(user);
    router.replace('/home');
  };

  return <OnboardingScreen onComplete={onComplete} />;
}
