import React, { useState } from 'react'
import ContectFrom from './components/ContectFrom'
import ContectList from './components/ContectList'

const App = () => {

  const [contects , setcontects] = useState([])

  return (
    <div className='p-8 max-w-[1440px] mx-auto grid grid-cols-3 gap-[70px]'>
      <div className='col-span-1 space-y-4'>
        <h1 className='text-[32px] font-bold mb-10 text-[#00277A]'>Contect Management</h1>
        <ContectFrom contects={contects} setcontects={setcontects}/>
      </div>

      <div className='col-span-2'>
        <ContectList contects={contects} setcontects={setcontects}/>
      </div>
      
    </div>
  )
}

export default App