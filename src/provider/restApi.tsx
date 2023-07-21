import React from 'react';
import axios from 'axios';

axios.defaults.baseURL = process.env.REACT_APP_BASE_BACKEND;

export const restApi = {
    pay: async (email: string, amount: number) => {
        try {
            let res = await axios.post('/api/zakzak/pay', { email, amount })

            console.log(res.data)
        } catch (err: any) {
            console.log(err.message)
        }
    }
}