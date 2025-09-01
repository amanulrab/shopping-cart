import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { remove } from "../redux/Slices/CartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed");
  };

  return (
    <div className="flex items-center bg-white shadow rounded-lg p-4 gap-4">
      <img
        src={item.image}
        alt={item.title}
        className="h-24 w-24 object-contain"
      />
      <div className="flex-1">
        <h1 className="font-semibold text-gray-800 line-clamp-1">
          {item.title}
        </h1>
        <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold text-blue-600">${item.price}</p>
          <button
            onClick={removeFromCart}
            className="text-red-600 hover:text-red-800"
          >
            <FcDeleteDatabase className="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
}
