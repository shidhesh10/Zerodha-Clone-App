import React from 'react';

function Universe() {
    return ( 
        <div className="container" style={{maxWidth:"60%"}}>
            <div className="row text-center">
                <h1 className='fs-4 mt-5 mb-4 text-body-secondary'>
                    The Zerodha Universe
                </h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>

            <div className="row mb-5 mt-5">
                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/zerodhaFundHouse.png" className='productImg p-2' />

                        <p className='productImgPara'>
                            Our asset management venture that is creating simple and transparent index funds to help you save for your goals.
                        </p>
                    </a>
                </div>

                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/sensibullLogo.svg" className='productImg p-2' />

                        <p className='productImgPara'>
                            Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII and more.
                        </p>
                    </a>
                </div>

                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/tijori.svg" className='productImg p-2' />

                        <p className='productImgPara'>
                            Investment research platform that offers detailed insights on stocks, sectors, supply chains and more.
                        </p>
                    </a>
                </div>
            </div>

            <div className="row mt-5 mb-5">
                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/streakLogo.png" className='productImg p-2'/>

                        <p className='productImgPara'>
                            Systematic trading platform that allows you to create and backtest strategies without coding.
                        </p>
                    </a>
                </div>

                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/smallcaseLogo.png" className='productImg p-2' />

                        <p className='productImgPara'>
                            Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.
                        </p>
                    </a>
                </div>

                <div className="col text-center">
                    <a href="#" className='text-decoration-none text-muted text-center'>
                        <img src="media/images/dittoLogo.png" className='productImg p-2' />

                        <p className='productImgPara'>
                            Personalized advice on life and health insurance. No spam and no mis-selling.
                        </p>
                    </a>
                </div>
            </div>
            <div className='text-center'>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%", margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Universe;