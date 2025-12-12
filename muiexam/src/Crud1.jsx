import { Box, Typography } from '@mui/material';
import React from 'react'
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Crud1 = () => {

    const [fname, setFName] = useState("")
    const [mname, setMName] = useState("")
    const [lname, setLName] = useState("")
    const [age, setAge] = useState("")
    const [phone, setPhone] = useState("")
    const [list, setList] = useState([])
    const [editid , setEditid] = useState(null)

    const SubmitBtn = () => {
        // console.log(fname);
        // console.log(mname);
        // console.log(lname);
        // console.log(age);
        // console.log(phone);

        if(!fname){
            document.getElementsByClassName('Errorfname')[0].style.display = "block"
        }
        else{
            document.getElementsByClassName('Errorfname')[0].style.display = "none"
        }

        if(!mname){
            document.getElementsByClassName('Errormname')[0].style.display = "block"
        }
        else{
            document.getElementsByClassName('Errormname')[0].style.display = "none"
        }

        if(!lname){
            document.getElementsByClassName('Errorlname')[0].style.display = "block"
        }
        else{
            document.getElementsByClassName('Errorlname')[0].style.display = "none"
        }

        if(!age){
            document.getElementsByClassName('Errorage')[0].style.display = "block"
        }
        else{
            document.getElementsByClassName('Errorage')[0].style.display = "none"
        }

        if(!phone){
            document.getElementsByClassName('Errorphone')[0].style.display = "block"
        }
        else{
            document.getElementsByClassName('Errorphone')[0].style.display = "none"
        }

        const obj = { fname, mname, lname, age, phone }
        // console.log(obj);

        if (fname && mname && lname && age && phone) {
            
        
        if (editid != null) {
            let copyData = [...list]
            copyData[editid] = obj
            setList(copyData)
            setEditid(null)
        }
        else{
            setList([...list, obj])
        }
}
        setFName('')
        setMName('')
        setLName('')
        setAge('')
        setPhone('')

    }

    const Deletecrud = (index) => {

       let copylist = [...list]
       copylist.splice(index , 1)
       setList(copylist)
    }

    const Updatecrud = (i,index) => {  
        var obj = { fname, mname, lname, age, phone }

        let updatadata = ( obj )

        setFName(i.fname)
        setMName(i.mname)
        setLName(i.lname)
        setAge(i.age)
        setPhone(i.phone)

        setEditid(index)
    }
    return (
        <div>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>

                <Box >

                    <Typography variant='h2'>Regestration Form</Typography>

                    <Box sx={{ padding: '25px 0px' }}>

                        <Box sx={{ textAlign: 'center' }}>
                            <TextField id="outlined-basic" label="First Name" value={fname} variant="outlined" onChange={(e) => setFName(e.target.value)} /><br />
                            <Typography variant='p' className='Errorfname' sx={{display:'none' , color: 'red'}}>Please Enter First Name <br /></Typography><br />
                        </Box>

                        <Box sx={{ textAlign: 'center' }}>
                            <TextField id="outlined-basic" label="Middle Name" value={mname} variant="outlined" onChange={(e) => setMName(e.target.value)} /><br />
                            <Typography variant='p' className='Errormname' sx={{display:'none' , color: 'red'}}>Please Enter Middle Name <br /></Typography><br />
                        </Box>

                        <Box sx={{ textAlign: 'center' }}>
                            <TextField id="outlined-basic" label="Last Name" value={lname} variant="outlined" onChange={(e) => setLName(e.target.value)} /><br />
                            <Typography variant='p' className='Errorlname' sx={{display:'none' , color: 'red'}}>Please Enter Last Name <br /></Typography><br />
                        </Box>

                        <Box sx={{ textAlign: 'center' }}>
                            <TextField id="outlined-basic" label="Age" value={age} variant="outlined" type='number' onChange={(e) => setAge(e.target.value)} /><br />
                            <Typography variant='p' className='Errorage' sx={{display:'none' , color: 'red'}}>Please Enter Age <br /></Typography><br />

                        </Box>

                        <Box sx={{ textAlign: 'center' }}>
                            <TextField id="outlined-basic" label="Phone No." value={phone} variant="outlined" type='number' onChange={(e) => setPhone(e.target.value)} /><br />
                            <Typography variant='p' className='Errorphone' sx={{display:'none' , color: 'red'}}>Please Enter Phone No. <br /></Typography><br />
                        </Box>

                    </Box>

                    <Stack sx={{ textAlign: 'center', padding: '0px 50px' }}>
                        <Button sx={{ padding: '15px' }} variant="contained" onClick={SubmitBtn}>Submit</Button>
                    </Stack>

                    <Box sx={{display: 'flex' , justifyContent: 'center', paddingTop: '50px'}}>
                    <table  border={1}>
                        <tr>
                            <td>First Name</td>
                            <td>Middle Name</td>
                            <td>Last Name</td>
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
                                        <td><button onClick={() => Deletecrud(index)}>Delete</button></td>
                                        <td><button onClick={() => Updatecrud(i,index)}>Update</button></td>

                                    </tr>
                                ))
                            }     
                    </table>
                    </Box>
                </Box>

            </Box>
        </div>
    )
}

export default Crud1
