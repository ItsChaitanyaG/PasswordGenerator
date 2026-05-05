import { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {

    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if(numAllowed) str += '0123456789';
    if(charAllowed) str += '!@#&*-_';

    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random()* str.length+1);
      pass += str.charAt(char);
    }

    setPassword(pass);

  }, [length, numAllowed, charAllowed, setPassword]);

  const copyPassword = useCallback(() => {
    window.navigator.clipboard.writeText(password);
  }, [password])

  useEffect(() => {
    passwordGenerator();
  }, [])
  // length, numAllowed, charAllowed, passwordGenerator

  return (
    <>
      <div className='w-max max-w-max mx-auto shadow-md rounded-lg p-4 my-8 text-orange-500 font-bold bg-gray-700'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
            <input
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3 bg-gray-300'
            placeholder='password'
            readOnly
            ref={passwordRef}
            />

            <button
            onClick={copyPassword}
            className='outline-none bg-blue-400 text-white px-3 py-0.5 shrink-0'>Copy</button>

        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1 text-white'>
            <input
            type='range'
            min={6}
            max={20}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>

          <div className='flex items-center gap-x-1 text-white'>
            <input
            type="checkbox"
            defaultChecked={numAllowed}
            id='numberInput'
            onChange={() => {setNumAllowed((prev) => !prev)}}
            />
            <label>Numbers</label>
          </div>

          <div className='flex items-center gap-x-1 text-white'>
            <input
            type="checkbox"
            defaultChecked={charAllowed}
            id='numberInput'
            onChange={() => {setCharAllowed((prev) => !prev)}}
            />
            <label>Characters</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <button 
            className='outline-none bg-amber-700 text-white px-3 py-0.5 shrink-0'
            onClick={passwordGenerator}
            >Generate</button>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
