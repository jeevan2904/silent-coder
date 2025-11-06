import { FC } from 'react'

import { ToastProvider } from './providers/toast-provider'
import { QueryProvider } from './providers/query-provider'

// Hooks
import { useToast } from './providers/toast-context'

const ToastExample: FC = () => {
  const { showToast } = useToast()

  return (
    <>
      <h1 className="text-3xl font-bold underline text-blue-500">Hello World</h1>

      <div className="flex items-center justify-around gap-2">
        <button className="cursor-pointer" onClick={() => showToast('Hello', 'World', 'success')}>
          Show Toast
        </button>
        <button className="cursor-pointer" onClick={() => showToast('Hello', 'World', 'error')}>
          Show Error Toast
        </button>
        <button className="cursor-pointer" onClick={() => showToast('Hello', 'World', 'neutral')}>
          Show Neutral Toast
        </button>
      </div>
    </>
  )
}

const App: FC = () => {
  return (
    <>
      <QueryProvider>
        <ToastProvider>
          <ToastExample />
        </ToastProvider>
      </QueryProvider>
    </>
  )
}

export default App
