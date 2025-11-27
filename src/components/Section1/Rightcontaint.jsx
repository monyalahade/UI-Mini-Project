import { ArrowRight } from "lucide-react";

const Rightcontaint = () => {
  return (
    <div className="h-full w-full lg:w-2/3 px-4">
      <div className="flex gap-6 overflow-x-auto lg:overflow-visible lg:justify-between">
        <div className="min-w-[260px] lg:w-1/3 h-[480px] text-white rounded-3xl font-medium bg-[url('https://images.unsplash.com/photo-1506377711776-dbdc2f3c20d9?w=500&auto=format&fit=crop&q=60')] bg-cover bg-center flex flex-col justify-between p-5">
          <div className="rounded-2xl w-6 text-center bg-white text-black">
            1
          </div>

          <p className="text-sm mt-55">
            Prime customer, <br /> that have access <br />
            to bank credit <br />
            and are satisfied <br /> with the current <br /> product
          </p>

          <div className="flex justify-between items-center bg-blue-600 rounded-2xl px-4 py-2 w-fit">
            <span>Satisfied</span>
            <ArrowRight size={20} strokeWidth={2} />
          </div>
        </div>

        <div className="min-w-[260px] lg:w-1/3 h-[480px] text-white rounded-3xl font-medium bg-[url('https://plus.unsplash.com/premium_photo-1706561441075-c1377a7fea13?w=500&auto=format&fit=crop&q=60')] bg-cover bg-center flex flex-col justify-between p-5">
          <div className="rounded-2xl w-6 text-center bg-white text-black">
            2
          </div>

          <p className="text-sm mt-55">
            Prime customer, <br /> that have access <br />
            to bank credit <br />
            and are satisfied <br /> with the current <br /> service
          </p>

          <div className="flex justify-between items-center bg-blue-600 rounded-2xl px-4 py-2 w-fit">
            <span>Underserved</span>
            <ArrowRight size={20} strokeWidth={2} />
          </div>
        </div>

        <div className="min-w-[260px] lg:w-1/3 h-[480px] text-white rounded-3xl font-medium bg-[url('https://images.unsplash.com/flagged/photo-1573444946639-89829e29d3cb?w=500&auto=format&fit=crop&q=60')] bg-cover bg-center flex flex-col justify-between p-5">
          <div className="rounded-2xl w-6 text-center bg-white text-black">
            3
          </div>

          <p className="text-sm mt-55">
            Prime customer, <br /> that have access <br />
            to bank credit <br />
            and are satisfied <br /> with the current <br /> credit
          </p>

          <div className="flex justify-between items-center bg-blue-600 rounded-2xl px-4 py-2 w-fit">
            <span>Underbanked</span>
            <ArrowRight size={20} strokeWidth={2} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rightcontaint;
