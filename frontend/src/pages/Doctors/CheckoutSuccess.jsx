import { Link } from "react-router-dom";
const CheckoutSuccess = () => {
  return (
    <div className="bg-gray-100 h-screen">
      <div className="bg-white p-6 md:mx-auto">
        <div className="text-center">
          <h3>Payment done</h3>
          <p>Thank you for completing your secure online payment.</p>
          <p>Have a great day😊😁😁</p>
          <div>
            <Link
              to="/home"
              className="px-12 bg-buttonBgColor text-white font-semibold py-3"
            >
              Go back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CheckoutSuccess;
