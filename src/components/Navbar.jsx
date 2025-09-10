import React from 'react'
import { FaHouse } from "react-icons/fa6";
import { IoRocketOutline } from "react-icons/io5";
import { CgNotes } from "react-icons/cg";
import { IoMdContacts } from "react-icons/io";
import { AiOutlinePieChart } from "react-icons/ai";
import { FaRegEnvelope } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { GrLinkPrevious } from "react-icons/gr";
import { FaStar } from "react-icons/fa";
import { IoManSharp } from "react-icons/io5";

const Navbar = () => {
    return (
        <div className="navbar h-full w-20 box-border p-2 shadow-lg border-opacity-50 rounded-lg">
            <div className="container flex flex-col h-full w-full justify-between rounded-lg p-4">

                {/* Top Section */}
                <div className="first-container flex flex-col items-center gap-4 m-2">
                    <div className="star text-3xl text-yellow-500">
                        <FaStar />
                    </div>
                    <div className="photo text-3xl">
                        <IoManSharp />
                    </div>
                </div>

                {/* Middle Section */}
                <div className="second-container flex flex-col items-center gap-4 m-2">
                    <div className="house text-3xl text-yellow-500">
                        <FaHouse />
                    </div>
                    <div className="rocket text-3xl">
                        <IoRocketOutline />
                    </div>
                    <div className="notes text-3xl">
                        <CgNotes />
                    </div>
                    <div className="contacts text-3xl">
                        <IoMdContacts />
                    </div>
                    <div className="pie text-3xl">
                        <AiOutlinePieChart />
                    </div>
                    <div className="message text-3xl">
                        <FaRegEnvelope />
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="third-container flex flex-col items-center gap-4 m-2">
                    <div className="settings text-3xl">
                        <IoSettingsOutline />
                    </div>
                    <div className="back text-3xl">
                        <GrLinkPrevious />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
