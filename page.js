// app/page.js - CrystalLab Patient Login Portal
'use client';

import { useState } from 'react';
import axios from 'axios';

export default function LoginPage() {
    const [phone, setPhone] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Request OTP from Backend
    const requestOTP = async () => {
        if (!phone || phone.length < 10) {
            setMessage('Please enter a valid phone number');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const response = await axios.post('http://localhost:3001/api/send-otp', { 
                phone 
            });

            if (response.data.success) {
                setOtpSent(true);
                setMessage('OTP sent successfully! Check your phone.');
            } else {
                setMessage(response.data.message || 'Failed to send OTP');
            }
        } catch (error) {
            console.error(error);
            setMessage('Could not connect to server. Is your backend running?');
        } finally {
            setLoading(false);
        }
    };

    // Verify OTP (Demo for now)
    const verifyOTP = () => {
        if (otp === '123456') {
            setMessage('Login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 1500);
        } else {
            setMessage('Invalid OTP. Try 123456 for demo.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-blue-600">Crystal Lab</h1>
                    <p className="text-gray-600 mt-1">Patient Portal</p>
                </div>
                
                {!otpSent ? (
                    <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                            placeholder="0712345678"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <button
                            onClick={requestOTP}
                            disabled={loading}
                            className="w-full mt-6 bg-blue-600 text-white p-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
                        >
                            {loading ? 'Sending OTP...' : 'Send OTP'}
                        </button>
                    </div>
                ) : (
                    <div>
                        <label className="block text-gray-700 mb-2 font-medium">
                            Enter OTP
                        </label>
                        <input
                            type="text"
                            maxLength={6}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-center text-xl tracking-widest"
                            placeholder="123456"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                        <button
                            onClick={verifyOTP}
                            className="w-full mt-6 bg-green-600 text-white p-3 rounded-lg font-medium hover:bg-green-700"
                        >
                            Verify OTP & Login
                        </button>
                        
                        <button 
                            onClick={() => setOtpSent(false)}
                            className="w-full mt-3 text-gray-500 hover:text-gray-700"
                        >
                            ← Change Phone Number
                        </button>
                    </div>
                )}
                
                {message && (
                    <p className={`mt-4 text-center text-sm ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}