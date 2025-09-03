import React from 'react'

const MainLoader = () => {
  return (
    <div className='h-full flex flex-col items-center justify-center'>
      <span className="loading loading-spin loading-5xl mb-2"></span>
      <p className='text-gray-100 font-semibold text-2xl'>Please Wait ...</p>
    </div>
  )
}

export default MainLoader
