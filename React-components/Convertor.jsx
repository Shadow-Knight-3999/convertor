import React from 'react'

const Convertor = () => {
  return (
      <div className='w-full min-h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
      style={{ backgroundImage: `url("https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg")`}}>
      
      
      <div className='relative w-[500px] h-[320px] rounded-xl 
        bg-white/20 backdrop-blur-md border border-white/30 
        flex flex-col justify-center gap-6 p-6'>

       
        <div className='bg-white h-[100px] w-full rounded-xl 
          flex justify-between items-center p-4 shadow-md'>
          
          <div>
            <p className='text-gray-500 text-sm'>From</p>
            <input
              type="number"
              placeholder="0"
              className='outline-none text-lg font-semibold w-32'
            />
          </div>

          <div className='text-right'>
            <p className='text-gray-500 text-sm'>Currency Type</p>
            <select className='outline-none bg-transparent font-medium'>
              <option>USD</option>
              <option>INR</option>
              <option>EUR</option>
            </select>
          </div>
        </div>

        
        <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20'>
          <button className='
            bg-blue-700 
            hover:bg-blue-800 
            active:scale-95 active:bg-blue-900
            transition-all duration-200 ease-in-out
            text-white 
            h-12 w-24 
            rounded-lg 
            shadow-lg
          '>
            swap
          </button>
        </div>

        
        <div className='bg-white h-[100px] w-full rounded-xl 
          flex justify-between items-center p-4 shadow-md'>
          
          <div>
            <p className='text-gray-500 text-sm'>To</p>
            <input
              type="number"
              placeholder="0"
              className='outline-none text-lg font-semibold w-32'
            />
          </div>

          <div className='text-right'>
            <p className='text-gray-500 text-sm'>Currency Type</p>
            <select className='outline-none bg-transparent font-medium'>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Convertor
