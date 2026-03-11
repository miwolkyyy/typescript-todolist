"use client";
import { addTodo } from "@/api";
import React, { SubmitEventHandler, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Modal from "./Modal";
import { useRouter } from "next/navigation";

function AddTask() {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [inVal, setInVal] = useState<string>("");
  const router = useRouter();

  const handleSubmitNewTodo: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    const newTask = {
      id: uuidv4(),
      task: inVal,
    };
    await addTodo(newTask);
    setInVal("");
    router.refresh();
  };
  return (
    <div>
      <button
        className="btn w-[320px] text-xl bg-white text-shadow-[2px_2px_0_oklch(78%_0.154_211.53)] text-black [box-shadow:4.5px_5.5px_0_var(--color-base-300)] border-none transition-all active:translate-x-[2.8px] active:translate-y-[2.8px]"
        onClick={() => setOpenModal(true)}
      >
        create task
      </button>
      <Modal openModal={openModal} setOpenModal={setOpenModal}>
        <form className="flex gap-3 items-center justify-center" onSubmit={handleSubmitNewTodo}>
          <input type="text" placeholder="Nama" className="input input-bordered  bg-black [box-shadow:4.5px_5.5px_0_var(--color-base-300)] text-white focus:outline-none" onChange={(e) => setInVal(e.target.value)} value={inVal} />
          <button className="btn bg-black [box-shadow:4.5px_5.5px_0_var(--color-base-300)] text-white">Simpan</button>
        </form>
      </Modal>
    </div>
  );
}

export default AddTask;
