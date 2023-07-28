import React, { useState } from 'react';

import { Layouts } from '../components/layouts/layouts';
import { restApi } from '../provider/restApi';

export const Home = () => {
  const [html, setHtml] = useState("")
  const [amount, setAmount] = useState<number>(0)
  const [userEmail, setUserEmail] = useState<string>('')

  const onPay = async () => {
    const result = await restApi.pay(userEmail, amount)

    if (result.state === "success") {
      setHtml(result.html)
      console.log(result)
    } else {
      console.log("pay_error :: ", result.message)
    }
  }

  return (
    <Layouts>
      <div className='min-w-100vw flex flex-col'>
        <div className='min-h-100vh flex flex-col justify-center items-center bg-black text-white'>
          <div className='w-full max-w-700 flex flex-col gap-30'>
            <div className='text-30 font-bold'>
              ZakZak Payment
            </div>

            <div className='flex flex-col gap-20'>
              <div className='flex flex-col gap-10'>
                <span className='text-20 font-bold'>
                  User Email
                </span>

                <div className='h-40 bg-white text-black'>
                  <input type='text' value={userEmail}
                    placeholder='Please input Email'
                    className='default-input h-full w-full text-15 px-10'
                    onChange={({ target }: any) => { setUserEmail(target.value) }}
                  />
                </div>
              </div>

              <div className='flex flex-col gap-10'>
                <span className='text-20 font-bold'>
                  Amount
                </span>

                <div className='h-40 bg-white text-black'>
                  <input type='number' value={amount}
                    className='default-input h-full w-full text-15 px-10'
                    onChange={({ target }: any) => { setAmount(Number(target.value)) }}
                  />
                </div>
              </div>
            </div>

            <div className='flex flex-row'>
              <div onClick={onPay}
                className='h-50 max-w-200 w-full flex flex-col justify-center items-center bg-green-400 rounded-lg cursor-pointer select-none'
              >
                <span className='text-15 font-bold'>Pay</span>
              </div>
            </div>
          </div>
        </div>

        <div className='min-h-100vh w-full border-t border-solid border-white'>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </Layouts>
  )
}