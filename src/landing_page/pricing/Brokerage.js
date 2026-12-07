import React, { useState } from 'react';
import EquityTable from './EquityTable'
import CurrencyTable from './CurrencyTable'
import CommodityTable from './CommodityTable'
import USEquityTable from './USEquityTable'

function Brokerage() {
    const [activeTab, setActiveTab] = useState('Equity');
    const tabs = ['Equity', 'Currency', 'Commodity', 'US Equity']
    return ( 
        <div className="container mt-5">
            <div className="brokerage-tabs">
                <ul className='nav nav-tabs flex-nowrap overflow-auto'>
                    {tabs.map((tab) => (
                        <li className="nav-item">
                            <button
                            className={`nav-link text-nowrap ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-4">
                {activeTab === 'Equity' && <EquityTable />}
                {activeTab === 'Currency' && <CurrencyTable />}
                {activeTab === 'Commodity' && <CommodityTable />}
                {activeTab === 'US Equity' && <USEquityTable />}
            </div>

        </div>
     );
}

export default Brokerage;