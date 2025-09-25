import React from "react";


const Navbar = () => {

    return <div className="nav-room">
        <div className="logo ">Finta</div>
        <div>
            <div style={{ display: "flex" }}>

                <ul className="nav-link">
                    <li>
                        <a href="#">Guide</a>
                    </li>
                    <li>
                        <a href="#">Pricing</a>
                    </li>
                    <li>
                        <a href="#">Login</a>
                    </li>
                    <li>
                        <button className="btn" style={{ display: "block" }}>Start free trial</button>

                    </li>
                </ul>
            </div>
        </div>

    </div>
}

export default Navbar