"use client";

import { CiTrash } from "react-icons/ci";
import { FiEdit } from "react-icons/fi";
import Modal from "./Modal";
import { useRouter } from "next/navigation";
import React, { SubmitEventHandler, useState } from "react";
import { deleted, edited } from "@/api";
import { ITask } from "@/type/type";

interface IButtons {
  task: ITask;
}

const Buttons: React.FC<IButtons> = ({ task }) => {
  const router = useRouter();

  // react
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false);
  const [editTask, setEditTask] = useState<string>(task.task);

  // handle deleted

  const HandleDeleted = async (id: string) => {
    await deleted(id);
    router.refresh();
  };

  const handleEdit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    await edited({
      id: task.id,
      task: editTask,
    });
    setOpenModalEdit(false);
    router.refresh();
  };

  return (
    <div className="flex gap-3">
      <FiEdit size={20} color="blue" onClick={() => setOpenModalEdit(true)} />
      <CiTrash size={20} color="red" className="cursor-pointer" onClick={() => HandleDeleted(task.id)} />
      <Modal openModal={openModalEdit} setOpenModal={setOpenModalEdit}>
        <form className="flex gap-3 items-center justify-center" onSubmit={handleEdit}>
          <input type="text" placeholder="Nama" className="input input-bordered  bg-black [box-shadow:4.5px_5.5px_0_var(--color-base-300)] text-white focus:outline-none" onChange={(e) => setEditTask(e.target.value)} value={editTask} />
          <button className="btn bg-black [box-shadow:4.5px_5.5px_0_var(--color-base-300)] text-white">Simpan</button>
        </form>
      </Modal>
    </div>
  );
};

export default Buttons;
