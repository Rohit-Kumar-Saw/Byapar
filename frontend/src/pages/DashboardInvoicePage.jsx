import InvoiceTemplate2 from "../components/InvoiceTemplate/InvoiceTemplate2";
import { templateThemes } from "../utils/constants";

const DashboardInvoicePage = () => {
  return (
    <section className="h-screen flex flex-col pb-5">
      {/* Header (fixed) */}
      <div className="flex items-center justify-between p-1 py-2 sticky top-0 bg-white w-full shadow z-10">
        <p>Invoice Settings</p>
        <button className="btn btn-info btn-sm">Save Changes</button>
      </div>

      {/* Body (two scrollable divs side by side) */}
      <div className="flex flex-1 gap-3 overflow-hidden mt-2">
        {/* Left */}
        <div className="overflow-y-auto pl-5 w-6/10">
          <InvoiceTemplate2 />
        </div>

        {/* Right */}
        <div className=" border bg-amber-300 overflow-y-auto mr-2 rounded-md w-4/10">
          {/* Right content goes here */}
          <div className="border-b border-b-black-300 pt-40">
           

             
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default DashboardInvoicePage;
