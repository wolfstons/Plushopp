import { NavLink, Outlet } from "react-router";

function Layout(){
    return(
        <>
            <header>
                <h1>Plushopp</h1>
                <nav>
                    <NavLink to="/" end>Publikus</NavLink>
                    <NavLink to="/admin">Admin</NavLink>
                    <NavLink to="/kosar">Kosár</NavLink>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}

export default Layout;