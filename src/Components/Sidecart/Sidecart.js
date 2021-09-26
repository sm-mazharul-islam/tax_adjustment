import React from 'react';


const Sidecart = (props) => {
    const { cart } = props || {}

    const totalReducer = (prevValue, currentValue) => prevValue + currentValue.honorarium
    const total = cart.reduce(totalReducer, 0)


    return (
        <div>
            <h3><i class="fas fa-user-check"></i> Person Added : {cart.length}</h3>
            <h2>Total Cost: ${total}</h2>
        </div>
    );
};

export default Sidecart;