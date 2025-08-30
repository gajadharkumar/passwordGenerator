import { useState,useCallback,useEffect,useRef } from 'react'

import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed,setNumberAllowed]=useState(false)
  const [charAllowed,setCharAllowed]=useState(false)
  const[password,setPassword]=useState("");


  const passowrdref=useRef(null)


  const passwordGenerator=useCallback(()=>{

    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*(){}[]?/|"
   for(let i=1; i<=length; i++){
    let char= Math.floor(Math.random()*str.length+1)
    pass+=str.charAt(char)
   }
   setPassword(pass)



   },[length,numberAllowed,charAllowed,setPassword])

   const copyPassowrdToClibboard=useCallback(()=>{
    passowrdref.current?.select()
    window.navigator.clipboard.writeText(password)
   },[password])

   useEffect(()=>{

    passwordGenerator()
   },[length,numberAllowed,charAllowed,passwordGenerator])



  return (
    <>
       <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-5 my-8 bg-gray-700 text-orange-500'>test

          <div className='flex shadow rounded-2xl overflow-hidden mb-4 bg-white'>
            <input type="text" 
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='passowrd'
            readOnly
            ref={passowrdref}
            
            
            />
            <button
            onClick={copyPassowrdToClibboard}
             className='bg-blue-500 outline-none text-white px-3 py-0.5 shrink-0'>Copy</button>
          </div>
             <div className='flex text-sm gap-x-2'>
               <div className='flex text-center gap-x-1'>
                <input type="range" 
                min={6}
                max={100}
                value={length}
                onChange={(e)=>{setlength(e.target.value)}}
                className='cursor-pointer'
                
                />
                <label >length</label>
               </div>
                <div className='flex text-center gap-x-1'>
                  <input type="checkbox"
                  
                  defaultChecked={numberAllowed}
                  id='numberInput'
                  onChange={()=>{setNumberAllowed((prev)=>!prev);

                  }}
                  
                  />
                  <label >number</label>
                </div>
                <div className='flex text-center gap-x-1'>
                  <input type="checkbox"
                  
                  defaultChecked={charAllowed}
                  id='charterInput'
                  onChange={()=>{setCharAllowed((prev)=>!prev);

                  }}
                  
                  />
                  <label >character</label>
                </div>
             </div>
       </div>
    </>
  )
}

export default App
