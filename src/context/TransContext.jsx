import { createContext, useContext } from "react";
import React, { useState } from "react";


const TransContext=createContext()


export const TransProvider = ({ children }) => {



        const [modalOpen, setModalOpen] = useState(false);
     
        const [id,setId]=useState("")
        
          const [confirm, setConfirm] = useState(false);
          
  const [edit, setEdit] = useState({
    trans: {},
    isedit: false,
  });


const [trans, setTrans] = useState([
  {
    id: 1,
    detail: "Sample Transaction",
    amount: 1000,
  },
]);



  const add = (text) => {
    setTrans([text, ...trans]);
  };




  const handleModal = () => {
    setModalOpen(modalOpen ? false : true);
  };




  const handleConfirm = (id) => {
    setConfirm(confirm ? false : true);
    setId(id)
  };





  const remove = (id) => {
    setTrans(trans.filter((trans) => trans.id !== id));
    handleConfirm()
  };

  const edittrans = (trans) => {
    handleModal();
    setEdit({
      trans: trans,
      isedit: true,
    });
  };

const update = (update) => {
  setTrans(
    trans.map((tran) => (tran.id === update.id ? update : tran))
  );
  setEdit({
    trans: {},
    isedit: false,
  });
};







    return (
        <TransContext.Provider value={ { edit, trans,add,remove,edittrans,update,handleConfirm,handleModal,modalOpen,confirm,id }}>
            {children}
        </TransContext.Provider>
    );
}


export default TransContext