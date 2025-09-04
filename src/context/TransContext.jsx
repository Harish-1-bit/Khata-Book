import { createContext, useContext } from "react";
import React, { useState } from "react";


const TransContext=createContext()


export const TransProvider = ({ children }) => {



        
     
        const [id,setId]=useState("")
        
        
          
  const [edit, setEdit] = useState({
    trans: {},
    isedit: false,
  });


const [trans, setTrans] = useState([]);



  const add = (text) => {
      setTrans([text, ...trans]);
  };


const [modalOpen, setModalOpen] = useState(false);

  const handleModal = () => {
    setTimeout(() => {
      setModalOpen(modalOpen ? false : true);
    }, 50);
  };


  const [confirm, setConfirm] = useState(false);

  const handleConfirm = (id) => {
    setTimeout(() => {
      setConfirm(confirm ? false : true);
    handleModal()
    setId(id)
    }, 50);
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