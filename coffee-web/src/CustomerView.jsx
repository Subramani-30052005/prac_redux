// CustomerView.jsx
// import React from "react";
// import { useSelector } from 'react-redux'; // ✅ Add this

// export default function CustomerView() {
//   // ✅ Read customers from Redux
//   const customers = useSelector((state) => state.customers);

//   return (
//     <div className="mt-6">
//       <h1 className="text-xl font-semibold">Customer List</h1>
//       <ul className="list-disc pl-5 mt-2">
//         {customers.map((customer, index) => (
//           <li key={index} className="text-gray-700">
//             {customer}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// CustomerView.jsx
import React from "react";
import { useSelector } from 'react-redux';
import { deleteCustomer } from "./slices/CustomerSlice";
import { useDispatch } from "react-redux";

export default function CustomerView() {
  // ✅ Safe fallback to empty array
//   const customers = useSelector((state) => state.customers) || [];
  const dispatch = useDispatch();

  const customers = useSelector((state) => {
  console.log("Redux state:", state);
  return state.customers || [];

});
 function deleteHandler(index){
  dispatch(deleteCustomer(index))
 }

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg max-w-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Customer List</h2>
      {customers.length === 0 ? (
        <p className="text-gray-500">No customers yet</p>
      ) : (
        <ul className="space-y-2">
          {customers.map((customer, index) => (
            <li 
              key={index} 
              className="bg-white p-2 rounded border"
            >
              {customer} 
              <button
                onClick={() => deleteHandler(index)} // ✅ Arrow function to pass index
                className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}