import {useState, useEffect} from 'react'


function App() {

    const [length, setLength] = useState(8)
    const [number, setNumber] = useState(false)
    const [special, setSpecial] = useState(false)
    const [password, setPassword] = useState('abcdefgh')
    // const [copied, setCopied] = useState(false)
    const [strength, setStrength] = useState(1)

    const small = 'abcdefghijklmnopqrstuvwxyz';
    const numeric = '0123456789'
    const specialNumber = '!@#$%^&*()_-+{}]['

    useEffect(() => {
        let text = '';

        let cnt = 1;
        text += small;
        if(number === true) text += numeric;
        if(special === true) text += specialNumber;

        let numericFlag = false;
        let specialFlag = false;
        let pass = ''

        for(let i = 0; i<length; i++) {
            const idx = Math.floor(Math.random() * text.length);
            if (idx >= 26 && idx < 36 && (!numericFlag)) {
                cnt += 1
                numericFlag = true;
            }
            if(idx >= 36 && !specialFlag) {
                cnt += 1
                specialFlag = true;
            }
            pass += text.charAt(idx);
        }
        setStrength(cnt);
        setPassword(pass);

    }, [length, number, special])


  return (
    <>
      <div className='min-h-xl w-140 bg-gray-400 rounded shadow-lg p-4 '>
          <input
          type='text'
          value={password}
          disabled
          className={`p-2 w-100 border rounded shadow-lg bg-white`}/>

          <button className='p-2 bg-sky-300 rounded border cursor-pointer'
          onClick = {() => {
              navigator.clipboard.writeText(password);
              alert('copied !');
          }}
          >
              Copy

          </button>

          <div className='mt-7 flex gap-10 '>

              <div className='flex items-center justify-center gap-2'>
                  <input
                      type='range'
                      min={1}
                      max={20}
                      onChange={(e) => setLength(Number(e.target.value))}
                  />
                  <p>Length : {length} </p>
                  <p className={`${strength >= 3 ? 'text-green-200' : strength >= 2 ? 'text-blue-900' : 'text-red-800'} `}>{strength >= 3 ? 'Strong' : strength >= 2 ? 'Medium' : 'weak'}</p>
              </div>
              <div className='flex gap-2 items-center justify-center'>
                  <input
                  type='checkbox'
                  onChange={() => {
                      setNumber(!number)
                  }}
                  className='bg-sky-300 rounded border rounded shadow-lg'/>
                  <p>Numeric</p>
              </div>

              <div className='flex gap-2 items-center justify-center'>
                  <input
                  type='checkbox'
                  onChange={() => setSpecial(!special)}
                  className='bg-sky-300 rounded border rounded shadow-lg'/>

                  <p>Special</p>
              </div>
          </div>
      </div>
    </>
  )
}

export default App
