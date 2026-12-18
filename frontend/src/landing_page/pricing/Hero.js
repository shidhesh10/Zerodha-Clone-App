import React from 'react';

function Hero() {
    return ( 
        <div className="container" style={{width:"60%"}}>
            <div className="row text-center mt-5">
                <h1 className='fs-3 mt-5'>Charges</h1>
                <h2 className='fs-4 text-body-secondary fw-normal mb-3' style={{opacity:"0.75"}}>List of all charges and taxes</h2>
            </div>
            <div className="row text-align-center mt-5">
                <div className="col text-center">
                    <img src="media/images/pricing-eq.svg" style={{width:"70%"}}/>
                    <h1 className='fs-3 mt-4'>Free equity delivery</h1>
                    <p className='text-body-secondary mt-4' style={{opacity:"0.75", fontWeight:"500"}}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>

                <div className="col text-center">
                    <img src="media/images/pricingtwenty.svg" style={{width:"70%"}}/>
                    <h1 className='fs-3 mt-4'>Intraday and F&O trades</h1>
                    <p className='text-body-secondary mt-4' style={{opacity:"0.75", fontWeight:"500"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>

                <div className="col text-center">
                    <img src="media/images/pricing-eq.svg" style={{width:"70%"}}/>
                    <h1 className='fs-3 mt-4'>Free direct MF</h1>
                    <p className='text-body-secondary mt-4' style={{opacity:"0.75", fontWeight:"500"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;