import React from 'react'

const InvoiceTemplate2 = ({ color, textColor}) => {
    return (

        <div style={{ borderColor: color || "#1C398E" }} className="p-6 max-w-4xl mx-auto border shadow-lg rounded-md">
            {/* Header */}
            <div style={{ borderColor: color || "#1C398E" }} className="flex justify-between border-b pb-2">
                <div>
                    <h1  className="text-2xl font-bold">Business Name</h1>
                    <p className="text-sm py-2">📞 6203228152</p>
                </div>
                <div className="text-right">
                    <p className="text-lg  font-semibold">TAX INVOICE</p>
                    
                </div>
            </div>

            {/* Invoice Info */}
            <div className="grid grid-cols-3 gap-5 mt-4 text-sm">
                <p><b>Invoice No:</b> AABBCCDD/202</p>
                <p><b>Invoice Date:</b> 17/01/2023</p>
                <p><b>Due Date:</b> 16/02/2023</p>
            </div>

            {/* Bill To & Ship To */}
            <div style={{ borderColor: color || "#1C398E" }} className="grid grid-cols-2 border mt-4 text-sm">
                <div style={{ borderColor: color || "#1C398E" }} className="p-3 border-r">
                    <h2 style={{ color: textColor }} className="font-semibold">Bill To</h2>
                    <p className="font-semibold">Sample Party</p>
                    <p>No F2, Outer Circle, Connaught Circus, New Delhi, DELHI 110001</p>
                    <p><b>Mobile:</b> 7400417400</p>
                    <p><b>GSTIN:</b> 07ABCCH2702H4ZZ</p>
                </div>
                <div className="p-3">
                    <h2 style={{ color: textColor }}  className="font-semibold">Ship To</h2>
                    <p>1234123 324324234, Bengaluru</p>
                </div>
            </div>

            {/* Items Table */}
            <table style={{ borderColor: color || "#1C398E" }}  className="w-full mt-6 text-sm border border-collapse">
                <thead style={{
                    backgroundColor: color || "#E7000B",
                    color: textColor, borderColor: color || "#1C398E"
                }} className="">
                    <tr>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>No</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>Items</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>HSN No.</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>Qty.</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>Rate</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>Tax</th>
                        <th className="border p-2"style={{ borderColor: color || "#1C398E" }}>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 text-center" style={{ borderColor: color || "#1C398E" }}>1</td>
                        <td className="border p-2" style={{ borderColor: color || "#1C398E" }}>
                            Samsung A30 <br />
                            <span className="text-xs">samsung phone</span>
                        </td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>1234</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>1 PCS</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>10,000</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>1,800 (18%)</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>11,800</td>
                    </tr>
                    <tr>
                        <td className="border p-2 text-center"style={{ borderColor: color || "#1C398E" }}>2</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>
                            Parle-G 200g <br />
                            <span className="text-xs ">best biscuit</span>
                        </td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>40511209</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>1 BOX</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>342.86</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>17.14 (5%)</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>360</td>
                    </tr>
                    <tr>
                        <td className="border p-2 text-center"style={{ borderColor: color || "#1C398E" }}>3</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>Puma Blue Round Neck T-Shirt</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>2032</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>2 PCS</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>900</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>90 (5%)</td>
                        <td className="border p-2"style={{ borderColor: color || "#1C398E" }}>1,890</td>
                    </tr>
                </tbody>
            </table>

            {/* Subtotal */}
            <div className="flex justify-between items-center mt-4 border-t pt-2 ">
                <span className="font-semibold">SUBTOTAL</span>
                <div className="flex space-x-13 pr-1">
                    <p>₹ 1,907.14</p>
                    <p className="font-bold">₹ 14,050</p>
                </div>
            </div>

            {/* Notes and Taxes */}
            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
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
                <div style={{ borderColor: color || "#1C398E" }} className="border  p-4 rounded-md">
                    <p>Taxable Amount: ₹ 12,142.86</p>
                    <p>CGST @2.5%: ₹ 53.57</p>
                    <p>SGST @2.5%: ₹ 53.57</p>
                    <p>CGST @9%: ₹ 900</p>
                    <p>SGST @9%: ₹ 900</p>
                    <hr style={{ borderColor: color || "#1C398E" }} className="my-2 " />
                    <p className="font-semibold">Total Amount: ₹ 14,050</p>
                    <p>Received Amount: ₹ 4,453.5</p>
                    <p className="font-bold">Balance: ₹ 9,596.5</p>
                </div>
            </div>

            {/* Footer */}
            <div className="text-right mt-6">
                <p className="font-bold">Total Amount (in words)</p>
                <p>Fourteen Thousand Fifty Rupees</p>
            </div>
        </div>
    );
}


export default InvoiceTemplate2