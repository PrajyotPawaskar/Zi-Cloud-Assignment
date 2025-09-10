import React from 'react'
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FaMicrophone } from "react-icons/fa";

const Chat = () => {
    return (
        <div className="flex flex-col h-full w-full box-border p-2 border border-gray-300 rounded-lg gap-4">
            {/* Title */}
            <div className="title text-4xl text-center my-3 font-bold">Olso Chat</div>

            {/* Chat messages */}
            <div className="chat flex flex-col h-full w-full my-4 gap-3 overflow-y-auto">
                {/* Bot message */}
                <div className="text-1 text-lg max-w-[70%] self-start bg-gray-200 p-3 rounded-lg">
                    Hello, I’m Olso. Tell me what's on your mind.
                </div>

                {/* User message */}
                <div className="text-2 text-lg max-w-[70%] self-end bg-blue-200 p-3 rounded-lg">
                    Create leads on Tech targets
                </div>

                {/* Bot reply */}
                <div className="text-3 text-lg max-w-[70%] self-start bg-gray-200 p-3 rounded-lg">
                    ICP updated to target Tech companies. If you want to specify roles, locations or other criteria for decision-makers, please let me know.
                </div>
            </div>

            {/* Input area */}
            <div className="input flex items-center gap-2 h-12 w-full box-border border border-gray-300 rounded-lg px-2">
                <FaMagnifyingGlass className="text-2xl text-gray-600" />
                <input
                    type="text"
                    className="flex-1 h-10 box-border px-2 outline-none"
                    placeholder="Type your message here..."
                />
                <FaMicrophone className="text-2xl text-yellow-500" />
            </div>
        </div>
    )
}

export default Chat
