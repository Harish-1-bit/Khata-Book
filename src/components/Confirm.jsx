import React from 'react'

const Confirm = ({confirm,remove,trans,id, handleConfirm}) => {
  return (
    <div 
    className={
        confirm
          ? "absolute flex p-6 items-center justify-center mt-12 my-6 w-full top-0 z-30 min-h-screen"
          : "hidden"
      }
    >
      <div
        className=" px-20 py-24 rounded-4xl bg-white shadow-xl"
      >
        <p className="text-center text-4xl font-extrabold">Are You Sure? </p>
        <span className=" flex justify-center gap-10">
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
