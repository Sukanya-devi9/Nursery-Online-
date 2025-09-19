import{useSelector,useDispatch } from 'react-redux';
import { removeItem,updateQuantity } from './cartSlice';
import './CartItem.css';
const CartItem = ({onContinueShopping}) => {
    const cart=useSelector(state=>state.cart.items);
    const dispatch=useDispatch();
    const calculateTotalAmount = (cart) => {
      let total = 0;//all items in the cart
      cart.forEach((item) => {
          const quantity = item.quantity;
          const unitPrice = parseFloat(item.cost.substring(1));
          total += unitPrice * quantity;
      });
      return total;
    };
  
    const handleContinueShopping = (e) => {
      alert('Functionality to be added for future reference');

    };
  const handleCheckOut=(e)=>{
    alert('checkout to be added for future reference');

  }
  
  
    const handleIncrement = (item) => {
      dispatch(updateQuantity({name:item.name,quantity:item.quantity+1}))
    };
  
    const handleDecrement = (item) => {
      if(item.quantity<=0){
        return;
      }
      else{
        dispatch(updateQuantity({name:item.name,quantity:item.quantity-1}))

      }

    };
  
    const handleRemove = (item) => {
      dispatch(removeItem({name:item.name}));
    };
  
    // Calculate total cost based on quantity for an item
    const calculateTotalCost = (item) => {
      const quantity=item.quantity;
      const unitPrice=parseFloat(item.cost.substring(1));
      let total=0;
      total+=unitPrice*quantity;
      // })      cart.forEach((item)=>{
      return total;
    };
   

  return (
    <div className="cart-container">
      <h2 style={{ color: 'black' }}>Total Cart Amount: ${calculateTotalAmount(cart)}</h2>
      <div>
      {cart.map(item => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <div className="cart-item-name">{item.name}</div>
              <div className="cart-item-cost">{item.cost}</div>
              <div className="cart-item-quantity">
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
              </div>
              <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
              <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '2px', color: 'black' }} className='total_cart_amount'></div>
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        <br />
        <button className="get-started-button1" onClick={(e) => handleCheckOut(e)}>Checkout</button>
      </div>
    </div>
  )
}

export default CartItem
