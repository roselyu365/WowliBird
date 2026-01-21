/**
 * 首页 - 根据登录状态跳转
 */

import { Redirect } from 'expo-router';
import { useApp } from '../src/context/AppContext';

export default function Index() {
  const { user } = useApp();

  // 未登录跳转到引导页，已登录跳转到主页
  if (!user) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/home" />;
}
