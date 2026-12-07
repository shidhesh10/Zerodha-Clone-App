function USEquityTable() {
    return(
        <div className="container">
            <div className="table-responsive charges-table-wrapper">
                <div className="table charges-table">
                    <tbody>
                        <tr>
                            <td>Brokerage</td>
                            <td>0.10% (Min $0.01, Max $10 on Buy/Sell)</td>
                        </tr>

                        <tr>
                            <td>Transaction charges</td>
                            <td>
                                SEC Fees: 0.00206% on sell trade value <br />
                                FINRA fee: $0.000195 per share (max $9.79) on sell quantity* <br />
                                IFSCA Turnover Fee: 0.005% on trade value (Buy & Sell) <br />
                            </td>
                        </tr>

                        <tr>
                            <td>GST</td>
                            <td>18% on brokerage amount</td>
                        </tr>
                    </tbody>
                </div>
            </div>
        </div>
    )
}

export default USEquityTable;