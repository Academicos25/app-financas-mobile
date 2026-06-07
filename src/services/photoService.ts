import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";

export async function escolherFotoPerfil(): Promise<string | null> {
  try {
    const photo = await Camera.getPhoto({
      quality: 80,
      allowEditing: true,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Photos,
    });

    return photo.dataUrl ?? null;
  } catch {
    return null;
  }
}