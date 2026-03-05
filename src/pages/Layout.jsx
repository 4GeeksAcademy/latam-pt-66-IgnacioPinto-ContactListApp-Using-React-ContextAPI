import { Outlet } from "react-router-dom"
import ScrollToTop from "../components/ScrollToTop"
import { Home } from "./Home";
import { AddContact } from "../components/AddContact";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";


// Base component that maintains the navbar and footer throughout the page and the scroll to top functionality.
export const Layout = () => { // <-- Exportación nombrada
    return (
        <ScrollToTop>
            <Navbar />
                <Outlet />
            <Footer />
        </ScrollToTop>
    )
}