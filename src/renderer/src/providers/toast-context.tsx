import { createContext, useContext } from 'react'

type toastVariant = 'neutral' | 'success' | 'error'

interface ToastContextType {
  showToast: (title: string, description: string, variant: toastVariant) => void
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  return context
}
