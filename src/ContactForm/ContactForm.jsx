import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { nanoid } from 'nanoid'
import css from './ContactForm.module.css'

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, 'Minimum 3 characters')
    .max(50, 'Maximum 50 characters')
    .required('Name is required'),
  number: Yup.string()
    .matches(/^[0-9+\-\s]+$/, 'Only digits, spaces, dashes and plus signs are allowed')
    .min(3, 'Minimum 3 characters')
    .max(50, 'Maximum 50 characters')
    .required('Number is required'),
})

const initialValues = {
  name: '',
  number: '',
}

const ContactForm = ({ onAddContact }) => {
  const handleSubmit = (values, actions) => {
    onAddContact({
      id: nanoid(),
      name: values.name,
      number: values.number,
    })
    actions.resetForm() 
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div className={css.fieldWrapper}>
          <label className={css.label}>Name</label>
          <Field className={css.input} type="text" name="name" />
          <ErrorMessage className={css.error} name="name" component="span" />
        </div>

        <div className={css.fieldWrapper}>
          <label className={css.label}>Number</label>
          <Field className={css.input} type="tel" name="number" />
          <ErrorMessage className={css.error} name="number" component="span" />
        </div>

        <button className={css.btn} type="submit">Add contact</button>
      </Form>
    </Formik>
  )
}
export default ContactForm