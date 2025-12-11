import React, {useState} from "react";
import CustomerView from "./CustomerView";
import { addCustomer as addCustomerAction} from "./slices/CustomerSlice";
import { useDispatch } from "react-redux";

export default function CustomerAdd(){

    const [input,setInput]=useState('');
    const dispatch =useDispatch();
    // const [customers,setCustomers] = useState([])

    function addCustomer(){
        if(input.trim()){
            // setCustomers((previousState)=> [...previousState,input])
            dispatch(addCustomerAction(input))
            setInput("")
        }
    }

    return (
    <>
      <div>
        <h1 className="text-xl font-semibold">Add Customer</h1>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border p-2 mr-2"
        />
        <button onClick={addCustomer} className="bg-blue-500 text-white px-3 py-1 rounded">
          Add
        </button>
      </div>
      {/* ✅ Render CustomerView — NOT CustomerAdd (to avoid infinite loop!) */}
      <CustomerView/>
    </>
  );
}