import { memo } from "react";


const Button = memo( ({label, value, onChange}) => {


    return (
      <div>
          <label className="text-sm"> { label } </label>
          <input className="border-1 border-gray-300 bg-white w-full rounded-sm px-2 py-1 mb-4 outline-none" type="text" onChange={onChange} value={value} />
      </div>
    )
})

export default Button;