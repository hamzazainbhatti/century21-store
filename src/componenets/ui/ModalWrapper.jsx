export default function ModalWrapper({ children }) {
  return (
    <div className="absolute z-40 inset-0 flex justify-center items-center w-screen h-screen backdrop-blur-3xl">
      {children}
    </div>
  );
}
