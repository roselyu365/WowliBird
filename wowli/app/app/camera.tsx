/**
 * 相机/拍照页路由
 */

import { CameraScreen } from '../src/screens';
import { useApp } from '../src/context/AppContext';
import { useRouter } from 'expo-router';

export default function Camera() {
  const { handlePostPhoto } = useApp();
  const router = useRouter();

  const onPost = async (imageBase64: string, caption: string) => {
    await handlePostPhoto(imageBase64, caption);
    router.back();
  };

  return <CameraScreen onPost={onPost} />;
}
