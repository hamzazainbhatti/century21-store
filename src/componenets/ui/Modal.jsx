import { closeModal } from "@/state/modal/modalSlice";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import AuthForm from "@/componenets/AuthForm";

export default function Modal() {
  const isModalOpened = useSelector((state) => state.modal.isOpened);
  const modalType = useSelector((state) => state.modal.modalType);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col border-2 bg-secondary text-primary text-[2vw]">
      <button
        className="flex flex-row justify-end w-full p-[0.3em] cursor-pointer text-current hover:text-current/70"
        onClick={() => dispatch(closeModal())}
      >
        <X />
      </button>
      {(modalType === "auth" && isModalOpened ? <AuthForm /> : null) ||
        (modalType === "addToCart" && isModalOpened ? (
          <div className="flex flex-col px-[1em] pb-[1em]">
            <h1 className="w-full">Hello How are you, what's your name</h1>
          </div>
        ) : null)}
    </div>
  );
}
