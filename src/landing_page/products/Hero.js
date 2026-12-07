/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';

function Hero() {
    return ( 
        <div className="container border-bottom mt-5">
            <div className='text-center mt-5 pb-4'>
                <h1 className='fs-3 mb-3 text-body-secondary'>Zerodha Products</h1>
                <h3 className='fs-4 fw-normal mt-3 text-muted'>Sleek, modern, and intuitive trading platforms</h3>
                <p className='fs-6 mt-4 text-muted'>Check out our <a href="#" className='text-decoration-none '>investment offerings <i className="fa-solid fa-arrow-right-long"></i></a>  </p>
            </div>
        </div>
     );
}

export default Hero;