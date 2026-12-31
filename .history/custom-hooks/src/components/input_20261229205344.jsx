import React  from 'react';

function InputBox({
    label
    


})

{
    return (
        <div className = {'bg-white p-3 rounded-lg text-sm flex'}>
            <div className = "w-1.5">
                <label className='text-black/30 mb-2 inline-block'>
                  {label}

                </label>
                <input 
                className="outline-none w-full bg-transparent py-1.5"
                type="number"
                placeholder="Amount"
                />
            </div>
            <div>


            </div>


        </div>
)}

export default InputBox;