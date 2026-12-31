import db from '../config/database.js';

export async function getStudents(req, res) {
  try {
    const [rows] = await db.execute('SELECT id, name, email, course, created_at FROM students ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('getStudents:', error.message);
    res.status(500).json({ message: 'Unable to retrieve students.' });
  }
}

export async function createStudent(req, res) {
  const { name, email, course = '' } = req.body;
  if (!name?.trim() || !email?.trim()) return res.status(400).json({ message: 'Name and email are required.' });
  try {
    const [result] = await db.execute(
      'INSERT INTO students (name, email, course) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), course.trim()]
    );
    res.status(201).json({ id: result.insertId, name: name.trim(), email: email.trim(), course: course.trim() });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That email address is already registered.' });
    console.error('createStudent:', error.message);
    res.status(500).json({ message: 'Unable to create student.' });
  }
}

export async function updateStudent(req, res) {
  const { name, email, course = '' } = req.body;
  if (!name?.trim() || !email?.trim()) return res.status(400).json({ message: 'Name and email are required.' });
  try {
    const [result] = await db.execute(
      'UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?',
      [name.trim(), email.trim(), course.trim(), req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student updated.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'That email address is already registered.' });
    console.error('updateStudent:', error.message);
    res.status(500).json({ message: 'Unable to update student.' });
  }
}

export async function deleteStudent(req, res) {
  try {
    const [result] = await db.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted.' });
  } catch (error) {
    console.error('deleteStudent:', error.message);
    res.status(500).json({ message: 'Unable to delete student.' });
  }
}