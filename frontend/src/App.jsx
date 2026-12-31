import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function App() {
  const empty = { name: '', email: '', course: '' };
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    setLoading(true);
    try {
      const response = await fetch(`${API}/students`);
      if (!response.ok) throw new Error('Could not load students');
      setStudents(await response.json());
      setMessage('');
    } catch (error) {
      setMessage(`${error.message}. Check that the backend and database are running.`);
    } finally { setLoading(false); }
  }

  useEffect(() => { loadStudents(); }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    const url = editingId ? `${API}/students/${editingId}` : `${API}/students`;
    try {
      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Request failed');
      setForm(empty);
      setEditingId(null);
      setMessage(editingId ? 'Student updated.' : 'Student added.');
      await loadStudents();
    } catch (error) { setMessage(error.message); }
  }

  function edit(student) {
    setForm({ name: student.name, email: student.email, course: student.course || '' });
    setEditingId(student.id);
  }

  async function remove(id) {
    if (!window.confirm('Delete this student?')) return;
    try {
      const response = await fetch(`${API}/students/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete failed');
      setMessage('Student deleted.');
      await loadStudents();
    } catch (error) { setMessage(error.message); }
  }

  const visible = students.filter(s =>
    `${s.name} ${s.email} ${s.course || ''}`.toLowerCase().includes(search.toLowerCase())
  );

  return <main className="container">
    <header><p className="eyebrow">PRACTICE PROJECT</p><h1>Student Management</h1><p className="sub">Add, view, update and delete student records.</p></header>
    {message && <div className="message" role="status">{message}</div>}
    <section className="panel">
      <h2>{editingId ? 'Edit student' : 'Add a student'}</h2>
      <form onSubmit={submit}>
        <label>Full name<input name="name" value={form.name} onChange={updateField} required maxLength="100" /></label>
        <label>Email address<input name="email" type="email" value={form.email} onChange={updateField} required maxLength="150" /></label>
        <label>Course<input name="course" value={form.course} onChange={updateField} maxLength="100" placeholder="e.g. B.Sc IT" /></label>
        <div className="actions"><button type="submit">{editingId ? 'Save changes' : 'Add student'}</button>
          {editingId && <button className="secondary" type="button" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>}</div>
      </form>
    </section>
    <section className="list-section">
      <div className="list-heading"><div><h2>Students</h2><p>{students.length} total records</p></div>
        <input className="search" aria-label="Search students" placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} /></div>
      {loading ? <p>Loading students...</p> : visible.length === 0 ? <p className="empty">No students found.</p> :
        <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Course</th><th>Actions</th></tr></thead>
          <tbody>{visible.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.course || '—'}</td>
            <td className="row-actions"><button className="small secondary" onClick={() => edit(s)}>Edit</button><button className="small danger" onClick={() => remove(s.id)}>Delete</button></td>
          </tr>)}</tbody></table></div>}
    </section>
    <footer>Student Management · React + Node.js + MySQL</footer>
  </main>;
}