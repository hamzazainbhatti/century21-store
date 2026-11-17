import useScrollbar from "@/hooks/useScrollbar";
import Header from "@/componenets/Header/Header.jsx";
import AnnouncementBar from "@/componenets/AnnouncementBar";
import Footer from "@/componenets/Footer";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet } from "react-router";

function App() {
  const scrollbarProps = useScrollbar();
  const isDark = useSelector((state) => state.theme.isDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.querySelector('meta[name="theme-color"]').content = isDark
      ? "#000000"
      : "#ffffff";
  }, [isDark]);

  return (
    <div className="flex h-dvh min-w-0 flex-col">
      <Header {...scrollbarProps} />
      <main
        className="scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto"
        {...scrollbarProps}
      >
        <AnnouncementBar />
        <Outlet />
        <Footer scrollbarProps={scrollbarProps} />
      </main>
    </div>
  );
}

export default App;
