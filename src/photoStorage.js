import { Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { File, Paths } from "expo-file-system";

export async function pickPhoto(camera = false) {
  if (camera) {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted)
      throw new Error(
        "Allow camera access in device settings, or choose a photo instead.",
      );
  }
  const options = {
    mediaTypes: /** @type {ImagePicker.MediaType[]} */ (["images"]),
    quality: 0.5,
    base64: Platform.OS === "web",
  };
  const result = camera
    ? await ImagePicker.launchCameraAsync(options)
    : await ImagePicker.launchImageLibraryAsync(options);
  if (result.canceled) return null;
  const asset = result.assets[0];
  if (Platform.OS === "web") {
    if (!asset.base64 || asset.base64.length > 2000000)
      throw new Error(
        "Choose a smaller photo (under 1.5 MB) for browser storage.",
      );
    return `data:${asset.mimeType || "image/jpeg"};base64,${asset.base64}`;
  }
  return asset.uri;
}
export async function savePhoto(uri) {
  if (!uri || Platform.OS === "web") return uri;
  const source = new File(uri);
  const destination = new File(
    Paths.document,
    `haki-${Date.now()}-${Math.random().toString(36).slice(2)}${source.extension || ".jpg"}`,
  );
  await source.copy(destination);
  return destination.uri;
}
export async function deletePhoto(uri) {
  if (!uri || Platform.OS === "web") return;
  const file = new File(uri);
  if (
    file.uri.startsWith(Paths.document.uri) &&
    file.name.startsWith("haki-") &&
    file.exists
  )
    await file.delete();
}
