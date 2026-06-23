"use client";
import { store } from "@/store/store";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RouterGuard } from "./routeGaurd";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <ToastContainer position="top-right" />
      <Provider store={store}>
        <RouterGuard>
           {children}
          </RouterGuard>
        </Provider>
    </>
  );
};

export default Layout;
