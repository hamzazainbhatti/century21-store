import { useDispatch } from "react-redux";
import { openModal, setAuthType } from "@/state/modal/modalSlice";
import { User, UserCircle } from "lucide-react";

export default function SignupLoginUser({ controlStyles }) {
  const dispatch = useDispatch();
  const handleAuth = (authType) => {
    dispatch(openModal("auth"));
    dispatch(setAuthType(authType));
  };

  return (
    <div className="flex flex-col justify-center items-center px-[0.6em]">
      <div className="hidden md:flex xl:hidden h-[2.2em]">
        <button className="ml-[0.1em] p-[0.35em] hover:bg-current/20 rounded-full">
          <UserCircle
            className="h-full w-auto aspect-square cursor-pointer"
            onClick={() => handleAuth("login")}
          />
        </button>
      </div>
      <button
        className={`flex md:hidden xl:flex flex-row h-[2.5em] py-[0.3em] pl-[0.3em] pr-[0.5em] rounded-full items-center justify-center hover:bg- font-medium hover:bg-current/15 cursor-pointer`}
        onClick={() => handleAuth("login")}
      >
        <User strokeWidth={"0.07em"} className="h-full w-auto aspect-square" />
        <div className="flex flex-col justify-center items-start">
          <span className="text-[0.5em] text-current/80">
            Signin / Register
          </span>
          <span className="text-[0.7em]">Orders & Account</span>
        </div>
      </button>
    </div>
  );
}
