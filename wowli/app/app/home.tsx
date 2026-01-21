/**
 * 主页路由
 */

import { HomeScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';
import { Redirect } from 'expo-router';

export default function Home() {
  const { user, wowli, history } = useApp();

  if (!user) {
    return <Redirect href="/onboarding" />;
  }

  return <HomeScreen user={user} wowli={wowli} history={history} />;
}
