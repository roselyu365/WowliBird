/**
 * Wowli App Root Layout
 * Expo Router 根布局
 */

import React, { useState, useEffect, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

import { AppContext, AppContextType } from '../src/context/AppContext';
import { User, WowliState, PhotoMessage } from '../src/types';
import {
  initSocket,
  disconnectSocket,
  sendMessage,
  getMessages,
  getWowliStatus,
  feedWowli,
} from '../src/services/api';

// Mock 历史数据（开发用）
const MOCK_HISTORY: PhotoMessage[] = [
  {
    id: '1',
    senderId: 'mom_id',
    senderName: '妈妈',
    senderRole: 'mother',
    imageUrl: 'https://picsum.photos/seed/garden/800/800',
    caption: '今天的阳光很好，想和你一起散步',
    reply: '妈，我也想你！',
    timestamp: new Date().toISOString(),
    stickers: [],
  },
  {
    id: '2',
    senderId: 'mom_id',
    senderName: '妈妈',
    senderRole: 'mother',
    imageUrl: 'https://picsum.photos/seed/flower/800/800',
    caption: '夏日花开，想起了你小时候样子',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    stickers: [],
  },
];

export default function RootLayout() {
  const [user, setUser] = useState<User | null>(null);
  const [wowli, setWowli] = useState<WowliState>({
    hunger: 72,
    happiness: 80,
    streak: 12,
    level: 12,
    mood: 'happy',
  });
  const [history, setHistory] = useState<PhotoMessage[]>(MOCK_HISTORY);

  // 初始化 Socket 连接
  useEffect(() => {
    if (user) {
      initSocket(user.familyId, (newMsg) => {
        setHistory((prev) => [newMsg, ...prev]);
      });
      loadHistory();
      loadWowliStatus();
    }

    return () => {
      disconnectSocket();
    };
  }, [user]);

  // Wowli 饥饿度随时间下降
  useEffect(() => {
    const timer = setInterval(() => {
      setWowli((prev) => ({
        ...prev,
        hunger: Math.max(0, prev.hunger - 1),
        mood: prev.hunger <= 20 ? 'hungry' : prev.mood,
      }));
    }, 1000 * 60 * 10);

    return () => clearInterval(timer);
  }, []);

  const loadHistory = async () => {
    if (!user) return;
    try {
      const messages = await getMessages(user.familyId);
      if (messages.length > 0) {
        setHistory(messages);
      }
    } catch (error) {
      console.error('加载历史失败:', error);
    }
  };

  const loadWowliStatus = async () => {
    if (!user) return;
    try {
      const status = await getWowliStatus(user.familyId);
      setWowli((prev) => ({
        ...prev,
        hunger: status.hunger,
        happiness: status.happiness,
        mood: status.mood,
        level: status.level,
      }));
    } catch (error) {
      console.error('加载 Wowli 状态失败:', error);
    }
  };

  const handlePostPhoto = useCallback(
    async (imageBase64: string, caption: string) => {
      if (!user) return;

      try {
        const result = await sendMessage(
          user.familyId,
          user.id,
          caption,
          imageBase64
        );

        const newMsg: PhotoMessage = {
          id: result.messageId,
          senderId: user.id,
          senderName: user.name,
          senderRole: user.role,
          imageUrl: imageBase64,
          caption,
          aiResponse: result.aiResponse,
          timestamp: new Date().toISOString(),
          stickers: [],
        };

        setHistory((prev) => [newMsg, ...prev]);
        setWowli((prev) => ({
          ...prev,
          hunger: Math.min(100, prev.hunger + 30),
          happiness: Math.min(100, prev.happiness + 10),
        }));
      } catch (error) {
        console.error('发送失败:', error);
      }
    },
    [user]
  );

  const handleReply = useCallback((msgId: string, replyText: string) => {
    setHistory((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, reply: replyText } : m))
    );
    setWowli((prev) => ({
      ...prev,
      hunger: Math.min(100, prev.hunger + 20),
      happiness: Math.min(100, prev.happiness + 5),
    }));
  }, []);

  const handleFeedWowli = useCallback(async () => {
    if (!user) return;
    try {
      const newStatus = await feedWowli(user.familyId);
      setWowli((prev) => ({
        ...prev,
        hunger: newStatus.hunger,
        happiness: newStatus.happiness,
        mood: newStatus.mood,
      }));
    } catch (error) {
      console.error('喂养失败:', error);
    }
  }, [user]);

  const handleOnboardingComplete = useCallback((newUser: User) => {
    setUser(newUser);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setHistory(MOCK_HISTORY);
    disconnectSocket();
  }, []);

  const contextValue: AppContextType = {
    user,
    wowli,
    history,
    setUser,
    handlePostPhoto,
    handleReply,
    handleFeedWowli,
    handleOnboardingComplete,
    handleLogout,
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <AppContext.Provider value={contextValue}>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          />
        </AppContext.Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
