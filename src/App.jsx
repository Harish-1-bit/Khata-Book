import React, { useState } from "react";
import Navbar from "./components/Navbar";
import DashBoard from "./components/DashBoard";
import ListGroup from "./components/ListGroup";
import Modal from "./components/Modal";
import { FaPlus } from "react-icons/fa";
import { GrTransaction } from "react-icons/gr";
import Confirm from "./components/Confirm";

const App = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleModal = () => {
    setModalOpen(modalOpen ? false : true);
  };
  const [confirm, setConfirm] = useState(false);


  const [id,setId]=useState("")
  const handleConfirm = (id) => {
    setConfirm(confirm ? false : true);
    setId(id)
  };
  const [trans, setTrans] = useState([]);

  const [edit, setEdit] = useState({
    trans: {},
    isedit: false,
  });

  const add = (text) => {
    setTrans([text, ...trans]);
  };

  const remove = (id) => {
    setTrans(trans.filter((tran) => tran.id !== id));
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
      trans.map((trans) => {
        if (trans.id === update.id) {
          return update;
        } else {
          return trans;
        }
        setEdit({
          trans: {},
          isedit: false,
        });
      })
    );
  };
  return (
    <>
      <Navbar />
      <div
        className={modalOpen ? "p-12 blur duration-200" : "p-12 duration-200 "}
      >
        <DashBoard trans={trans} />
        <ListGroup trans={trans} remove={remove} edittrans={edittrans} handleConfirm={handleConfirm} />
      </div>

      <Modal
        modalOpen={modalOpen}
        handleModal={handleModal}
        add={add}
        trans={trans}
        edit={edit}
        update={update}
      />
      <Confirm confirm={confirm}
      handleConfirm={handleConfirm}
      id={id}
      remove={remove}
      trans={trans}
        className={modalOpen ? "p-12 blur duration-200" : "p-12 duration-200 "}

      />
      <button
        onClick={() => handleModal()}
        className="bg-emerald-600 text-white text-sm py-1.5 px-4 cursor-pointer rounded-full fixed bottom-10 left-5 font-bold hover:bg-emerald-500"
      >
        <h1> + Add New Transaction </h1>
      </button>
    </>
  );
};

export default App;
