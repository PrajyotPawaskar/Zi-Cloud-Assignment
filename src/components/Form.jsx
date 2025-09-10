import React from 'react'

const Form = () => {
    return (
        <div className="flex flex-col h-full w-full box-border p-4 border border-gray-300 rounded-lg gap-6">
            {/* Headings */}
            <div className="heading flex flex-col gap-2">
                <div className="main-heading text-3xl md:text-4xl my-2 font-bold">
                    Let's define your <span className="text-yellow-500">targets</span>
                </div>
                <div className="secondary text-gray-600 text-sm md:text-base">
                    Focus on the most relevant fields to shape your ICP – all fields are optional
                </div>
            </div>

            {/* Form */}
            <div className="form flex flex-col gap-4">
                <div className="form-heading text-xl font-semibold">Company Profile</div>

                <div className="form-body grid grid-cols-1 md:grid-cols-1 p-4 border border-gray-300 rounded gap-6">
                    {/* Company Headcount */}
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Company Headcount</label>
                        <select className="border border-gray-300 w-120 rounded-lg p-2">
                            <option value="">Select headcount</option>
                            <option value="1-50">1 - 50</option>
                            <option value="51-200">51 - 200</option>
                            <option value="201-1000">201 - 1000</option>
                            <option value="1000+">1000+</option>
                        </select>
                    </div>

                    {/* Company HQ Locations */}
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Company HQ Locations</label>
                        <select className="border border-gray-300 w-120 rounded-lg p-2">
                            <option value="">Select location</option>
                            <option value="us">United States</option>
                            <option value="europe">Europe</option>
                            <option value="asia">Asia</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Revenue Range */}
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Revenue Range</label>
                        <select className="border border-gray-300 w-120 rounded-lg p-2">
                            <option value="">Select revenue range</option>
                            <option value="<1M">Less than $1M</option>
                            <option value="1-10M">$1M - $10M</option>
                            <option value="10-100M">$10M - $100M</option>
                            <option value="100M+">$100M+</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Form
