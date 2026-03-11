"use client";
interface modalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => boolean | void;
  children: React.ReactNode;
}

const Modal: React.FC<modalProps> = ({ openModal, setOpenModal, children }) => {
  return (
    <dialog id="my_modal_3" className={`modal ${openModal ? "modal-open" : ""}`}>
      <div className="modal-box">
        <form method="dialog" className="py-4">
          <button onClick={() => setOpenModal(false)} className="btn btn-sm btn-ghost absolute right-1 top-1">
            ✕
          </button>
        </form>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
