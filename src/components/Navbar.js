// import { Link } from "react-router";


export default function Navbar(props) {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}
    >
    <div className="container-fluid">
        <a className="navbar-brand" href={"/"}>{" "}TextUtils{" "}</a>

        <button className="navbar-toggler"  type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href={"/home"}>{" "}Home{" "}</a>
            </li>

            {/* <li className="nav-item">
              <a className="nav-link" href={"/about"}>{" "} About{" "}</a>
            </li> */}
          </ul>

          <form className="d-flex" role="search">
            <input id="search"  className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />

            <button className="btn btn-outline-success" type="submit">{" "}Search{" "}
            </button>
          </form>

             {/* --- SUN / MOON SWITCH STARTS HERE --- */}
            <div className={`ms-4 d-flex align-items-center text-${props.mode === 'light' ? 'dark' : 'light'}`}>
              <label className="theme-switch me-2" htmlFor="checkbox">
                    <input type="checkbox" id="checkbox" onClick={props.toggleMode} defaultChecked={props.mode === 'dark'} />
                    <div className="slider round"></div>
              </label>
              <span className="fw-semibold">
                    {props.mode === 'light' ? 'Light Mode' : 'Dark Mode'}
              </span>
            </div>
            {/* --- SUN / MOON SWITCH ENDS HERE --- */}

        </div>
      </div>
    </nav>
  );
}
