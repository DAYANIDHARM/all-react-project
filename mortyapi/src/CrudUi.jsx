import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getData, addItem, deleteItem, updateItem } from './CrudSlice';
import { Formik, Form, Field } from 'formik';

const CrudUi = () => {
  const dispatch = useDispatch();
  const list = useSelector(state => state.crud.list);

  const [editId, setEditId] = useState(null);
  const [initialValues, setInitialValues] = useState({
    Name: '',
    Price: '',
    Color: ''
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
    setInitialValues({ Name: '', Price: '', Color: '' });
  };

  const handleEdit = (item) => {
    setInitialValues(item);
    setEditId(item._id);
  };

  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        <Form>
          Name: <Field name="Name" type="text" /> <br /><br />
          Price: <Field name="Price" type="number" /> <br /><br />
          Color: <Field name="Color" type="text" /> <br /><br />
          <button type="submit">{editId ? 'Update' : 'Submit'}</button>
        </Form>
      </Formik>

      <br /><br />
      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Color</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {list.map(item => (
            <tr key={item._id}>
              <td>{item.Name}</td>
              <td>{item.Price}</td>
              <td>{item.Color}</td>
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
