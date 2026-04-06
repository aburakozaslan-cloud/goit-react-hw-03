import { useState , useEffect} from 'react'
import ContactForm from "./ContactForm/ContactForm.jsx"
import ContactList from "./ContactList/ContactList.jsx"
import SearchBox from "./SearchBox/SearchBox.jsx"
import css from './App.module.css'

const initialContacts = [
  { id: '1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: '2', name: 'Hermione Kline', number: '443-89-12' },
  { id: '3', name: 'Eden Clements', number: '645-17-79' },
  { id: '4', name: 'Annie Copeland', number: '227-91-26' },
]

const App = () => {

   const [contacts, setContacts] = useState(() => {
  const saved = localStorage.getItem('contacts')
  return saved ? JSON.parse(saved) : initialContacts
})

useEffect(() => {
  localStorage.setItem('contacts', JSON.stringify(contacts))
}, [contacts])

   const [filter, setFilter] = useState('')

   const addContact = (newContact) => {
    setContacts([...contacts, newContact])
  }  
   
    const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  )   

  const deleteContact = (contactId) => {
  setContacts(contacts.filter(contact => contact.id !== contactId))
  } 

  return (
<div className={css.form}>
  <h1>Phonebook</h1>
  <ContactForm onAddContact={addContact} />
  <SearchBox value={filter} onFilter={setFilter} />
  <ContactList contacts={filteredContacts} onDelete={deleteContact} />
</div>
  )
}
export default App
