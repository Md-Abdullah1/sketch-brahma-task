import React, { useState } from 'react';

const DatesContainer = () => {
    const [data, setData] = useState([]);
    const days = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
    ];

    const addNewItem = () => {
        const newItem = {
            id: Date.now(),
            day: '',
            startTime: '',
            endTime: '',
        };
        setData((prev) => [...prev, newItem]);
    };

    const handleClearAll = () => {
        setData([]);
    };

    const handleInputChange = (id, field, value) => {
        setData((prev) =>
            prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
    };

    const handleDelete = (id) => {
        setData((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Schedule</h2>
                <div className="space-x-3">
                    <button
                        onClick={addNewItem}
                        className="cursor-pointer px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
                    >
                        Add Item
                    </button>
                    <button
                        onClick={handleClearAll}
                        className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition"
                    >
                        Clear All
                    </button>
                </div>
            </div>

            <div className="space-y-3">
                {data.length === 0 ? (
                    <p className="text-gray-500 italic">No schedule items added yet.</p>
                ) : (
                    data.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50"
                        >
                            <select
                                value={item.day}
                                onChange={(e) => handleInputChange(item.id, 'day', e.target.value)}
                                className="cursor-pointer flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Select day"
                            >
                                <option value="">Select Day</option>
                                {days.map((day) => (
                                    <option key={day} value={day.toLowerCase()}>
                                        {day}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="time"
                                value={item.startTime}
                                onChange={(e) => handleInputChange(item.id, 'startTime', e.target.value)}
                                className="cursor-pointer w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Start time"
                            />

                            <span className="text-gray-500">to</span>

                            <input
                                type="time"
                                value={item.endTime}
                                onChange={(e) => handleInputChange(item.id, 'endTime', e.target.value)}
                                className="cursor-pointer w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="End time"
                            />

                            <button
                                onClick={() => handleDelete(item.id)}
                                className="cursor-pointer p-2 text-red-600 hover:bg-red-100 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
                                aria-label="Delete item"
                            >
                                ✕
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default DatesContainer;
