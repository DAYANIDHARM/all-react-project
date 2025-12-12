import { Box, Typography } from '@mui/material';
import React from 'react'
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useFormik } from 'formik'

const FormikMarksheet = () => {
        const [list, setList] = useState([])
        const [editId, setEditId] = useState(null)
        var total = null;
        var percentage = null;
        var max = null;
        var min = null;

        const [ini, setIni] = useState({
                name: '',
                english: '',
                gujarati: '',
                hindi: ''
            })

        const formik = useFormik({
                enableReinitialize: 'true',
                initialValues: ini,
                onSubmit: (values) => {
                    setList([...list,  values])
                    
                    formik.handleReset()
                }
            })

        const totall = (i) => {   
             total = parseInt(i.english) + parseInt(i.gujarati) + parseInt(i.hindi)
            
            return total;
        }

        const percentagee = (i) => {
            
            total = parseInt(i.english) + parseInt(i.gujarati) + parseInt(i.hindi)
            percentage = total / 3;
            
            return percentage;
        }    

        const Max = (i) => {
            max = Math.max(parseInt(i.english ) , parseInt(i.gujarati) , parseInt(i.hindi))
            
            return max;
        }

        const Min = (i) => {
            min = Math.min(parseInt(i.english ) , parseInt(i.gujarati) , parseInt(i.hindi))
            
            return min;
        }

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
                                <TextField id="outlined-basic" name='name' label="Name"  variant="outlined" value={formik.values.name} onChange={formik.handleChange}   /><br /><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='english' label="English"  variant="outlined" type='number' value={formik.values.english} onChange={formik.handleChange}  /><br /><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='gujarati' label="Gujarati"  variant="outlined" type='number' value={formik.values.gujarati} onChange={formik.handleChange}  /><br /><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" name='hindi' label="Hindi"  variant="outlined" type='number' value={formik.values.hindi} onChange={formik.handleChange}  /><br /><br />
    
                            </Box>
    
                        </Box>
    
                        <Stack sx={{ textAlign: 'center', padding: '0px 50px' }}>
                            <Button sx={{ padding: '15px' }} variant="contained" type='submit'  >Submit</Button>
                        </Stack>
    </form>
                    </Box>
                </Box>

                        <Box sx={{display: 'flex' , justifyContent: 'center', paddingTop: '50px'}}>
                <table border={1}>
                    <thead>
                    <tr>
                        <td>Name</td>
                        <td>English</td>
                        <td>Gujarati</td>
                        <td>Hindi</td>
                        <td>Total</td>
                        <td>Percentage</td>
                        <td>Minimum</td>
                        <td>Maximum</td>
                        <td>Delete</td>
                        <td>Update</td>
                    </tr>
                    </thead>

                    {   
                        list.map((i,index) => (
                            <tr>
                                <td>{i.name}</td>
                                <td>{i.english}</td>
                                <td>{i.gujarati}</td>
                                <td>{i.hindi}</td>
                                <td>{totall(i)}</td>
                                <td>{percentagee(i)}</td>
                                <td>{Min(i)}</td>
                                <td>{Max(i)}</td>
                                <td><button onClick={() => deletedata(index)}>Delete</button></td>
                                <td><button onClick={() => updatedata(i,index)}>Update</button></td>
                            </tr>
                        )) 
                    }

                </table>
                    </Box>
            </div>
  )
}

export default FormikMarksheet
