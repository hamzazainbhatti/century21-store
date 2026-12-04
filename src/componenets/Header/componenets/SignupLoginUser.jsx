import { UserCircle } from "lucide-react";
import { useDispatch } from "react-redux";
import { openModal, setAuthType } from "@/state/modal/modalSlice";

export default function SignupLoginUser({ controlStyles }) {
  const dispatch = useDispatch();
  const handleAuth = (authType) => {
    dispatch(openModal("auth"));
    dispatch(setAuthType(authType));
  };

  return (
    <div className="flex items-center">
      <div className="flex h-[2.75em] lg:hidden">
        <button className="ml-[0.1em] p-[0.6em] hover:bg-current/20 rounded-full">
          <UserCircle
            className="h-full w-auto aspect-square cursor-pointer"
            onClick={() => handleAuth("login")}
          />
        </button>
      </div>
      <div className="h-full flex flex-row max-lg:hidden justify-center px-[0.6em] py-[1.2em] gap-[0.8em] font-medium">
        <button
          className={`flex flex-col justify-center px-[1em] rounded-[0.5em] border-2 ${controlStyles.headerBorder} ${controlStyles.inverseControlBackgroundHover} ${controlStyles.inverseControlForegroundHover} cursor-pointer`}
          onClick={() => handleAuth("login")}
        >
          <p className="text-[0.9em]">LOGIN</p>
        </button>
        <button
          className={`flex flex-col justify-center px-[1em] rounded-[0.5em] border-2 ${controlStyles.headerBorder} cursor-pointer ${controlStyles.inverseControlBackground} ${controlStyles.inverseControlForeground} ${controlStyles.doubleInverseControlHover}`}
          onClick={() => handleAuth("signup")}
        >
          <p className="text-[0.9em]">SIGN UP</p>
        </button>
      </div>
    </div>
  );
}
