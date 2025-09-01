

const InvoiveTemplate1 = ({ color, textColor }) => {
    return (

        <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg border border-gray-200">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h1  className="text-2xl font-bold">Business Name</h1>
                <div className="text-right">
                    <p className="text-md font-bold">Mobile: 6203228152</p>
                </div>
            </div>

            {/* Invoice Info */}
            <div style={{ backgroundColor: color || "#E7000B", color: textColor }}  className="text-white px-4 py-2 flex space-x-40 font-semibold">
                <p>Invoice Number : <span className="font-semibold">AABBCCDD/202</span></p>
                <p>Invoice Date : 17/01/2023</p>
                <p>Due Date : 16/02/2023</p>

            </div>

            {/* Bill To & Ship To */}
            <div style={{ borderColor: color || "#E7000B" }} className="grid grid-cols-2 gap-8 border border-t-0  p-4 text-sm">
                <div>
                    <h2 className="font-semibold">BILL TO</h2>
                    <p>Sample Party</p>
                    <p>No F2, Outer Circle, Connaught Circus, New Delhi, DELHI, 110001</p>
                    <p>Mobile: 7400417400</p>
                    <p>GSTIN: 07ABCCH2702H4ZZ</p>
                </div>
                <div>
                    <h2 className="font-semibold">SHIP TO</h2>
                    <p>1234123 324324234, Bengaluru</p>
                </div>
            </div>

            {/* Items Table */}
            <table style={{ borderColor: color || "#E7000B" }}  className="w-full mt-4 border text-sm">
                <thead style={{ backgroundColor: color || "#E7000B", color: textColor }}  className=" text-white">
                    <tr style={{ borderColor: color || "#E7000B" }}>
                        <th className="p-2 text-left">ITEMS</th>
                        <th className="p-2 text-left">HSN</th>
                        <th className="p-2 text-left">QTY.</th>
                        <th className="p-2 text-left">RATE</th>
                        <th className="p-2 text-left">TAX</th>
                        <th className="p-2 text-left">AMOUNT</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b" style={{ borderColor: color || "#E7000B" }}>
                        <td className="p-2">
                            <p>SAMSUNG A30</p>
                            <span className="text-xs text-gray-500">samsung phone</span>
                        </td>
                        <td className="p-2" style={{ borderColor: color || "#E7000B" }}>1234</td>
                        <td className="p-2">1 PCS</td>
                        <td className="p-2">10,000</td>
                        <td className="p-2">1,800 (18%)</td>
                        <td className="p-2">11,800</td>
                    </tr>
                    <tr className="border-b" style={{ borderColor: color || "#E7000B" }}>
                        <td className="p-2">
                            <p>PARLE-G 200G</p>
                            <span className="text-xs text-gray-500">best biscuit</span>
                        </td>
                        <td className="p-2">40511209</td>
                        <td className="p-2">1 BOX</td>
                        <td className="p-2">342.86</td>
                        <td className="p-2">17.14 (5%)</td>
                        <td className="p-2">360</td>
                    </tr>
                    <tr style={{ borderColor: color || "#E7000B" }}>
                        <td className="p-2">
                            <p>PUMA BLUE ROUND NECK T-SHIRT</p>
                        </td>
                        <td className="p-2">2032</td>
                        <td className="p-2">2 PCS</td>
                        <td className="p-2">900</td>
                        <td className="p-2">90 (5%)</td>
                        <td className="p-2">1,890</td>
                    </tr>
                </tbody>
            </table>

            {/* Subtotal */}
            <div className="flex justify-between items-center mt-4 border-t pt-2 " style={{ borderColor: color || "#E7000B" }}>
                <span className="font-semibold">SUBTOTAL</span>
                <div className="flex space-x-13 pr-12">
                    <p>₹ 1,907.14</p>
                    <p className="font-bold">₹ 14,050</p>
                </div>
            </div>

            {/* Notes & Terms */}
            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
                <div>
                    <h2 className="font-semibold">NOTES</h2>
                    <p>Sample Note</p>
                    <h2 className="font-semibold mt-3">TERMS AND CONDITIONS</h2>
                    <ol className="list-decimal pl-4">
                        <li>Goods once sold will not be taken back or exchanged</li>
                        <li>All disputes are subject to [ENTER_YOUR_CITY_NAME] jurisdiction only</li>
                    </ol>
                </div>
                <div className="border border-gray-300 p-4" style={{ borderColor: color || "#E7000B" }}>
                    <p>Taxable Amount: ₹ 12,142.86</p>
                    <p>CGST @2.5%: ₹ 53.57</p>
                    <p>SGST @2.5%: ₹ 53.57</p>
                    <p>CGST @9%: ₹ 900</p>
                    <p>SGST @9%: ₹ 900</p>
                    <hr className="my-2" style={{ borderColor: color || "#E7000B" }} />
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

           
      
          
   
    


    )
}

export default InvoiveTemplate1