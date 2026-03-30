import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [form, setForm] = useState({ firstName: '', lastName: '', age: '', email: '' });
  const [errors, setErrors] = useState({}); 

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => setUsers(data.users))
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {}; 

    if (!form.firstName.trim()) newErrors.firstName = "Имя обязательно";
    if (!form.lastName.trim()) newErrors.lastName = "Фамилия обязательна";
    if (!form.email.includes('@')) newErrors.email = "Нужен корректный email";
    if (!form.age || Number(form.age) <= 0) newErrors.age = "Возраст должен быть > 0";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      
      const newUser = { ...form, id: Date.now() };
      setUsers(prev => [newUser, ...prev]);
      
      setForm({ firstName: '', lastName: '', age: '', email: '' });
      setErrors({});
    }
  };

  const filteredUsers = users.filter(user => 
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h1>User Management System</h1>

      <input 
        type="text" 
        placeholder="Search users..." 
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <form className="user-form" onSubmit={handleSubmit}>
        <div className="user-form__field">
          <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" />
          {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
        </div>

        <div className="user-form__field">
          <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" />
          {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
        </div>

        <div className="user-form__field">
          <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Age" />
          {errors.age && <span className="error-msg">{errors.age}</span>}
        </div>

        <div className="user-form__field">
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <button type="submit" className="user-form__button">Add User</button>
      </form>

      <div className="user-list">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.firstName} {user.lastName}</h3>
            <p>Age: {user.age}</p>
            <p>Email: {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

