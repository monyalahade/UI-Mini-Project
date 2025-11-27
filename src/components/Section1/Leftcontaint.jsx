import { ArrowUpRight } from "lucide-react";

const Leftcontaint = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between p-6">
      <div>
        <h1 className="text-black text-5xl font-bold py-5 px-5 ">
          Prospective <br />
          customer <br />
          segmentation
        </h1>
        <p className="px-5 text-gray-600">
          Depending on customer <br />
          satisfaction and access <br /> to banking produtions, potentioal{" "}
          <br /> target auience can br deivied <br /> into three groups.
        </p>
        <div className="flex justify-start mt-15">
          <ArrowUpRight size={50} strokeWidth={2} className="text-black" />
        </div>
      </div>
    </div>
  );
};

export default Leftcontaint;
