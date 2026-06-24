import NavBar from "../components/NavBar";
import {useState} from "react";
import SideBar from "../components/Sidebar.jsx";

function Layout({ children }) {
    const [open,setOpen] = useState(true)
    return (
        <>
            <NavBar />
            <SideBar open={open} setOpen={setOpen}/>

            <div className={`content ${open ? "open" : "closed"}`}>
                {children}
            </div>
        </>
    );
}

export default Layout;