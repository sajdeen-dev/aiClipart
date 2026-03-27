import { Platform } from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';

function safeName(prefix: string) {
  return `${prefix}-${Date.now()}.png`;
}

export async function downloadToCacheAndShare(url: string): Promise<void> {
  const path = `${RNFS.CachesDirectoryPath}/${safeName('clipart')}`;
  const result = await RNFS.downloadFile({ fromUrl: url, toFile: path }).promise;
  if (result.statusCode && result.statusCode >= 400) {
    throw new Error('Could not download image.');
  }
  const fileUrl = Platform.OS === 'android' ? `file://${path}` : path;
  await Share.open({
    url: fileUrl,
    type: 'image/png',
    failOnCancel: false,
  });
}

export async function shareUrlMessage(url: string, message: string): Promise<void> {
  await Share.open({
    url,
    message,
    type: 'image/png',
    failOnCancel: false,
  });
}
