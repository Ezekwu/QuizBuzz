import { RiDraggable } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { LuTrash2 } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";

import { Button } from "../ui/Button";
import { FormInput } from "../ui/input";
import { Checkbox } from "../ui/Checkbox";

export default function Question() {
  return (
    <div className="flex items-start relative gap-2 w-full">
      <button className="absolute top-0 -left-8 cursor-grab bg-[#ede1cd] hover:bg-[#e3d5bd] rounded  z-10"><RiDraggable className="text-2xl text-amber-800" /></button>
      <div className="bg-[#fefcf8] flex-1 rounded-2xl border border-[#EFDCCB] p-4 w-full">
        <FormInput
            label="Question"
            placeholder="Enter a question"
            className="border-none shadow-none focus:shadow-none h-12 bg-[#f7f0e5] rounded-lg"
            // error={errors.title?.message}
            // {...register('title')}
          />
          <div className="mt-4">
            <h3 className="mb-2 text-amber-800 font-medium text-sm">Options</h3>
            <div className="mb-2 flex gap-2">
              <Checkbox checked={false} onChange={()=>{}}/>

              <FormInput
                placeholder="Enter option 1"
                className="border-none shadow-none focus:shadow-none h-11 bg-[#f7f0e5] rounded-lg"
                // error={errors.title?.message}
                // {...register('title')}
              />
              <div className="flex gap-1">
                <button className="cursor-grab bg-[#f7f0e5] hover:bg-[#e3d5bd] rounded p-2 transition-colors duration-200 ease-in-out"><RiDraggable className="text-2xl text-amber-800" /></button>
                <button className="cursor-pointer  rounded p-2"><LuTrash2 className="text-2xl text-red-600 hover:text-red-700" /></button>
              </div>
            </div>
            <Button size="sm" variant="ghost" className="gap-1 p-0 font-semibold"> <FaPlus /> Add Option</Button>
          </div>
      </div>
      <button className="cursor-pointer">
        <IoClose className="text-2xl text-amber-800" />
      </button>
    </div>
  )
}
