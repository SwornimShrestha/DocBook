// import React from "react";

// const formatDate = (dateString) => {
//   // Logic to format the date
//   return new Date(dateString).toLocaleDateString(); // Example formatting, adjust as needed
// };
// const Appointments = ({ appointments }) => {
//   return (
//     <table className="w-full text-left text-sm text-gray-500">
//       <thead className="text-xs text-gray-700 uppercase bg-gray-50">
//         <tr>
//           <th scope="col" className="px-6 py-3">
//             Name
//           </th>
//           <th scope="col" className="px-6 py-3">
//             Gender
//           </th>
//           <th scope="col" className="px-6 py-3">
//             Payment
//           </th>
//           <th scope="col" className="px-6 py-3">
//             Price
//           </th>
//           <th scope="col" className="px-6 py-3">
//             Booked on
//           </th>
//         </tr>
//       </thead>
//       <tbody>
//         {appointments?.map((item) => (
//           <tr key={item._id}>
//             <th
//               scope="row"
//               className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap"
//             >
//               <img
//                 src={item.user.photo}
//                 className="w-10 h-10 rounded-full"
//                 alt=""
//               />
//               <div className="pl-3">
//                 <div className="text-base font-semibold">{item.user.name}</div>
//                 <div className="text-normal text-gray-500">
//                   {item.user.email}
//                 </div>
//               </div>
//             </th>
//             <td className="px-6 py-4">{item.user.gender}</td>
//             <td className="px-6 py-4">
//               {item.isPaid ? (
//                 <div className="h-2.5 w-2.5 rounded-full bg-green-500 mr-2">
//                   Paid✅
//                 </div>
//               ) : (
//                 <div className="h-2.5 w-2.5 rounded-full bg-red-500 mr-2">
//                   Unpaid❌
//                 </div>
//               )}
//             </td>
//             <td className="px-6 py-4">{item.ticketPrice}</td>
//             <td className="px-6 py-4">{formatDate(item.createdAt)}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default Appointments;

import React, { useState, useEffect } from "react";

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString(); // Example formatting, adjust as needed
};

const mergeSort = (arr) => {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
};

const merge = (left, right) => {
  let result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (
      new Date(left[leftIndex].createdAt) <
      new Date(right[rightIndex].createdAt)
    ) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }

  return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
};

const Appointments = ({ appointments }) => {
  const [sortedAppointments, setSortedAppointments] = useState([]);

  useEffect(() => {
    const sorted = mergeSort(appointments);
    setSortedAppointments(sorted);
  }, [appointments]);

  return (
    <table className="w-full text-left text-sm text-gray-500">
      <thead className="text-xs text-gray-700 uppercase bg-gray-50">
        <tr>
          <th scope="col" className="px-6 py-3">
            Name
          </th>
          <th scope="col" className="px-6 py-3">
            Gender
          </th>
          <th scope="col" className="px-6 py-3">
            Payment
          </th>
          <th scope="col" className="px-6 py-3">
            Price
          </th>
          <th scope="col" className="px-6 py-3">
            Booked on
          </th>
        </tr>
      </thead>
      <tbody>
        {sortedAppointments.map((item) => (
          <tr key={item._id}>
            <th
              scope="row"
              className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap"
            >
              <img
                src={item.user.photo}
                className="w-10 h-10 rounded-full"
                alt=""
              />
              <div className="pl-3">
                <div className="text-base font-semibold">{item.user.name}</div>
                <div className="text-normal text-gray-500">
                  {item.user.email}
                </div>
              </div>
            </th>
            <td className="px-6 py-4">{item.user.gender}</td>
            <td className="px-6 py-4">
              {item.isPaid ? (
                <div className="h-2.5 w-2.5 rounded-full bg-green-500 mr-2">
                  Paid✅
                </div>
              ) : (
                <div className="h-2.5 w-2.5 rounded-full bg-red-500 mr-2">
                  Unpaid❌
                </div>
              )}
            </td>
            <td className="px-6 py-4">{item.ticketPrice}</td>
            <td className="px-6 py-4">{formatDate(item.createdAt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Appointments;
