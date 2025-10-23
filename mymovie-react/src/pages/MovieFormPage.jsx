import { useState } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function MovieFormPage() {
  const [form, setForm] = useState({ title:'', description:'', genre:'', releaseDate:'', rating:'', posterUrl:'' });
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post('/movies', form);
      navigate('/movies');
    } catch(err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Add Movie</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map(key => (
          <input key={key} name={key} placeholder={key} onChange={handleChange} />
        ))}
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
