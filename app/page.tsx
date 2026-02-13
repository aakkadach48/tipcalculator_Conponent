"use client";
import { useState } from 'react';

interface Input {
  bill: string;
  setBill: (value: string) => void;
  tipPercent: number;
  setTipPercent: (value: number) => void;
  calculate: () => void;
}

const InputSection = ({ bill, setBill, tipPercent, setTipPercent, calculate }: Input) => {
  return (
        <div className="space-y-10">
          <div className="flex items-center gap-6">
            <label className='text-4xl font-bold w-24 text-gray-700'>Bill</label>
            <input 
              type="number" 
              placeholder="0"
              value={bill}
              onChange={(e)=>setBill(e.target.value)}
              className='text-3xl w-full text-gray-800 font-bold bg-white border-2 border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-blue-400 transition-all shadow-sm'/>
          </div>

          <div className="flex items-center gap-6">
            <label className='text-4xl font-bold w-24 text-green-400 '>Tip</label>
            <button onClick={()=>setTipPercent(5)}
              className={`h-18 w-41 text-3xl font-bold transition-all rounded-xl px-4 py-4 shadow-sm border-2 ${tipPercent === 5 
                  ? 'bg-green-400 text-white border-green-500 scale-105' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-200'
              }`}>
              5%
            </button>
          </div>

          <button onClick={calculate}
            className="text-3xl w-full bg-orange-300 border-2 border-orange-400 rounded-xl px-4 py-5 font-bold text-white hover:bg-orange-500 hover:shadow-md transition-all mt-6 shadow-sm active:scale-95">
            Calculate
          </button>
        </div>
  );
};

interface Display {
  tipTotal: number;
  billTotal: number;
}
const DisplaySection = ({ tipTotal, billTotal }: Display) => {
    return (
      <div className="space-y-8 flex flex-col justify-center py-4 rounded-xl bg-gray-50/50 p-6 border border-gray-100">
          <div className="flex items-center justify-between gap-4">
             <label className='text-3xl font-bold text-sky-500'>Tip Total</label>
             <div className="text-5xl w-60 bg-indigo-50 border-2 border-indigo-100 rounded-xl px-4 py-5 font-black text-sky-500 text-right shadow-inner">
                {tipTotal.toLocaleString()}
             </div>
          </div>

          <div className="flex items-center justify-between gap-4">
             <label className='text-3xl font-bold text-indigo-500'>Bill Total</label>
             <div className="text-5xl w-60 bg-indigo-50 border-2 border-indigo-100 rounded-xl px-4 py-5 font-black text-indigo-500 text-right shadow-inner">
                {billTotal.toLocaleString()}
             </div>
          </div>
        </div>
  );
};

export default function TipCalculator() {
  const [bill, setBill] = useState('');
  const [tipPercent, setTipPercent] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  const calculate = () => {
    const numBill = parseFloat(bill) || 0;
    const tip = (numBill * tipPercent) / 100;
    const total = numBill + tip;
    setTipTotal(tip);
    setBillTotal(total);
  };
  return (
    <main className="min-h-screen bg-gray-50 p-10 flex flex-col items-center font-sans text-gray-800">
      <h1 className="text-4xl font-extrabold text-blue-600 mb-16 drop-shadow-sm bg-sky-100 rounded-xl px-4 py-4 border-2 border-sky-300">
        Tip Calculator
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-5xl bg-white p-8 rounded-2xl shadow-lg">
      <InputSection 
            bill={bill}
            setBill={setBill}
            tipPercent={tipPercent}
            setTipPercent={setTipPercent}
            calculate={calculate}/>
        <DisplaySection 
            tipTotal={tipTotal}
            billTotal={billTotal}/>
      </div>
    </main>
  );
}