const NavBar = () => {
    return (
        <div>
            <nav className="navbar lg:navbar-expand bg-1 fg-2">
                <div className="container-fluid">
                    <a className="navbar-brand d-flex align-items-center" href="/index.html">
                        <img src="/public/images/shormi-logo-1.png" alt="Logo" className="navbar-logo d-inline-block align-text-top me-2" />
                    </a>
                    <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarNavMenu" aria-controls="navbarNavMenu" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" aria-hidden="true"></span>
                    </button>
                    <dialog className="drawer drawer-end" id="navbarNavMenu" aria-labelledby="navbarNavMenuLabel">
                        <div className="drawer-header">
                            <h5 className="drawer-title" id="navbarNavMenuLabel"></h5>
                            <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close">Menu</button>
                        </div>
                        <div className="drawer-body">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <a className="nav-link" id="burgers-filt" aria-current="page" href="#">Burgers</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="tekeburgers-filt" href="#">Tekeburgers</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="papas-filt" href="#">Papas</a>
                                </li>
                            </ul>
                        </div>
                    </dialog>
                </div>
            </nav>
        </div>
    )
}

export default NavBar