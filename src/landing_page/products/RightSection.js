/* eslint-disable jsx-a11y/alt-text */
/* eslint-disabled jsx-a11y/anchor-is-valid */
import React from 'react';

function RightSection() {
    return ( 
        <div className="container">
            <div className="row">
                <div className="col-6 mt-6">
                    <h1>Console</h1>
                    <p>The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.</p>
                    <a href="#" className='text-decoration-none'>Learn More <i className="fa-solid fa-arrow-right-long"></i> </a>
                </div>

                <div className="col-6">
                    <img src="media/images/console.png" />
                </div>
            </div>
        </div>
     );
}

export default RightSection;