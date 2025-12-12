import React, { useState } from 'react'
import { Box, Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useFormik } from 'formik'
import * as Yup from 'yup';

const Formik = () => {

    const [list, setList] = useState([])

    const [ini, setIni] = useState({
        fname: '',
        mname: '',
        lname: '',
        age: '',
        phone: ''
    })

    const [editId, setEditId] = useState(null)

    const formik = useFormik({
        enableReinitialize: 'true',
        initialValues: ini,
        validationSchema: Yup.object({
            fname: Yup.string()
                .required('Enter Valid First Name'),
            mname: Yup.string()
                .required('Enter Valid Middle Name'),
            lname: Yup.string()
                .required('Enter Valid Last Name'),
            age: Yup.string()
                .required('Enter Valid Age'),
            phone: Yup.string()
                .required('Enter Valid Phone')
        }),
        onSubmit: (values) => {
            console.log(values);
            

            if (editId != null) {
                let copyData = [...list]
                copyData[editId] = values
                setList(copyData)
                setEditId(null)
                setIni({
                    fname: '',
                    mname: '',
                    lname: '',
                    age: '',
                    phone: ''
                })
            }
            else {
                setList([...list, values])
            }

            formik.handleReset()
        }
    })

    const deletedata = (index) => {
        let copylist = [...list]
        copylist.splice(index, 1)
        setList(copylist)
        console.log(index);

    }

    const updatedata = (i, index) => {
        setIni(i)
        setEditId(index)
    }
    return (
        <div>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>

                <Box >

                    <Typography variant='h2'>Regestration Form</Typography>

                    <form action="" onSubmit={formik.handleSubmit}>
                        <Box sx={{ padding: '25px 0px' }}>

                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='fname' label="First Name" variant="outlined" type='text' value={formik.values.fname} onChange={formik.handleChange}/><br />
                                {formik.touched.fname && formik.errors.fname  ?<p style={{ color: 'red' }}>{formik.errors.fname}</p> : null}
                                    <br />               
                            </Box>

                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='mname' label="Middle Name" variant="outlined" type='text' value={formik.values.mname} onChange={formik.handleChange} /><br />
                                {formik.touched.mname && formik.errors.mname  ?<p style={{ color: 'red' }}>{formik.errors.mname}</p> : null}
                                <br />
                            </Box>

                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='lname' label="Last Name" variant="outlined" type='text' value={formik.values.lname} onChange={formik.handleChange} /><br />
                                {formik.touched.lname && formik.errors.lname  ?<p style={{ color: 'red' }}>{formik.errors.lname}</p> : null}
                                <br />
                            </Box>

                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='age' label="Age" variant="outlined" type='number' value={formik.values.age} onChange={formik.handleChange} /><br />
                                {formik.touched.age && formik.errors.age  ?<p style={{ color: 'red' }}>{formik.errors.age}</p> : null}
                                <br />
                            </Box>

                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='phone' label="Phone No." variant="outlined" type='number' value={formik.values.phone} onChange={formik.handleChange} /><br />
                                {formik.touched.phone && formik.errors.phone  ?<p style={{ color: 'red' }}>{formik.errors.phone}</p> : null}
                                <br />
                            </Box>

                        </Box>

                        <Stack sx={{ textAlign: 'center', padding: '0px 50px' }}>
                            <Button sx={{ padding: '15px' }} variant="contained" type='submit' >Submit</Button>
                        </Stack>
                    </form>
<br /><br />
                    <table border={1}>
                        <tr>
                            <td>First Name</td>
                            <td>Middle Name</td>
                            <td>Last name</td>
                            <td>Age</td>
                            <td>Phone No.</td>
                            <td>Delete</td>
                            <td>Update</td>
                        </tr>
                        {
                            list.map((i, index) => (
                                <tr>
                                    <td>{i.fname}</td>
                                    <td>{i.mname}</td>
                                    <td>{i.lname}</td>
                                    <td>{i.age}</td>
                                    <td>{i.phone}</td>
                                    <td> <button onClick={() => deletedata(index)}>Delete</button> </td>
                                    <td> <button onClick={() => updatedata(i, index)}>Update</button> </td>
                                </tr>
                            ))
                        }
                    </table>

                </Box>

            </Box>
        </div>
    )
}

export default Formik
