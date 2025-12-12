import { Box, Typography } from '@mui/material';
import React from 'react'
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const StudMarksheet = () => {
        
        const [name, setName] = useState("")
        const [english, setEnglish] = useState("")
        const [gujarati, setGujarati] = useState("")
        const [hindi, setHindi] = useState("")
        var [total, setTotal] = useState(null)
        var [percentage , setPercentage] = useState(null)
        var [max , setmax] = useState(null)
        var [min , setMin] = useState(null)
        const [list, setList] = useState([])
        const [editid , setEditid] = useState(null)

        
        const totall = () => {
            total = parseInt(english ) + parseInt(gujarati) + parseInt(hindi)
            
            return total;
        }

        const percentagee = () => {
            totall();
            percentage = total / 3;
            
            return percentage;
        }    

        const Max = () => {
            max = Math.max(parseInt(english ) , parseInt(gujarati) , parseInt(hindi))
            
            return max;
        }

        const Min = () => {
            min = Math.min(parseInt(english ) , parseInt(gujarati) , parseInt(hindi))
            
            return min;
        }

        const SubmitBtn = () => {
            console.log(name);
            
            totall()
            percentagee()
            Max()
            Min();
            const obj = {name , english , gujarati , hindi , total , percentage , max , min}
            
            if (editid != null) {
            let copyData = [...list]
            copyData[editid] = obj
            setList(copyData)
            setEditid(null)
        }
        else{
            setList([...list, obj])
        } 
            
            setName('')
            setEnglish('')
            setGujarati('')
            setHindi('')
        }

        const Deletebtn = (index) => {
            let copylist = [...list]
            copylist.splice(index , 1)
            setList(copylist)
        }

        const Updatebtn = (i , index) => {
            var obj = {name , english , gujarati , hindi}

            let updatadata = ( obj )

            setName(i.name)
            setEnglish(i.english)
            setGujarati(i.gujarati)
            setHindi(i.hindi)

            setEditid(index)
        }

  return (
    <div>
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
    
                    <Box >
    
                        <Typography variant='h2'>Regestration Form</Typography>
    
                        <Box sx={{ padding: '25px 0px' }}>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" label="Name" value={name} variant="outlined" onChange={(e) => setName(e.target.value)} /><br /><br />
                                <Typography variant='p' className='Errorname' sx={{display:'none' , color: 'red'}}>Please Enter First Name <br /></Typography><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" label="English" value={english} variant="outlined" type='number' onChange={(e) => setEnglish(e.target.value)} /><br /><br />
                                <Typography variant='p' className='Errorenglish' sx={{display:'none' , color: 'red'}}>Please Enter Middle Name <br /></Typography><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" label="Gujarati" value={gujarati} variant="outlined" type='number' onChange={(e) => setGujarati(e.target.value)} /><br /><br />
                                <Typography variant='p' className='Errorgujarati' sx={{display:'none' , color: 'red'}}>Please Enter Last Name <br /></Typography><br />
                            </Box>
    
                            <Box sx={{ textAlign: 'center' }}>
                                <TextField id="outlined-basic" label="Hindi" value={hindi} variant="outlined" type='number' onChange={(e) => setHindi(e.target.value)} /><br /><br />
                                <Typography variant='p' className='Errorhindi' sx={{display:'none' , color: 'red'}}>Please Enter Age <br /></Typography><br />
    
                            </Box>
    
                        </Box>
    
                        <Stack sx={{ textAlign: 'center', padding: '0px 50px' }}>
                            <Button sx={{ padding: '15px' }} variant="contained" onClick={SubmitBtn} >Submit</Button>
                        </Stack>
    
                        <Box sx={{display: 'flex' , justifyContent: 'center', paddingTop: '50px'}}>
                        </Box>
                    </Box>
                </Box>

                <table border={1}>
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

                    {   
                        list.map((i,index) => (
                            <tr>
                                <td>{i.name}</td>
                                <td>{i.english}</td>
                                <td>{i.gujarati}</td>
                                <td>{i.hindi}</td>
                                <td>{i.total}</td>
                                <td>{i.percentage}</td>
                                <td>{i.min}</td>
                                <td>{i.max}</td>
                                <td><button onClick={() => Deletebtn(index)}>Delete</button></td>
                                <td><button onClick={() => Updatebtn(i,index)}>Update</button></td>
                            </tr>
                        )) 
                    }
                </table>
            </div>
  )
}

export default StudMarksheet
