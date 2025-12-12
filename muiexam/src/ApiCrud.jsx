import React, { useState , useEffect } from 'react'
import { Field, Form, Formik } from 'formik';
import axios from 'axios';

const ApiCrud = () => {

    const [ini, setIni] = useState({
        Name: '',
        Price: '',
        Color: ''
    })

    const token = "d71D06yXKhEb6jQG"

     const [editId, setEditId] = useState(null)

     const [list, setList] = useState([])

    useEffect(() => {
        viewData()
    }, [])

    function viewData() {
        axios.get('https://generateapi.techsnack.online/api/Card', {
            headers: {
                Authorization: token
            }
        })
            .then((res) => {
                setList(res.data.Data)
                console.log(res);
            })
            .catch((error) => {
                console.log(error);
            })
    }



    const handleSubmit = (values, { resetForm }) => {
        // console.log(setList);

        const { _id, ...rest } = values

        if(editId != null)
        {
            axios.patch(`https://generateapi.techsnack.online/api/Card/${editId}`,rest, {
                headers: {
                    Authorization: token
                }
            })
                .then(() => {
                    viewData()
                    resetForm()
                    setEditId(null)
                    setIni({
                            Name: '',
                            Price: '',
                            Color: ''
                        })
                })
                .catch((error) => {
                    console.log(error);
                })
        }
        else
        {
            axios.post('https://generateapi.techsnack.online/api/Card', values, {
            headers: {
                Authorization: token
            }
        })
            .then(() => {
                viewData()
                resetForm()
            })
            .catch((error) => {
                console.log(error);
            })
        }
    }

    const deleteData = (id) => {
        // axios.delete('https://generateapi.onrender.com/api/product/'+id)
        axios.delete(`https://generateapi.techsnack.online/api/Card/${id}`, {
            headers: {
                Authorization: token
            }
        })
            .then(() => {
                viewData()
            })
            .catch((error) => {
                console.log(error);
            })
    }

    const editData = (item) => {
        setIni(item)
        setEditId(item._id)
    }
    

    return (
        <div>
             <Formik
                enableReinitialize
                initialValues={ini}
                onSubmit={handleSubmit}
            >
                <Form>
                    Name : <Field type="text" name="Name"></Field> <br /><br />
                    Price : <Field type="number" name="Price"></Field> <br /><br />
                    Color : <Field type="text" name="Color"></Field> <br /><br />
                    <button type='submit'>Submit</button>
                </Form>
            </Formik>
            <br /><br />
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
export default ApiCrud