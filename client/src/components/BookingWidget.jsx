import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

const BookingWidget = ({ workspace, pricePerNight }) => {
    const [checkInDate, setCheckInDate] = useState(null);
    const [checkOutDate, setCheckOutDate] = useState(null);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        if (checkInDate && checkOutDate && pricePerNight) {
            const differenceInTime = checkOutDate.getTime() - checkInDate.getTime();
            const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));

            if (differenceInDays > 0) {
                setTotalPrice(differenceInDays * pricePerNight);
            } else {
                setTotalPrice(0);
            }
        }
    }, [checkInDate, checkOutDate, pricePerNight]);

    const handleReserve = () => {
        if (!checkInDate || !checkOutDate) {
            alert("Please select check-in and check-out dates");
            return;
        }

        console.log("Reservation Attempt:", {
            workspace: workspace._id,
            checkIn: checkInDate,
            checkOut: checkOutDate,
            total: totalPrice
        });

        alert(`Reservation Request:\nCheck-In: ${checkInDate.toLocaleDateString()}\nCheck-Out: ${checkOutDate.toLocaleDateString()}\nTotal: $${totalPrice}`);
        // Here you would call an API endpoint to create the booking
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <span className="text-2xl font-bold text-gray-900">{formatCurrency(pricePerNight)}</span>
                    <span className="text-gray-500 text-sm"> / night</span>
                </div>
                <div className="flex items-center text-amber-500 text-sm font-medium">
                    <span className="mr-1">★</span>
                    <span>4.92</span>
                    <span className="text-gray-400 mx-1">·</span>
                    <span className="text-gray-500 underline">28 reviews</span>
                </div>
            </div>

            <div className="border border-gray-300 rounded-xl mb-4 overflow-hidden">
                <div className="grid grid-cols-2 border-b border-gray-300">
                    <div className="p-3 border-r border-gray-300 bg-white">
                        <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Check-In</label>
                        <DatePicker
                            selected={checkInDate}
                            onChange={(date) => setCheckInDate(date)}
                            selectsStart
                            startDate={checkInDate}
                            endDate={checkOutDate}
                            placeholderText="Add date"
                            className="w-full text-sm text-gray-700 focus:outline-none cursor-pointer placeholder-gray-400"
                            dateFormat="MM/dd/yyyy"
                            minDate={new Date()}
                        />
                    </div>
                    <div className="p-3 bg-white">
                        <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider mb-1">Checkout</label>
                        <DatePicker
                            selected={checkOutDate}
                            onChange={(date) => setCheckOutDate(date)}
                            selectsEnd
                            startDate={checkInDate}
                            endDate={checkOutDate}
                            minDate={checkInDate || new Date()}
                            placeholderText="Add date"
                            className="w-full text-sm text-gray-700 focus:outline-none cursor-pointer placeholder-gray-400"
                            dateFormat="MM/dd/yyyy"
                        />
                    </div>
                </div>
            </div>

            <button
                onClick={handleReserve}
                className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-rose-500/30 active:scale-[0.98]"
            >
                Reserve Now
            </button>

            <p className="text-center text-xs text-gray-500 mt-3">You won't be charged yet</p>

            {totalPrice > 0 && (
                <div className="mt-6 space-y-3">
                    <div className="flex justify-between text-gray-600">
                        <span className="underline">{formatCurrency(pricePerNight)} x {Math.ceil((checkOutDate - checkInDate) / (1000 * 3600 * 24))} nights</span>
                        <span>{formatCurrency(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="underline">Cleaning fee</span>
                        <span>{formatCurrency(40)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span className="underline">Service fee</span>
                        <span>{formatCurrency(25)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-800 text-lg">
                        <span>Total</span>
                        <span>{formatCurrency(totalPrice + 65)}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingWidget;
