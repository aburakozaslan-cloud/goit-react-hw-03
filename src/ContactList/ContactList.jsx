import Contact from "./Contact/Contact.jsx"
import css from './ContactList.module.css'

const ContactList = ({ contacts , onDelete}) => {
    if (contacts.length === 0) {
    return <p className={css.emptyMessage}>No contacts found.</p>;
  }
 return (
    <ul className={css.list}>
      {contacts.map(contact => (
      <Contact
          key={contact.id}
          name={contact.name}
          number={contact.number}
          onDelete={() => onDelete(contact.id)}
        />
      ))}
    </ul>
  )
} 

export default ContactList