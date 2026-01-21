/**
 * 回复页路由
 */

import { ReplyScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';
import { Redirect } from 'expo-router';

export default function Reply() {
  const { user, history, handleReply } = useApp();

  if (!user) {
    return <Redirect href="/onboarding" />;
  }

  return <ReplyScreen user={user} history={history} onReply={handleReply} />;
}
