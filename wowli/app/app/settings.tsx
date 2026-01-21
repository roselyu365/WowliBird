/**
 * 设置页路由
 */

import { SettingsScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';
import { useRouter } from 'expo-router';
import { Redirect } from 'expo-router';

export default function Settings() {
  const { user, handleLogout } = useApp();
  const router = useRouter();

  if (!user) {
    return <Redirect href="/onboarding" />;
  }

  const onLogout = () => {
    handleLogout();
    router.replace('/onboarding');
  };

  return <SettingsScreen user={user} onLogout={onLogout} />;
}
