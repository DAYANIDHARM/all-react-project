import { Formik , Form , Field } from "formik";
import React from "react";

const ReduxCUi = () => {
  return (
    <div>
      <Formik>
        <Form>
          Name: <Field name="name" type="text" /> <br /><br />
          Subject1 : <Field name="s1" type="number" /> <br /><br />
          Subject2 : <Field name="s2" type="text" /> <br /><br />
          Subject3 : <Field name="s3" type="text" /> <br /><br />
          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </div>
  );
};

export default ReduxCUi;
