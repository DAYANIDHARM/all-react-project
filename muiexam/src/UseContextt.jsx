import React, { useState, useEffect, createContext } from 'react'
import { Field, Form, Formik } from 'formik';
import axios from 'axios';
import UseTablee from './UseTablee';

export const dataContext = createContext()

const UseContextt = () => {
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
        axios.get('https://myapigenerator.onrender.com/api/Product', {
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
        console.log(list);

        const { _id, ...rest } = values

        if (editId != null) {
            axios.patch(`https://myapigenerator.onrender.com/api/Product/${editId}`, rest, {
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
        else {
            axios.post('https://myapigenerator.onrender.com/api/Product', values, {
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
            axios.delete(`https://myapigenerator.onrender.com/api/Product/${id}`, {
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
            <dataContext.Provider value={{ list, deleteData, editData }}>
                <UseTablee></UseTablee>
            </dataContext.Provider>
        </div>
    )
}

export default UseContextt
