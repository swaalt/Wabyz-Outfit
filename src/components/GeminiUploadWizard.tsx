import { useState, useRef } from 'react'
import { useCloset } from '@/hooks/useCloset'
import { useUIStore } from '@/store/useUIStore'
import { useOutfitStore } from '@/store/useOutfitStore'
interface GeminiUploadWizardProps {
  onClose: () => void
}

const GeminiUploadWizard = ({ onClose }: GeminiUploadWizardProps) => {
  const [step, setStep] = useState<'choose' | 'preview' | 'success'>('choose')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const { uploadGarment } = useCloset()
  const showToast = useUIStore((state) => state.showToast)
  const garments = useOutfitStore((state) => state.closet)

  const cameraInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      setStep('preview')
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    setIsUploading(true)
    try {
      await uploadGarment(selectedFile)
      setStep('success')
    } catch (err) {
      showToast('Failed to analyze garment', 'error')
    } finally {
      setIsUploading(false)
    }
  }

  const handleAddAnother = () => {
    setStep('choose')
    setSelectedFile(null)
    setPreviewUrl(null)
  }

  const handleBack = () => {
    setStep('choose')
    setSelectedFile(null)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
  }

  // Latest garment in the store (set after upload)
  const latestGarment = garments[garments.length - 1] ?? null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Card */}
      <div className="relative w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-ios shadow-xl p-6 z-10">

        {/* Step 1 — Choose source */}
        {step === 'choose' && (
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-center">Add to Closet</h2>

            {/* Camera */}
            <button
              className="w-full py-3 bg-wabyz-primary text-white rounded-ios font-semibold text-base"
              onClick={() => cameraInputRef.current?.click()}
            >
              📷 Take Photo
            </button>
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Gallery */}
            <button
              className="w-full py-3 bg-ios-bg text-ios-label border border-ios-separator rounded-ios font-semibold text-base"
              onClick={() => galleryInputRef.current?.click()}
            >
              🖼️ Upload from Gallery
            </button>
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Cancel */}
            <button
              className="w-full py-3 text-ios-secondary font-semibold text-base"
              onClick={onClose}
            >
              ✕ Cancel
            </button>
          </div>
        )}

        {/* Step 2 — Preview */}
        {step === 'preview' && (
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-center">Review Photo</h2>

            {previewUrl && (
              <img
                src={previewUrl}
                alt="Selected garment"
                className="w-full h-64 object-cover rounded-ios"
              />
            )}

            {isUploading ? (
              <div className="flex flex-col items-center gap-3 py-4">
                {/* Spinner */}
                <div className="w-10 h-10 border-4 border-wabyz-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-ios-secondary text-sm">Analyzing with Gemini AI...</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button
                  className="w-full py-3 bg-wabyz-primary text-white rounded-ios font-semibold text-base"
                  onClick={handleUpload}
                >
                  Analyze & Save
                </button>
                <button
                  className="w-full py-3 bg-ios-bg text-ios-label border border-ios-separator rounded-ios font-semibold text-base"
                  onClick={handleBack}
                >
                  ← Back
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 3 — Success */}
        {step === 'success' && (
          <div className="flex flex-col gap-4 items-center">
            {/* Check icon */}
            <div className="w-16 h-16 rounded-full bg-ios-green flex items-center justify-center">
              <svg
                className="w-9 h-9 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold">Garment Added!</h2>

            {latestGarment && (
              <div className="w-full bg-ios-bg rounded-ios p-4 text-sm space-y-1">
                <p>
                  <span className="text-ios-secondary">Type: </span>
                  <span className="capitalize font-medium">{latestGarment.type}</span>
                </p>
                <p>
                  <span className="text-ios-secondary">Color: </span>
                  <span className="capitalize font-medium">{latestGarment.color}</span>
                </p>
                <p>
                  <span className="text-ios-secondary">Category: </span>
                  <span className="capitalize font-medium">{latestGarment.category}</span>
                </p>
                <p>
                  <span className="text-ios-secondary">Season: </span>
                  <span className="capitalize font-medium">{latestGarment.season}</span>
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3 w-full">
              <button
                className="w-full py-3 bg-ios-bg text-ios-label border border-ios-separator rounded-ios font-semibold text-base"
                onClick={handleAddAnother}
              >
                Add Another
              </button>
              <button
                className="w-full py-3 bg-wabyz-primary text-white rounded-ios font-semibold text-base"
                onClick={onClose}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GeminiUploadWizard
