import {Link} from "react-router";


export function Navbar() {
    return (
        <nav className="navbar navbar-expand-sm border-bottom ">
            <div className="container">
                <Link className="navbar-brand" to="#">Snob Logo</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#collapsibleNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavbar">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <Link  className="nav-link" to="#">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="#">Services</Link>
                        </li>
                        <li className="nav-item">
                            <Link  className="nav-link" to="#">About</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}