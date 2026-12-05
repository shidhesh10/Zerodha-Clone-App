import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

  return(
    <nav className='navbar navbar-expand-lg border-bottom' style={{backgroundColor: "#FFF"}}>
      <div className="container p-2">
        <Link to="/" className='navbar-brand'>
          <img src="media/images/logo.svg" alt="Logo" style={{width:"25%"}}/>
        </Link>

        <div className='collapse navbar-collapse' id='navbarSupportedContent'>
          <ul className='navbar-nav flex-row justify-content-end w-100'>
            <li className='nav-item'>
              <Link to="/signup" className='nav-link custom-nav-link' aria-current="page">
                Signup
              </Link>
            </li>

            <li className='nav-item'>
              <Link to="/about" className='nav-link custom-nav-link'>
                About
              </Link>
            </li>

            <li className='nav-item'>
              <Link to="/product" className='nav-link custom-nav-link'>
                Product
              </Link>
            </li>

            <li className='nav-item'>
              <Link to="/pricing" className='nav-link custom-nav-link'>
                Pricing
              </Link>
            </li>

            <li className='nav-item'>
              <Link to="/support" className='nav-link custom-nav-link'>
                Support
              </Link>
            </li>
          </ul>
        </div>

        <div className="dropdown">
          <button
          className='btn menu-toggle'
          type='button'
          data-bs-toggle="dropdown"
          aria-expanded="false"
          >
            <i className="fa-solid fa-bars fa-lg"></i>
          </button>

          <div className="dropdown-menu dropdown-menu-end mega-menu mt-4">

          <div className="mega-top">
            <div className="row text-center">
              <div className="col-3">
                <Link to="#" style={{textDecoration:"none"}}>
                  <img src="media/images/kite-logo.svg" alt="Kite logo" style={{width:"32%"}} />
                  <h6>Kite</h6>
                  <p>Trading platform</p>
                </Link>
              </div>

              <div className="col-3">
                <Link to="#" style={{textDecoration:"none"}}>
                  <img src="media/images/console-logo.svg" alt="console logo" style={{width:"32%"}} />
                  <h6>Console</h6>
                  <p>Backoffice</p>
                </Link>
              </div>

              <div className="col-3">
                <Link to="#" style={{textDecoration:"none"}}>
                  <img src="media/images/kite-connect6-logo.svg" alt="Kite connect logo" style={{width:"32%"}} />
                  <h6>Kite Connect</h6>
                  <p>Trading APIs</p>
                </Link>
              </div>

              <div className="col-3">
                <Link to="#" style={{textDecoration:"none"}}>
                  <img src="media/images/coin-logo.svg" alt="Coin logo" style={{width:"32%"}}/>
                  <h6>Coin</h6>
                  <p>Mutual funds</p>
                </Link>
              </div>
            </div>

            <div className="mega-bottom">
              <div className="row">
                <div className="col-4">
                  <h6>Utilities</h6>
                  <Link to="#">Calculators</Link>
                  <Link to="#">Brokerage Calculator</Link>
                  <Link to="#">Margin Calculator</Link>
                  <Link to="#">SIP Calculator</Link>
                </div>

                <div className="col-4">
                  <h6>Updates</h6>
                  <Link to="#">Z-Connect blog</Link>
                  <Link to="#">Circulars / Bulletin</Link>
                  <Link to="#">IPOs</Link>
                  <Link to="#">Markets</Link>
                </div>

                <div className="col-4 d-flex flex-column justify-content-start">
                  <h6>Education</h6>
                  <div className="d-flex justify-content-start gap-4 ml-0">
                    <Link to="#" className='d-flex flex-column align-items-start text-decoration-none'>
                      <img src="media/images/varsity-logo.png" alt="varsity" />
                      Varsity
                    </Link>

                    <Link to="#" className='d-flex flex-column align-item-start text-decoration-none'>
                      <img src="media/images/tqna.png" alt="trading logo" />
                      Trading Q&A
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        </div>
      </div>
    </nav>
  );

}

export default Navbar;