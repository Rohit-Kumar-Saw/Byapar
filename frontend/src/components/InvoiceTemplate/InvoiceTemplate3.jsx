import React from 'react'

const InvoiceTemplate3 = ({ color, textColor }) => {
    console.log(color)
    console.log(textColor)
    return (
        <div className="max-w-4xl mx-auto bg-white border shadow-lg pb-2">
            {/* Stripe Header */}
            <div style={{ backgroundColor: color || "#E7000B", color: textColor }} className={` text-white p-6`}>
                <h1 className="text-2xl font-bold">Business Name</h1>
                <p>Mobile: 6203228152</p>
            </div>

            {/* Invoice Info */}
            <div className="grid grid-cols-3 gap-4 text-sm p-4 border-b">
                <div><b>Invoice No:</b> AABBCCDD/202</div>
                <div><b>Date:</b> 17/01/2023</div>
                <div><b>Due:</b> 16/02/2023</div>
            </div>

            {/* Bill & Ship */}
            <div className="flex justify-between p-4">
                <div>
                    <h2 className="font-semibold">BILL TO</h2>
                    <p>Sample Party</p>
                    <p>Delhi</p>
                    <p>Mobile: 7400417400</p>
                </div>
                <div>
                    <h2 className="font-semibold">SHIP TO</h2>
                    <p>Bengaluru</p>
                </div>
            </div>

            {/* Items */}
            <table className="w-full text-sm ">
                <thead
                    style={{ backgroundColor: color || "#E7000B", color: textColor }}
                    className=" border-t  border-b ">
                    <tr className="text-left">
                        <th className='py-2 pl-5'>Item</th>
                        <th>HSN</th>
                        <th>Qty</th>
                        <th>Rate</th>
                        <th>Tax</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody className=''>
                    <tr className="border-b">
                        <td className="py-2 pl-4">SAMSUNG A30</td>
                        <td>1234</td>
                        <td>1 PCS</td>
                        <td>10,000</td>
                        <td>1,800</td>
                        <td>11,800</td>
                    </tr>
                    <tr className="border-b">
                        <td className="py-2 pl-4">PARLE-G 200G</td>
                        <td>40511209</td>
                        <td>1 BOX</td>
                        <td>342.86</td>
                        <td>17.14</td>
                        <td>360</td>
                    </tr>
                    <tr>
                        <td className=" pl-4 ">PUMA T-SHIRT</td>
                        <td>2032</td>
                        <td>2 PCS</td>
                        <td>900</td>
                        <td>90</td>
                        <td>1,890</td>
                    </tr>
                </tbody>
            </table>

            {/* SubTotals */}
            <div
                style={{
                    backgroundColor: color || "#E7000B",
                    color: textColor
                }}
                className="flex justify-between items-center mt-4 border-t pt-2 pl-4 ">
                <span className="font-semibold">SUBTOTAL</span>
                <div className="flex space-x-8 pr-22">
                    <p>₹ 1,907.14</p>
                    <p className="font-bold">₹ 14,050</p>
                </div>
            </div>



            <div className="grid grid-cols-2 gap-4 mt-6 text-sm pl-4">
                <div>
                    <h2 className="font-semibold">Notes</h2>
                    <p>Sample Note</p>
                    <h2 className="font-semibold mt-3">Terms & Conditions</h2>
                    <ol className="list-decimal pl-4">
                        <li>Goods once sold will not be taken back or exchanged</li>
                        <li>
                            All disputes are subject to [ENTER_YOUR_CITY_NAME] jurisdiction only
                        </li>
                    </ol>
                </div>
                <div
                    style={{
                        borderColor: color || "#E7000B",
                       
                    }}
                    className="border 0 p-4 rounded-md mr-3">
                    <p>Taxable Amount: ₹ 12,142.86</p>
                    <p>CGST @2.5%: ₹ 53.57</p>
                    <p>SGST @2.5%: ₹ 53.57</p>
                    <p>CGST @9%: ₹ 900</p>
                    <p>SGST @9%: ₹ 900</p>
                    <hr style={{
                        color: color || "#E7000B"
                    }} className="my-3" />
                    <p className="font-semibold">Total Amount: ₹ 14,050</p>
                    <p>Received Amount: ₹ 4,453.5</p>
                    <p
                       
                        className="font-bold ">Balance: ₹ 9,596.5</p>
                </div>
            </div>

            {/* Footer */}
            <div className="text-right mt-6 mr-3">
                <p className="font-bold">Total Amount (in words)</p>
                <p>Fourteen Thousand Fifty Rupees</p>
            </div>

        </div>
    );
}


export default InvoiceTemplate3