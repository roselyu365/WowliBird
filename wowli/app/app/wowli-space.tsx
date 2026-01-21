/**
 * Wowli 空间页路由
 */

import { WowliSpaceScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';

export default function WowliSpace() {
  const { wowli, handleFeedWowli } = useApp();

  return <WowliSpaceScreen wowli={wowli} onFeed={handleFeedWowli} />;
}
