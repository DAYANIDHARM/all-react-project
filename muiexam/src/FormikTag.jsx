import React, { useState } from 'react'
import { Field, Form, Formik } from 'formik';
import * as Yup from 'yup';

const FormikTag = () => {

    const [ini , setIni] = useState({
        name : '',
        surname : ''
    })

    const [list , setList] =useState([])
    const [editId, setEditId] = useState(null)

    const handleSubmit = (values , {resetForm}) => {
        console.log();
        if (editId != null) {
            let copyData = [...list]
            copyData[editId] = values
            setList(copyData)
            setEditId(null)
            setIni({
                name: '',
                surname: ''
            })
        }
        else {
            setList([...list, values])
        }
        resetForm()
    }
    
    const deleteData = (i, index) => {
        let copydata = [...list]
        copydata.splice(index, 1)
        setList(copydata)
    }
    
    const editData = (i, index) => {
        setIni(i)
        setEditId(index)
    }
    
    const errorschema = Yup.object().shape({
        name: Yup.string()
        .required('Enter Valid Name'),
        surname: Yup.string()
        .required('Enter Valid Surname')
                })

    return (
        <div>
            <Formik
                enableReinitialize
                initialValues={ini}
                validationSchema={errorschema}
                onSubmit={handleSubmit}>
                    {({ errors, touched }) => (
                <Form>
                    <h1>Regestration Form</h1>
                    <h3>Name : <Field name="name"></Field>
                    {touched.name && errors.name  ?<p style={{ color: 'red' }}>{errors.name}</p> : null}
                    </h3>
                    
                    <h3>Surname : <Field name="surname"></Field></h3>
                    <button type='submit'>Submit</button>
                </Form>
                )}
            </Formik>
<br /><br />
            <table border={1}>
                <tr>
                    <td>Name</td>
                    <td>Surname</td>
                    <td>Delete</td>
                    {/* <td>UPDATE</td> */}
                </tr>
                {
                    list.map((i, index) => (
                        <tr key={index}>
                            <td>{i.name}</td>
                            <td>{i.surname}</td>
                            <td><button onClick={() => deleteData(i, index)}>Delete</button></td>
                            {/* <td><button onClick={() => editData(i, index)}>UPDATE</button></td> */}
                        </tr>
                    ))
                }
            </table>
        </div>
    )
}
export default FormikTag