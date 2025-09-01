import { useState } from "react";
import InvoiceTemplate1 from "../components/InvoiceTemplate/InvoiveTemplate1"
import InvoiceTemplate2 from "../components/InvoiceTemplate/InvoiceTemplate2";
import InvoiceTemplate3 from "../components/InvoiceTemplate/InvoiceTemplate3";
import { templateThemes } from "../utils/constants";

const DashboardInvoicePage = () => {
  const [currentTheme, SetCurrentTheme] = useState("Stylish");
  const [currentColor, setCurrentColor] = useState();
  const [textColor, setTextColor] = useState("")

  console.log(currentColor)
  console.log(textColor)

  const selectTheme = (theme) => {
    SetCurrentTheme(theme);
    let color = theme.replace("#", "");

    // Convert to RGB
    let r = parseInt(color.substr(0, 2), 16);
    let g = parseInt(color.substr(2, 2), 16);
    let b = parseInt(color.substr(4, 2), 16);

    // Calculate brightness (perceived luminance)
    let brightness = (r * 299 + g * 587 + b * 114) / 1000;

    // If brightness is high → return black, else white
    setTextColor(brightness > 128 ? "#000000" : "#FFFFFF");
  };




  return (
    <section className="h-screen flex flex-col pb-5">
      {/* Header (fixed) */}
      <div className="flex items-center justify-between p-1 py-3 sticky top-0 bg-white w-full shadow z-10 ">
        <p>Invoice Settings</p>
        <button className="btn btn-info btn-sm">Save Changes</button>
      </div>

      {/* Body (two scrollable divs side by side) */}
      <div className="flex overflow-hidden mt-2">
        {/* Left */}
        <div className="overflow-y-auto w-7/10 px-5">
          {
            (currentTheme === "Stylish" ? (<InvoiceTemplate1 color={currentColor} textColor={textColor} />) : currentTheme === "Luxury" ? (<InvoiceTemplate2 color={currentColor} textColor={textColor} />) : (<InvoiceTemplate3 color={currentColor} textColor={textColor} />))
          }
        </div>

        {/* Right */}
        <div className=" border overflow-y-auto mr-2 rounded-md w-3/10">
          <div className="flex items-center pl-2 pt-2">
           
            <p className="pl-2 font-semibold">Theme</p>
          </div>
          {/* Right content goes here */}
          <div className="border-b border-b-black-300 flex items-center justify-center w-full gap-3">

            {templateThemes?.map((item) => (
              <div onClick={() => selectTheme(item?.title)} key={item.id} className="pt-2">

                <img src={item.img} alt="item.image" className="w-20 border border-zinc-300" />
                <p className="text-center text-sm py-1">{item.title}</p>

              </div>
            ))

            }
            <button className="btn btn-dash py-10 mb-6 mt-2">See All</button>
          </div>

          {/* Color selection */}
          <h1 className="p-2 font-semibold">Choose Theme Color</h1>
          <input
            type="color"
            value={currentColor}
            onChange={(e) => setCurrentColor(e.target.value)}

            className="w-full h-10 cursor-pointer px-2 "
          />

        </div>



      </div>
    </section>
  )
};

export default DashboardInvoicePage;
