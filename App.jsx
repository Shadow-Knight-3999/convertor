import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './card'
import Button from './Button';
import Passgen from './React-components/Passgen'
import Convertor from './React-components/Convertor'
import useCurrencyInfo from './Hooks/useCurrencyInfo'
import InputBox from "./React-components/inputBox.jsx";

function App() {
  const [Amount, setAmount] = useState(0)
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options =  Object.keys(currencyInfo)
  

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(Amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(Amount * currencyInfo[to])

  }


  return (
      
    <>
     <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
      style={{ backgroundImage: `url("https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg")` }}
    >
           
      
           <div className='w-full'>

                  <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          
                        <form onSubmit={(e) => {
                          e.preventDefault()
                          convert()
                        }}>
            
                         <div className='w-full mb-1'>
                              <InputBox
                                label="from"
                                Amount={Amount}
                                CurrencyOption={options}
                                onCurrencyChange={(currency) => setFrom(currency)}
                                onAmountChange={(amount) => setAmount(amount)}
                                selectedCurrency={from}
                                />
                         </div>
            
                          <div className="relative w-full h-0.5">
                                <button onClick={swap} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2">Swap</button>
                          </div>
            
                          <div className='w-full mb-1'>
                          <InputBox
                              label="to"
                              CurrencyOption={options}
                              Amount={convertedAmount}
                              onCurrencyChange={(currency) => setTo(currency)}
                              selectedCurrency={to}
                              amountDisabled
                          />
                          </div>
            
            <button type='submit' className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'>Convert {from} to {to}</button>
            
                        </form>

                  </div>

            </div>

      </div>


     
    </>
   
  )
  
  
}

export default App
