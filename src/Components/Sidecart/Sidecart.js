import React from 'react';


const Sidecart = (props) => {
    const { cart } = props || {}

    const totalReducer = (prevValue, currentValue) => prevValue + currentValue.honorarium
    const total = cart.reduce(totalReducer, 0)
    const tax = (0.0002 * total).toFixed(2);
    const totalPrice = total + tax;


    return (
        <div>
            <h3><i class="fas fa-user-check"></i> Person Added : {cart.length}</h3>
            <h2>Tax : {tax}</h2>
            <h2>Total Cost: ${total}</h2>
            <ul>           {
                cart.map(person => <li> {person.name}) </li>)
            }
            </ul>
        </div>
    );
};

export default Sidecart;