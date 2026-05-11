import React, { useState } from 'react'
import InputBox from './inputBox'
import useCurrencyInfo from '../hooks/useCurrencyInfo'
const CurrencyConversion = () => {
    const [amount,setAmount] = useState(0);
    const [from, setFrom] = useState('usd');
    const [to,setTo]  = useState('inr');
    const [convertedAmount, setConvertedAmount] = useState(0)

    const currencyInfo = useCurrencyInfo(from)
    const options = Object.keys(currencyInfo);

    const convert = ()=>{
        setConvertedAmount(amount * currencyInfo[to])
    }
     
    const swap = ()=>{
        setFrom(to);
        setTo(from);
        setConvertedAmount(amount)
        setAmount(convertedAmount);
    }
  return (
    <div className = "lg:w-3xl md:w-md sm:w-sm p-7 gap-8 h-full text-white flex flex-col items-center rounded-3xl  " 
    style={ {
        background: "transparent"
    } 
    } >  
    
      <div className = "w-full" >
        <div className = "w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30" >
            <form onSubmit={(e)=>{
                 e.preventDefault();
                 convert();
            }} >
                <div className ="w-full mb-1" >
                    <InputBox 
                    label = "From"
                    amount = {amount}
                    currencyOptions = {options}
                    onCurrencyChange = {(currency)=>{
                        setFrom(currency)
                    }}
                    onAmountChange = {(amount)=>setAmount(amount)}
                    selectedCurrency = {from }
                    />
                </div>
                <div className = "relative w-full h-0.5" >
                    <button type='button' className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-900 text-white rounded-lg hover:bg-gray-700 focus:outline-none w-20 h-8 cursor-pointer' onClick={swap} >
                    Swap
                    </button>
                </div>
                <div className = "w-full mb-1" >
                    <InputBox 
                    label = "To"
                    amount = {convertedAmount}
                    currencyOptions = {options}
                    onCurrencyChange = {(currency)=>{
                        setTo(currency)
                    }}
                    onAmountChange = {(amount)=>setConvertedAmount(amount)}
                    selectedCurrency = {to }
                    />
                </div>

                <button type='submit' className='w-full bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none py-2 cursor-pointer' >
                    Convert {from.toUpperCase()} to {to.toUpperCase()}
                </button>
            </form>
        </div>
      </div>
    </div>
  )
}

export default CurrencyConversion
