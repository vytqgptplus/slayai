'use client'

import { useState } from 'react'
import { UploadZone } from '@/components/user'
import { GeneratorModal } from '@/components/user'
import { useAppStore } from '@/store'
import { mockTemplates } from '@/data/mock-data'
import { ProtectedRoute } from '@/components/user/ProtectedRoute'

export default function CreatePage() {
  return (
    <ProtectedRoute>
      <CreateContent />
    </ProtectedRoute>
  )
}

function CreateContent() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<typeof mockTemplates[0] | null>(null)
  const [step, setStep] = useState<'upload' | 'select' | 'generate'>('upload')
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)

  const handleUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl)
    setStep('select')
  }

  const handleSelectTemplate = (template: typeof mockTemplates[0]) => {
    setSelectedTemplate(template)
    setStep('generate')
  }

  const handleReset = () => {
    setUploadedImage(null)
    setSelectedTemplate(null)
    setStep('upload')
  }

  const template = selectedTemplate

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-zinc-800">
        <div className="px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">Create</h1>
          {step !== 'upload' && (
            <button
              onClick={handleReset}
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              Start Over
            </button>
          )}
        </div>

        {/* Progress Steps */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2">
            {['Upload', 'Select', 'Generate'].map((label, index) => {
              const stepIndex = ['upload', 'select', 'generate'].indexOf(step)
              const isActive = index <= stepIndex
              const isCurrent = index === stepIndex
              
              return (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white'
                        : 'bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    {isActive ? '✓' : index + 1}
                  </div>
                  <span className={`text-sm ${isCurrent ? 'text-white' : 'text-zinc-500'}`}>
                    {label}
                  </span>
                  {index < 2 && (
                    <div className={`w-8 h-0.5 ${index < stepIndex ? 'bg-violet-500' : 'bg-zinc-800'}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {step === 'upload' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-lg font-semibold text-white">Upload Your Photo</h2>
              <p className="text-sm text-zinc-400 mt-1">
                Choose a portrait photo for the best results
              </p>
            </div>
            <UploadZone onUpload={handleUpload} onClose={() => {}} />
          </div>
        )}

        {step === 'select' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-lg font-semibold text-white">Choose a Style</h2>
              <p className="text-sm text-zinc-400 mt-1">
                Select a template to transform your photo
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {mockTemplates.slice(0, 8).map((template, index) => (
                <button
                  key={template.id}
                  onClick={() => handleSelectTemplate(template)}
                  className="relative aspect-[3/4] rounded-xl overflow-hidden group"
                >
                  <img
                    src={template.imageUrl}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-medium text-white truncate">{template.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'generate' && template && (
          <div className="space-y-6">
            {/* Preview */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900">
              <img
                src={template.imageUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1.5 bg-emerald-500 rounded-full">
                <span className="text-xs font-semibold text-white">Ready to Generate</span>
              </div>
            </div>

            {/* Template Info */}
            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-semibold text-white">{template.name}</h2>
                <p className="text-sm text-zinc-400 mt-1">{template.description}</p>
              </div>

              {/* Original Image Preview */}
              <div className="bg-zinc-900 rounded-xl p-4">
                <p className="text-xs text-zinc-500 mb-2">Your Photo</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <img
                      src={uploadedImage || ''}
                      alt="Original"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-300">Will be transformed with {template.name} style</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={() => setIsGeneratorOpen(true)}
              className="w-full h-14 bg-gradient-to-r from-violet-500 to-pink-500 rounded-xl text-white font-semibold text-lg shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all"
            >
              Generate Image
            </button>
          </div>
        )}
      </div>

      {/* Generator Modal */}
      {uploadedImage && selectedTemplate && (
        <GeneratorModal
          isOpen={isGeneratorOpen}
          onClose={() => setIsGeneratorOpen(false)}
          template={selectedTemplate}
          uploadedImage={uploadedImage}
        />
      )}
    </div>
  )
}
