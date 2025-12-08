import { useState, useEffect } from 'react';
import './Admin.css';

interface Book {
    id: number;
    title: string;
    year: string;
    description: string;
    image: string;
}

interface Publication {
    id: number;
    year: string;
    title: string;
    subtitle: string;
    downloadLink: string;
}

interface Article {
    id: number;
    title: string;
    image: string;
    description: string;
}

const API_URL = 'http://localhost:3001/api';
const ADMIN_PASSWORD = 'admin123';

export default function Admin() {
    const [activeTab, setActiveTab] = useState<'books' | 'publications' | 'articles'>('books');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [books, setBooks] = useState<Book[]>([]);
    const [publications, setPublications] = useState<Publication[]>([]);
    const [articles, setArticles] = useState<Article[]>([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (isAuthenticated) {
            loadAllData();
        }
    }, [isAuthenticated]);

    const loadAllData = async () => {
        try {
            const [booksRes, pubsRes, artsRes] = await Promise.all([
                fetch(`${API_URL}/books`),
                fetch(`${API_URL}/publications`),
                fetch(`${API_URL}/articles`)
            ]);

            setBooks(await booksRes.json());
            setPublications(await pubsRes.json());
            setArticles(await artsRes.json());
        } catch (error) {
            showMessage('⚠️ שגיאה בטעינת הנתונים');
        }
    };

    const handleLogin = () => {
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            showMessage('✅ התחברת בהצלחה!');
        } else {
            showMessage('❌ סיסמה שגויה');
            setPassword('');
        }
    };

    const showMessage = (msg: string) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 5000);
    };

    const saveBooks = async () => {
        try {
            const response = await fetch(`${API_URL}/books`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Admin-Password': ADMIN_PASSWORD
                },
                body: JSON.stringify(books)
            });
            const data = await response.json();
            if (data.success) {
                showMessage('✅ הספרים נשמרו בהצלחה!');
            }
        } catch (error) {
            showMessage('⚠️ שגיאה בשמירה');
        }
    };

    const savePublications = async () => {
        try {
            const response = await fetch(`${API_URL}/publications`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Admin-Password': ADMIN_PASSWORD
                },
                body: JSON.stringify(publications)
            });
            const data = await response.json();
            if (data.success) {
                showMessage('✅ הפרסומים נשמרו בהצלחה!');
            }
        } catch (error) {
            showMessage('⚠️ שגיאה בשמירה');
        }
    };

    const saveArticles = async () => {
        try {
            const response = await fetch(`${API_URL}/articles`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Admin-Password': ADMIN_PASSWORD
                },
                body: JSON.stringify(articles)
            });
            const data = await response.json();
            if (data.success) {
                showMessage('✅ המאמרים נשמרו בהצלחה!');
            }
        } catch (error) {
            showMessage('⚠️ שגיאה בשמירה');
        }
    };

    const updateBook = (index: number, field: keyof Book, value: string) => {
        const updated = [...books];
        updated[index] = { ...updated[index], [field]: value };
        setBooks(updated);
    };

    const updatePublication = (index: number, field: keyof Publication, value: string) => {
        const updated = [...publications];
        updated[index] = { ...updated[index], [field]: value };
        setPublications(updated);
    };

    const updateArticle = (index: number, field: keyof Article, value: string) => {
        const updated = [...articles];
        updated[index] = { ...updated[index], [field]: value };
        setArticles(updated);
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-container">
                <div className="admin-card">
                    <h1>🔐 ניהול תוכן האתר</h1>
                    <div className="login-form">
                        <input
                            type="password"
                            placeholder="הזן סיסמה"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                        />
                        <button onClick={handleLogin}>התחבר</button>
                    </div>
                    {message && <div className="alert">{message}</div>}
                </div>
            </div>
        );
    }

    return (
        <div className="admin-container">
            <div className="admin-card">
                <h1>📝 ניהול תוכן האתר</h1>
                
                {message && <div className="alert show">{message}</div>}
                
                <div className="tabs">
                    <button 
                        className={`tab ${activeTab === 'books' ? 'active' : ''}`}
                        onClick={() => setActiveTab('books')}
                    >
                        📚 ספרים
                    </button>
                    <button 
                        className={`tab ${activeTab === 'publications' ? 'active' : ''}`}
                        onClick={() => setActiveTab('publications')}
                    >
                        📄 פרסומים
                    </button>
                    <button 
                        className={`tab ${activeTab === 'articles' ? 'active' : ''}`}
                        onClick={() => setActiveTab('articles')}
                    >
                        📰 מאמרים
                    </button>
                </div>

                {activeTab === 'books' && (
                    <div className="tab-content active">
                        <h2>ניהול ספרים</h2>
                        {books.map((book, index) => (
                            <div key={book.id} className="book-item">
                                <h3>ספר {index + 1}</h3>
                                <div className="form-group">
                                    <label>כותרת:</label>
                                    <input
                                        type="text"
                                        value={book.title}
                                        onChange={(e) => updateBook(index, 'title', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>שנת הוצאה:</label>
                                    <input
                                        type="text"
                                        value={book.year}
                                        onChange={(e) => updateBook(index, 'year', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>תיאור:</label>
                                    <textarea
                                        value={book.description}
                                        onChange={(e) => updateBook(index, 'description', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>נתיב תמונה:</label>
                                    <input
                                        type="text"
                                        value={book.image}
                                        onChange={(e) => updateBook(index, 'image', e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                        <button className="save-btn" onClick={saveBooks}>💾 שמור שינויים</button>
                    </div>
                )}

                {activeTab === 'publications' && (
                    <div className="tab-content active">
                        <h2>ניהול פרסומים</h2>
                        {publications.map((pub, index) => (
                            <div key={pub.id} className="book-item">
                                <h3>פרסום {index + 1}</h3>
                                <div className="form-group">
                                    <label>שנה:</label>
                                    <input
                                        type="text"
                                        value={pub.year}
                                        onChange={(e) => updatePublication(index, 'year', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>כותרת:</label>
                                    <input
                                        type="text"
                                        value={pub.title}
                                        onChange={(e) => updatePublication(index, 'title', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>כותרת משנה:</label>
                                    <input
                                        type="text"
                                        value={pub.subtitle}
                                        onChange={(e) => updatePublication(index, 'subtitle', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>קישור להורדה:</label>
                                    <input
                                        type="text"
                                        value={pub.downloadLink}
                                        onChange={(e) => updatePublication(index, 'downloadLink', e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                        <button className="save-btn" onClick={savePublications}>💾 שמור שינויים</button>
                    </div>
                )}

                {activeTab === 'articles' && (
                    <div className="tab-content active">
                        <h2>ניהול מאמרים</h2>
                        {articles.map((article, index) => (
                            <div key={article.id} className="book-item">
                                <h3>מאמר {index + 1}</h3>
                                <div className="form-group">
                                    <label>כותרת:</label>
                                    <input
                                        type="text"
                                        value={article.title}
                                        onChange={(e) => updateArticle(index, 'title', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>נתיב תמונה:</label>
                                    <input
                                        type="text"
                                        value={article.image}
                                        onChange={(e) => updateArticle(index, 'image', e.target.value)}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>תיאור:</label>
                                    <textarea
                                        value={article.description}
                                        onChange={(e) => updateArticle(index, 'description', e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                        <button className="save-btn" onClick={saveArticles}>💾 שמור שינויים</button>
                    </div>
                )}
            </div>
        </div>
    );
}
