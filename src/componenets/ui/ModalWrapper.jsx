export default function ModalWrapper({ children }) {
  return (
    <div className="absolute z-100 inset-0 flex justify-center items-center w-screen h-screen backdrop-blur-sm">
      {children}
    </div>
  );
}
