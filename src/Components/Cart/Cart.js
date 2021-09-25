import React, { useEffect, useState } from 'react';
import Person from '../Persons/Person';

const Cart = () => {
    const [persons, setPerson] = useState([])


    useEffect(() => {
        fetch("/fakePerson.json")
            .then(res => res.json())
            .then(data => setPerson(data))
    }, [])
    return (
        <div>
            <div className="row">
                <div className="col-md-9">

                    <div className="row ">
                        {
                            persons.map(person =>

                                <Person
                                    person={person}
                                ></Person>
                            )
                        }

                    </div>
                    {/* akhane card add korbo  */}


                </div>
                <div className="col-md-3">
                    {/* akhane amra card calculation korbo  */}

                </div>

            </div>
        </div>
    );
};

export default Cart;