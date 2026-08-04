import { Loader2, ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { useOrder } from "../hook/useOrder.js";

const BuyButton = ({ productId, user }) => {
    const { handleCreateOrder} = useOrder();
    const { orderLoading ,orderError } = useSelector((s) => s.order)
    console.log(orderError)

    return (
        <div>
            <button
                onClick={() => handleCreateOrder(productId, user)}
                disabled={orderLoading}
                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
                {orderLoading ? <Loader2 className="animate-spin" size={18} /> : <ShoppingCart size={18} />}
                {orderLoading ? "Processing..." : "Buy Now"}
            </button>
            {orderError && <p className="text-red-500 text-sm mt-1">{orderError}</p>}
        </div>
    );
};

export default BuyButton;