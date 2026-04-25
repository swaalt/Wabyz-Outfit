/**
 * Firestore Service Layer
 * CRUD operations for all Wabyz Outfit data
 */

import { db } from '@/config/firebase'
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore'
import type { Garment, Outfit, Collection, UserProfile, AvatarConfig } from '@/models/types'

// ============================================================================
// USER PROFILE (2 functions)
// ============================================================================

/**
 * Get user profile
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, 'outfitUsers', uid, 'profile', 'data')
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? (docSnap.data() as UserProfile) : null
}

/**
 * Set user profile
 */
export async function setUserProfile(uid: string, profile: UserProfile): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'profile', 'data')
  await updateDoc(docRef, {
    ...profile,
    lastUpdatedAt: Timestamp.now(),
  })
}

// ============================================================================
// CLOSET (4 functions)
// ============================================================================

/**
 * Get all garments from closet
 */
export async function getCloset(uid: string): Promise<Garment[]> {
  const q = query(collection(db, 'outfitUsers', uid, 'closet'))
  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(doc => ({
    ...doc.data(),
    id: doc.id,
  } as Garment))
}

/**
 * Add garment to closet
 */
export async function addGarment(
  uid: string,
  garment: Omit<Garment, 'id'>,
): Promise<string> {
  const docRef = await addDoc(collection(db, 'outfitUsers', uid, 'closet'), {
    ...garment,
    createdAt: Timestamp.now(),
  })
  return docRef.id
}

/**
 * Delete garment from closet
 */
export async function deleteGarment(uid: string, garmentId: string): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'closet', garmentId)
  await deleteDoc(docRef)
}

/**
 * Update garment in closet
 */
export async function updateGarment(
  uid: string,
  garmentId: string,
  garment: Partial<Garment>,
): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'closet', garmentId)
  await updateDoc(docRef, garment)
}

// ============================================================================
// OUTFITS (5 functions)
// ============================================================================

/**
 * Get all outfits
 */
export async function getOutfits(uid: string): Promise<Outfit[]> {
  const q = query(collection(db, 'outfitUsers', uid, 'outfits'))
  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(doc => ({
    ...doc.data(),
    id: doc.id,
  } as Outfit))
}

/**
 * Get outfit by ID
 */
export async function getOutfitById(uid: string, outfitId: string): Promise<Outfit | null> {
  const docRef = doc(db, 'outfitUsers', uid, 'outfits', outfitId)
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? (docSnap.data() as Outfit) : null
}

/**
 * Add new outfit
 */
export async function addOutfit(
  uid: string,
  outfit: Omit<Outfit, 'id'>,
): Promise<string> {
  const docRef = await addDoc(collection(db, 'outfitUsers', uid, 'outfits'), {
    ...outfit,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  })
  return docRef.id
}

/**
 * Update outfit
 */
export async function updateOutfit(
  uid: string,
  outfitId: string,
  outfit: Partial<Outfit>,
): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'outfits', outfitId)
  await updateDoc(docRef, {
    ...outfit,
    updatedAt: Timestamp.now(),
  })
}

/**
 * Delete outfit
 */
export async function deleteOutfit(uid: string, outfitId: string): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'outfits', outfitId)
  await deleteDoc(docRef)
}

// ============================================================================
// COLLECTIONS (4 functions)
// ============================================================================

/**
 * Get all collections
 */
export async function getCollections(uid: string): Promise<Collection[]> {
  const q = query(collection(db, 'outfitUsers', uid, 'collections'))
  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(doc => ({
    ...doc.data(),
    id: doc.id,
  } as Collection))
}

/**
 * Add new collection
 */
export async function addCollection(
  uid: string,
  collection_data: Omit<Collection, 'id'>,
): Promise<string> {
  const docRef = await addDoc(collection(db, 'outfitUsers', uid, 'collections'), {
    ...collection_data,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  })
  return docRef.id
}

/**
 * Update collection
 */
export async function updateCollection(
  uid: string,
  collectionId: string,
  collection_data: Partial<Collection>,
): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'collections', collectionId)
  await updateDoc(docRef, {
    ...collection_data,
    updatedAt: Timestamp.now(),
  })
}

/**
 * Delete collection
 */
export async function deleteCollection(uid: string, collectionId: string): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'collections', collectionId)
  await deleteDoc(docRef)
}

// ============================================================================
// AVATAR CONFIG (2 functions)
// ============================================================================

/**
 * Get avatar configuration
 */
export async function getAvatarConfig(uid: string): Promise<AvatarConfig | null> {
  const docRef = doc(db, 'outfitUsers', uid, 'avatarConfig', 'data')
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? (docSnap.data() as AvatarConfig) : null
}

/**
 * Set avatar configuration
 */
export async function setAvatarConfig(uid: string, config: AvatarConfig): Promise<void> {
  const docRef = doc(db, 'outfitUsers', uid, 'avatarConfig', 'data')
  await updateDoc(docRef, {
    ...config,
    lastUpdatedAt: Timestamp.now(),
  })
}
