import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import InputBox from './components/input.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="w-full max-w-md">
        <InputBox
          label="From"
          amount={10}
          currencyOptions={['usd', 'inr']}
          selectCurrency="usd"
        />
      </div>
    </div>
  </StrictMode>,
)
