import axios from 'axios'
import React, { useEffect, useState } from 'react'
import image2 from './image/image 1 (1).jpg'

const ApiCalling = () => {
    var n = 0
    const [list, setList] = useState([])
    const [no, setNo] = useState()


    useEffect(() => {
        viewdata()
    },[no])

        function viewdata(){
            axios.get('https://jsonplaceholder.typicode.com/comments')
        .then((res) => {
            setList(res.data)
            console.log(res.data);
        })
        .catch((error) => {
            console.log(error);
        })
        }
    
    

  return (
    <div>
       <table border={1}>
            <tr>
                <td>postId</td>
                <td>id</td>
                <td>name</td>
                <td>email</td>
                <td>body</td>
            </tr>
            {
                list.map((i,index) => (
                    <tr>
                        <td>{i.postId}</td>
                        <td>{i.name}</td>
                        <td>{i.name}</td>
                        <td>{i.email}</td>
                        <td>{i.body}</td>
                    </tr>
                ))
            }
       </table>
       <button >Click Me!</button>
    </div>
  )
}

export default ApiCalling
