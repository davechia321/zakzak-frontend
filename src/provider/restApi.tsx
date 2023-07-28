import React from 'react';
import axios from 'axios';

// axios.defaults.baseURL = process.env.REACT_APP_BASE_BACKEND;
axios.defaults.baseURL = "https://e8f8-45-126-3-252.ngrok-free.app/"

export const restApi = {
    pay: async (email: string, amount: number) => {
        try {
            let res = await axios.post('/api/zakzak/pay', { email, amount })
            return res.data
        } catch (err: any) {
            return { state: "failure", message: err.message }
        }
    }
}