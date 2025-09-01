import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";

export default function Product({ post }) {
  const  cart  = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(add(post));
    toast.success("Item added to Cart");
  };

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item removed from Cart");
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col">
      <img
        src={post.image}
        alt={post.title}
        className="h-40 object-contain mx-auto mb-3"
      />
      <h3 className="font-semibold text-gray-800 line-clamp-1">{post.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
        {post.description}
      </p>
      <div className="mt-auto flex justify-between items-center">
        <span className="font-bold text-lg text-blue-600">${post.price}</span>
        {cart.some((p) => p.id === post.id) ? (
          <button
            onClick={removeFromCart}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addToCart}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
