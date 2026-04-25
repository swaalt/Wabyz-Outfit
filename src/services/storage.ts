import { storage } from '@/config/firebase'
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage'

/**
 * Upload a garment image to Firebase Storage
 * @param uid - User ID
 * @param garmentId - Garment ID
 * @param file - Image file to upload
 * @returns Download URL of the uploaded image
 */
export const uploadGarmentImage = async (
  uid: string,
  garmentId: string,
  file: File
): Promise<string> => {
  const storageRef = ref(storage, `users/${uid}/closet/${garmentId}`)
  const snapshot = await uploadBytes(storageRef, file)
  const downloadUrl = await getDownloadURL(snapshot.ref)
  return downloadUrl
}

/**
 * Delete a garment image from Firebase Storage
 * @param uid - User ID
 * @param garmentId - Garment ID
 */
export const deleteGarmentImage = async (
  uid: string,
  garmentId: string
): Promise<void> => {
  const storageRef = ref(storage, `users/${uid}/closet/${garmentId}`)
  await deleteObject(storageRef)
}

/**
 * Upload an outfit preview image to Firebase Storage
 * @param uid - User ID
 * @param outfitId - Outfit ID
 * @param blob - Blob containing the preview image
 * @returns Download URL of the uploaded preview image
 */
export const uploadOutfitPreviewImage = async (
  uid: string,
  outfitId: string,
  blob: Blob
): Promise<string> => {
  const file = new File([blob], 'preview.png', { type: 'image/png' })
  const storageRef = ref(storage, `users/${uid}/outfits/${outfitId}/preview`)
  const snapshot = await uploadBytes(storageRef, file)
  const downloadUrl = await getDownloadURL(snapshot.ref)
  return downloadUrl
}
