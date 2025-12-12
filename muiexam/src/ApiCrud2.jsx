import React, { useState, useEffect } from 'react'
import { Field, Form, Formik } from 'formik';
import axios from 'axios';

const ApiCrud2 = () => {

    const [ini, setIni] = useState({
        Name: '',
        Gujarati: '',
        Hindi: '',
        English: ''
    })

    const [list, setList] = useState([])

    const [editid, setEditId] = useState(null)

    const [searchInput, setSearchInput] = useState('');
    const [filteredList, setFilteredList] = useState([]);


    const token = "d71D06yXKhEb6jQG";

    useEffect(() => {
        viewData()
    }, [])

    useEffect(() => {
    if (searchInput.trim() === '') {
        setFilteredList([]);
    }
}, [searchInput]);


    function viewData() {
        axios.get('https://generateapi.techsnack.online/api/MarkSheet', {
            headers: {
                Authorization: token
            }
        })
            .then((res) => {
                setList(res.data.Data)
            })
            .catch((error) => {
                console.log(error);
            })
    }

    const handleSubmit = (values, { resetForm }) => {
        // console.log(values);

        const { _id, ...rest } = values

        if (editid != null) {
            axios.patch(`https://generateapi.techsnack.online/api/MarkSheet/${editid}`, rest, {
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
                        Gujarati: '',
                        Hindi: '',
                        English: ''
                    })
                })
                .catch((error) => {
                    console.log(error);
                })
        }
        else {
            axios.post('https://generateapi.techsnack.online/api/MarkSheet', values, {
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

    function deleteData(id) {
        axios.delete(`https://generateapi.techsnack.online/api/MarkSheet/${id}`, {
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

    const updateData = (item) => {
        setIni(item)
        setEditId(item._id)
    }

    function Total(i) {
        var total = (i.Gujarati) + (i.Hindi) + (i.English);
        return total
    }

    function Max(i) {
        var max = Math.max((i.Gujarati), (i.Hindi), (i.English))
        return max;
    }

    function Min(i) {
        var min = Math.min((i.Gujarati), (i.Hindi), (i.English))
        return min;
    }

    function Percentage(i) {
        var total = (i.Gujarati) + (i.Hindi) + (i.English);
        var percentage = total / 3;
        return percentage;
    }

    const handleSearch = () => {
    const filtered = list.filter(item =>
        item.Name.toLowerCase().includes(searchInput.toLowerCase())
    );

    if (filtered.length === 0) {
        alert('Data not Found');
    }
    setFilteredList(filtered);
};




    return (
        <div>
            <Formik
                enableReinitialize
                initialValues={ini}
                onSubmit={handleSubmit}
            >
                <Form>
                    <h2> Name : <Field type="text" name="Name"></Field></h2>
                    <h2> Gujarati : <Field type="number" name="Gujarati"></Field></h2>
                    <h2> Hindi : <Field type="number" name="Hindi"></Field></h2>
                    <h2> English : <Field type="number" name="English"></Field></h2>
                    <button type='submit'>Submit</button>
                </Form>
            </Formik>


            <br />
            <h2>
    Find: 
    <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
    />
    <button onClick={handleSearch}>Submit</button>
</h2>




            <br /><br />

            <table border={1}>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Gujarati</td>
                        <td>Hindi</td>
                        <td>English</td>
                        <td>Total</td>
                        <td>Maximum</td>
                        <td>Minimum</td>
                        <td>Percentage</td>
                        <td>Delete</td>
                        <td>Update</td>
                    </tr>
                </thead>

                <tbody>
    {
        (filteredList.length > 0 ? filteredList : list).map((i, index) => (
            <tr key={index}>
                <td>{i.Name}</td>
                <td>{i.Gujarati}</td>
                <td>{i.Hindi}</td>
                <td>{i.English}</td>
                <td>{Total(i)}</td>
                <td>{Max(i)}</td>
                <td>{Min(i)}</td>
                <td>{Percentage(i)}</td>
                <td><button onClick={() => deleteData(i._id)}>Delete</button></td>
                <td><button onClick={() => updateData(i)}>Update</button></td>
            </tr>
        ))
    }
</tbody>

            </table>
        </div>
    )
}

export default ApiCrud2
