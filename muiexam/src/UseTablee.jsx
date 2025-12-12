import React, { useContext } from 'react'
import { dataContext } from './UseContextt';

const UseTablee = () => {
    const { list, deleteData, editData } = useContext(dataContext);
    
    return (
        <div>
            <table border={1}>
                <tr>
                    <td>Name</td>
                    <td>Price</td>
                    <td>Color</td>
                    <td>Delete</td>
                    <td>Update</td>
                </tr>
                {
                    list.map((i, index) => (
                        <tr key={index}>
                            <td>{i.Name}</td>
                            <td>{i.Price}</td>
                            <td>{i.Color}</td>
                            <td><button onClick={() => deleteData(i._id)}>Delete</button></td>
                            <td><button onClick={() => editData(i)}>Update</button></td>
                        </tr>
                    ))
                }
            </table>
        </div>
    )
}

export default UseTablee
