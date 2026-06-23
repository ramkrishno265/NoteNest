import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
    const { token, logout } = useContext(AuthContext);
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    // ১. ডাটাবেজ থেকে এই ইউজারের সব নোটস নিয়ে আসা (Fetch Notes)
    const fetchNotes = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/notes', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotes(res.data);
        } catch (err) {
            console.error('Error fetching notes:', err);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    // ২. নতুন নোট তৈরি করা (Create Note)
    const handleCreateNote = async (e) => {
        e.preventDefault();
        if (!title || !content) {
            setError('Please fill in all fields');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/notes', 
                { title, content },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setTitle('');
            setContent('');
            setError('');
            fetchNotes(); // নোট সেভ হওয়ার পর লিস্টটি রিফ্রেশ করার জন্য
        } catch (err) {
            setError('Failed to create note');
        }
    };

    // ৩. নোট ডিলিট করা (Delete Note)
    const handleDeleteNote = async (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            try {
                await axios.delete(`http://localhost:5000/api/notes/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchNotes(); // ডিলিট হওয়ার পর লিস্ট রিফ্রেশ
            } catch (err) {
                console.error('Error deleting note:', err);
            }
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            {/* হেডার সেকশন */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                <h2>NoteNest 📝</h2>
                <button onClick={logout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>

            {/* নতুন নোট তৈরির ফর্ম */}
            <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                <h3>Add a New Note</h3>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <form onSubmit={handleCreateNote}>
                    <div style={{ marginBottom: '10px' }}>
                        <input 
                            type="text" 
                            placeholder="Note Title" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <textarea 
                            placeholder="Take a note..." 
                            rows="4" 
                            value={content} 
                            onChange={(e) => setContent(e.target.value)} 
                            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical' }}
                        />
                    </div>
                    <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Save Note
                    </button>
                </form>
            </div>

            {/* নোটগুলো গ্রিড আকারে দেখানোর সেকশন */}
            <div style={{ marginTop: '40px' }}>
                <h3>Your Notes</h3>
                {notes.length === 0 ? <p>No notes available. Start adding some!</p> : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '20px' }}>
                        {notes.map((note) => (
                            <div key={note._id} style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '15px', backgroundColor: '#fffbe6', boxShadow: '2px 2px 5px rgba(0,0,0,0.05)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <div>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>{note.title}</h4>
                                    <p style={{ margin: '0', fontSize: '14px', color: '#555', whiteSpace: 'pre-wrap' }}>{note.content}</p>
                                </div>
                                <div style={{ marginTop: '15px', textAlign: 'right' }}>
                                    <button 
                                        onClick={() => handleDeleteNote(note._id)} 
                                        style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Delete 🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;