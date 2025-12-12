import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getData, addItem, deleteItem, updateItem } from './marksheetslice';
import { Formik, Form, Field } from 'formik';

const CrudUi = () => {
  const dispatch = useDispatch();
  const list = useSelector(state => state.crud.list);

  const [editId, setEditId] = useState(null);
  const [initialValues, setInitialValues] = useState({
    Name: '',
    s1: '',
    s2: '',
    s3: ''
  });

  useEffect(() => {
    dispatch(getData());
  }, [dispatch]);

  const handleSubmit = (values, { resetForm }) => {
    if (editId) {
      dispatch(updateItem(editId, values));
      setEditId(null);
    } else {
      dispatch(addItem(values));
    }

    resetForm();
    setInitialValues({ Name: '', s1: '', s2: '',s3: '' });
  };

  const handleEdit = (item) => {
    setInitialValues(item);
    setEditId(item._id);
  };

  function Total(item){
  return parseInt(item.s1) + parseInt(item.s2) + parseInt(item.s3);
}

function Percentage(item){
  const total = Total(item);
  return (total / 3).toFixed(2);
}

function Min(item){
  return Math.min(parseInt(item.s1), parseInt(item.s2), parseInt(item.s3));
}

function Max(item){
  return Math.max(parseInt(item.s1), parseInt(item.s2), parseInt(item.s3));
}


  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        <Form>
          Name: <Field name="Name" type="text" /> <br /><br />
          S1: <Field name="s1" type="number" /> <br /><br />
          S2: <Field name="s2" type="number" /> <br /><br />
          S3: <Field name="s3" type="number" /> <br /><br />
          <button type="submit">{editId ? 'Update' : 'Submit'}</button>
        </Form>
      </Formik>

      <br /><br />
      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>S1</th>
            <th>S2</th>
            <th>S3</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Min</th>
            <th>Max</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {list.map(item => (
            <tr key={item._id}>
              <td>{item.Name}</td>
              <td>{item.s1}</td>
              <td>{item.s2}</td>
              <td>{item.s3}</td>
              <td>{Total(item)}</td>
              <td>{Percentage(item)}</td>
              <td>{Min(item)}</td>
              <td>{Max(item)}</td>
              <td><button onClick={() => dispatch(deleteItem(item._id))}>Delete</button></td>
              <td><button onClick={() => handleEdit(item)}>Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CrudUi;

