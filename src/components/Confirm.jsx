import React, { useContext } from 'react'
import TransContext from '../context/TransContext'

const Confirm = () => {
  const {confirm,remove,trans,id, handleConfirm,model}=useContext(TransContext)
  return (
    <div 
    className={
        confirm
          ? "absolute flex p-6 items-center justify-center mt-12 my-6 w-full top-0 z-30 min-h-screen"
          : "hidden"
      }
    >
      <div
        className="px-5 py-7 md:px-20 md:py-15 rounded-4xl bg-white shadow-gray-500 shadow-2xl duration-200"
      >
        <p className="text-center text-2xl font-extrabold md:text-4xl">Are You Sure? </p>
        <span className=" flex justify-center gap-5 md:gap-10">
          <button onClick={()=>{
            handleConfirm()
          }} className="py-3 px-5 text-white text-xl font-bold mt-8  bg-emerald-500 rounded-3xl">Cancel</button>
          <button onClick={()=>{
            
            remove(id)
          }} className=" py-3 px-5 text-white text-xl font-bold mt-8  bg-emerald-500 rounded-3xl">Delete</button>
        </span>
      </div>
    </div>
  )
}

export default Confirm
