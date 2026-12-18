import React from 'react';

function CreateTicket() {
    return ( 
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className='fs-2'>
                    To create a ticket, select a relevant topic
                </h1>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-solid fa-circle-plus fa-xs"></i> Account Opening
                    </h4>
                    <a href="#" className='ticketLink'>Online Account Opening</a> <br />
                    <a href="#" className='ticketLink'>Offline Account Opening</a> <br />
                    <a href="#" className='ticketLink'>Company, Partnership and HUF Account</a> <br />
                    <a href="#" className='ticketLink'>Opening</a> <br />
                    <a href="#" className='ticketLink'>NRI Account Opening</a> <br />
                    <a href="#" className='ticketLink'>Charges at Zerodha</a> <br />
                    <a href="#" className='ticketLink'>Zerodha IDFC FIRST Bank 3-in-1 Account</a> <br />
                    <a href="#" className='ticketLink'>Getting Started</a> <br />
                </div>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-solid fa-circle-user fa-xs"></i> Your Zerodha Account
                    </h4>
                    <a href="#" className='ticketLink'>Your Profile</a> <br />
                    <a href="#" className='ticketLink'>Account Modification</a> <br />
                    <a href="#" className='ticketLink'>Client master report (CRM) and Depository Participant (DP)</a> <br />
                    <a href="#" className='ticketLink'>Nomination</a> <br />
                    <a href="#" className='ticketLink'>NRI Account Opening</a> <br />
                    <a href="#" className='ticketLink'>Transfer and conversion of securities</a> <br />
                </div>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-solid fa-landmark fa-xs"></i> Kite
                    </h4>
                    <a href="#" className='ticketLink'>IPO</a> <br />
                    <a href="#" className='ticketLink'>Trading FAQs</a> <br />
                    <a href="#" className='ticketLink'>margin Trading Facility (MTF) and Margins</a> <br />
                    <a href="#" className='ticketLink'>Charts and orders</a> <br />
                    <a href="#" className='ticketLink'>Alerts and Nudges</a> <br />
                    <a href="#" className='ticketLink'>Charges at Zerodha</a> <br />
                    <a href="#" className='ticketLink'>General</a> <br />
                </div>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-solid fa-indian-rupee-sign fa-xs"></i> Funds
                    </h4>
                    <a href="#" className='ticketLink'>Add money</a> <br />
                    <a href="#" className='ticketLink'>Withdraw money</a> <br />
                    <a href="#" className='ticketLink'>Add bank accounts</a> <br />
                    <a href="#" className='ticketLink'>eMandates</a> <br />
                </div>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-regular fa-circle-play fa-xs"></i> Console
                    </h4>
                    <a href="#" className='ticketLink'>Portfolio</a> <br />
                    <a href="#" className='ticketLink'>Corporate actions</a> <br />
                    <a href="#" className='ticketLink'>Funds statement</a> <br />
                    <a href="#" className='ticketLink'>Reports</a> <br />
                    <a href="#" className='ticketLink'>profile</a> <br />
                    <a href="#" className='ticketLink'>Segments</a> <br />
                </div>

                <div className="col-4 p-5 mt-2">
                    <h4>
                       <i class="fa-solid fa-coins fa-xs"></i> Coin
                    </h4>
                    <a href="#" className='ticketLink'>Mutual funds</a> <br />
                    <a href="#" className='ticketLink'>national Pension Scheme (NPS)</a> <br />
                    <a href="#" className='ticketLink'>Fixed Deposit (FD)</a> <br />
                    <a href="#" className='ticketLink'>Features on Coin</a> <br />
                    <a href="#" className='ticketLink'>Payments and Orders</a> <br />
                    <a href="#" className='ticketLink'>General</a> <br />
                </div>

            </div>
        </div>
     );
}

export default CreateTicket;