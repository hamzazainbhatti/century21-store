export default function SidebarWrapper({ children }) {
  return (
    <div className="absolute grid z-50 inset-0 w-screen h-screen backdrop-blur-3xl">
      {children}
    </div>
  );
}
