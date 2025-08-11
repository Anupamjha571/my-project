import Search from "@/components/our-voucher-components/brand-voucher-component/searchbar.jsx";
import Button from "@/components/our-voucher-components/history-component/button.jsx";
import DetailsTemplate from "@/templates/DetailsTemplate";

function App() {
  return (
    <>
      <DetailsTemplate
        heading={" Voucher history"}
        className="mt-0 overflow-hidden px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        {/*     <div className="flex justify-between p-5"> 
        <div className="flex gap-1.5">
          <img src={arrow} />
          <h4>Voucher history</h4>
        </div>
        <img src={search} />
      </div> */}
        <div className=" size-full bg-[#EDF2FF]">
          <div className="p-5">
            <Search />
          </div>

          <div className="">
            <Button />
          </div>
        </div>
      </DetailsTemplate>
    </>
  );
}

export default App;
