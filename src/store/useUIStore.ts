import { create } from 'zustand'

/**
 * UI Store
 * Manages UI state (modals, loading states, selections, notifications)
 */

export interface UIStore {
  // Modals
  isUploadModalOpen: boolean
  isOutfitBuilderModalOpen: boolean
  isAvatarEditorOpen: boolean
  isComparisonViewOpen: boolean

  // Loading
  isLoadingCloset: boolean
  isLoadingOutfits: boolean
  isEvaluatingOutfit: boolean

  // Selections
  selectedOutfitId: string | null
  comparisonOutfitIds: string[]

  // Toast
  toast: { message: string; type: 'success' | 'error' | 'info' } | null

  // Modal actions
  openUploadModal: () => void
  closeUploadModal: () => void
  openOutfitBuilder: () => void
  closeOutfitBuilder: () => void
  openAvatarEditor: () => void
  closeAvatarEditor: () => void
  openComparisonView: () => void
  closeComparisonView: () => void

  // Loading actions
  setLoadingCloset: (loading: boolean) => void
  setLoadingOutfits: (loading: boolean) => void
  setEvaluatingOutfit: (evaluating: boolean) => void

  // Selection actions
  selectOutfit: (outfitId: string) => void
  clearSelection: () => void
  toggleComparisonOutfit: (outfitId: string) => void
  clearComparison: () => void

  // Toast actions
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
  clearToast: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  // Initial modal state
  isUploadModalOpen: false,
  isOutfitBuilderModalOpen: false,
  isAvatarEditorOpen: false,
  isComparisonViewOpen: false,

  // Initial loading state
  isLoadingCloset: false,
  isLoadingOutfits: false,
  isEvaluatingOutfit: false,

  // Initial selection state
  selectedOutfitId: null,
  comparisonOutfitIds: [],

  // Initial toast state
  toast: null,

  // Modal actions
  openUploadModal: () => {
    set({ isUploadModalOpen: true })
  },

  closeUploadModal: () => {
    set({ isUploadModalOpen: false })
  },

  openOutfitBuilder: () => {
    set({ isOutfitBuilderModalOpen: true })
  },

  closeOutfitBuilder: () => {
    set({ isOutfitBuilderModalOpen: false })
  },

  openAvatarEditor: () => {
    set({ isAvatarEditorOpen: true })
  },

  closeAvatarEditor: () => {
    set({ isAvatarEditorOpen: false })
  },

  openComparisonView: () => {
    set({ isComparisonViewOpen: true })
  },

  closeComparisonView: () => {
    set({ isComparisonViewOpen: false })
  },

  // Loading actions
  setLoadingCloset: (loading: boolean) => {
    set({ isLoadingCloset: loading })
  },

  setLoadingOutfits: (loading: boolean) => {
    set({ isLoadingOutfits: loading })
  },

  setEvaluatingOutfit: (evaluating: boolean) => {
    set({ isEvaluatingOutfit: evaluating })
  },

  // Selection actions
  selectOutfit: (outfitId: string) => {
    set({ selectedOutfitId: outfitId })
  },

  clearSelection: () => {
    set({ selectedOutfitId: null })
  },

  toggleComparisonOutfit: (outfitId: string) => {
    set((state) => {
      const isSelected = state.comparisonOutfitIds.includes(outfitId)
      return {
        comparisonOutfitIds: isSelected
          ? state.comparisonOutfitIds.filter((id) => id !== outfitId)
          : [...state.comparisonOutfitIds, outfitId].slice(0, 3), // max 3
      }
    })
  },

  clearComparison: () => {
    set({ comparisonOutfitIds: [] })
  },

  // Toast actions
  showToast: (message: string, type: 'success' | 'error' | 'info') => {
    set({ toast: { message, type } })
  },

  clearToast: () => {
    set({ toast: null })
  },
}))
