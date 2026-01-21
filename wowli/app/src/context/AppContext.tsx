/**
 * App Context - 全局状态管理
 */

import { createContext, useContext } from 'react';
import { User, WowliState, PhotoMessage } from '../types';

export interface AppContextType {
  user: User | null;
  wowli: WowliState;
  history: PhotoMessage[];
  setUser: (user: User | null) => void;
  handlePostPhoto: (imageBase64: string, caption: string) => Promise<void>;
  handleReply: (msgId: string, replyText: string) => void;
  handleFeedWowli: () => Promise<void>;
  handleOnboardingComplete: (user: User) => void;
  handleLogout: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppContext.Provider');
  }
  return context;
}
