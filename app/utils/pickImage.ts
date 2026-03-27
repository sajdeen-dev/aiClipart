import {
  Platform,
  PermissionsAndroid,
  type Permission,
} from 'react-native';
import {
  Asset,
  CameraOptions,
  ImageLibraryOptions,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { MAX_UPLOAD_BYTES } from '../config';

const baseOptions: ImageLibraryOptions & CameraOptions = {
  mediaType: 'photo',
  maxWidth: 2048,
  maxHeight: 2048,
  quality: 0.8,
  includeBase64: false,
};

function assertAsset(asset: Asset | undefined): string {
  if (!asset?.uri) {
    throw new Error('No image returned.');
  }
  if (asset.fileSize != null && asset.fileSize > MAX_UPLOAD_BYTES) {
    throw new Error('Image is too large. Try another photo (max ~6 MB).');
  }
  const type = asset.type?.toLowerCase() ?? '';
  if (
    type &&
    !type.includes('jpeg') &&
    !type.includes('jpg') &&
    !type.includes('png') &&
    !type.includes('webp')
  ) {
    throw new Error('Use a JPG, PNG, or WebP photo.');
  }
  return asset.uri;
}

async function ensureAndroidPermission(permission: Permission, rationale: string) {
  const status = await PermissionsAndroid.request(permission, {
    title: 'Permission',
    message: rationale,
    buttonPositive: 'OK',
  });
  if (status !== PermissionsAndroid.RESULTS.GRANTED) {
    throw new Error('Permission denied.');
  }
}

/** Manifest declares CAMERA — runtime grant is required before opening the camera. */
async function ensureAndroidCameraPermission() {
  if (Platform.OS !== 'android') {
    return;
  }
  await ensureAndroidPermission(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    'Allow camera access to take a photo for clipart.',
  );
}

export async function pickFromLibrary(): Promise<string> {
  const result = await launchImageLibrary({
    ...baseOptions,
    selectionLimit: 1,
  });
  if (result.didCancel || result.errorCode) {
    throw new Error(result.errorMessage ?? 'Cancelled');
  }
  return assertAsset(result.assets?.[0]);
}

export async function pickFromCamera(): Promise<string> {
  await ensureAndroidCameraPermission();
  try {
    const result = await launchCamera({
      ...baseOptions,
      saveToPhotos: false,
    });
    if (result.didCancel || result.errorCode) {
      throw new Error(result.errorMessage ?? 'Cancelled');
    }
    return assertAsset(result.assets?.[0]);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (
      msg.includes('launchCamera') ||
      msg.includes('null') ||
      msg.includes('undefined')
    ) {
      throw new Error(
        'Camera module is not loaded. Uninstall the app, then from your project run: cd android && ./gradlew clean && cd .. && npx react-native run-android',
      );
    }
    throw e;
  }
}
