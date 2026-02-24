import { Outlet } from "react-router-dom";
import Header from "../component/header/Header.jsx";
import SiteFooter from "../component/footer/SiteFooter.jsx";

function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <SiteFooter year={new Date().getFullYear()} />
    </>
  );
}

export default MainLayout;
