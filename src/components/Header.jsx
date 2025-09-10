import React from 'react'
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { FaPencil } from "react-icons/fa6";

const Header = () => {
    return (
        <div className='h-25 w-auto box-border border border-gray-300 rounded-lg flex items-center justify-around'>
            <div className="back flex gap-4 items-center">
                <div className="arrow-back border p-2 border-gray-300 rounded ">

                <MdOutlineArrowBackIosNew className='text-xl' />
                </div>
                <div className="untitled-list text-xl mr-1 border border-gray-300 p-1 rounded">Untitled list
                    <FaPencil className='inline ml-2 text-sm' />  
                </div>
            </div>
            <div className="middle-section flex mx-50 gap-8">
                <div className="who text-xl"><span className="text-yellow-500">Who</span></div>
                <div className="what text-xl">What/Why</div>
                <div className="where text-xl">Where</div>
                <div className="When text-xl">When</div>
            </div>
            <div className="third-part flex gap-4">
                <div className="save p-1 text-xl">Save</div>
                <div className="make-changes bg-amber-500 text-l rounded text-white p-1.5">Make Campaign</div>
            </div>
        </div>
    )
}

export default Header
