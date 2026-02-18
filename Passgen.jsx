import  {useState, useCallback, useEffect } from 'react'

const Passgen = () => {

    const [length, setLength] = useState(8)
    const [number, setNumbers] = useState(false)
    const [char, setChars] = useState(false)
    const [password, setPassword] = useState('')

    const Generator = useCallback(() => {
        let pass = ''
        let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

        if (number) str += "1234567890"
        if (char) str += "!@#$%^&*()_+"

        for (let i = 0; i < length; i++){
            const rand = Math.floor(Math.random() * str.length + 1)  
            pass+=str.charAt(rand)
        }

        setPassword(pass)
        
    },[length , number , char ])

    useEffect(() => {
        Generator()
    }, [length, number, char])
    
    const copy = () => {
        navigator.clipboard.writeText(password)
    }


  return (
      <>
          <div className='bg-black w-full h-screen flex justify-center '>
              <div className='bg-slate-800 absolute top-12 h-60 w-120 rounded-3xl       flex  justify-center'>
                  <div>
                      <p className='text-white text-xl absolute right-37 top-4'>Password Generator</p>
                  </div>

                  <div>
                      <input type="text" value={password} readOnly className='text-orange-400 p-2 rounded-xl h-8 w-80 absolute right-20 top-16 bg-white ' />

                      <button onClick={copy} className='bg-blue-700 absolute left-85 top-16 h-8 w-15 pb-1  text-white text-xl  rounded-r-xl active:bg-blue-950 transition-colors duration-150
                     '>copy</button>
                  </div>

                 <div className="absolute top-40 w-full flex justify-between items-center    px-6">

                        <div className="flex items-center gap-3">
                          <input min={6} max={16} className='cursor-pointer'
                          onChange={(e) => setLength(e.target.value)}    type="range" />
                          <label  className='text-orange-400'>Length:{length}</label>
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked={number} onChange={()=> setNumbers((prev) => !prev)} value={setNumbers} />
                            <label className='text-orange-400'>Numbers</label>
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked={char} onChange={()=> setChars((prev) => !prev)}  value={setChars}/>
                            <label className='text-orange-400'>Characters</label>
                        </div>

                 </div>


               </div>
            </div>
      </>
  )
}

export default Passgen