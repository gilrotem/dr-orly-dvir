<!DOCTYPE html>
<html dir="rtl" lang="he">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ממשק ניהול - אתר ד"ר אורלי דביר</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        
        h1 {
            color: #667eea;
            margin-bottom: 30px;
            text-align: center;
            font-size: 2.5em;
        }
        
        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
            border-bottom: 2px solid #e0e0e0;
        }
        
        .tab {
            padding: 15px 30px;
            background: none;
            border: none;
            cursor: pointer;
            font-size: 16px;
            font-weight: 600;
            color: #666;
            transition: all 0.3s;
            border-bottom: 3px solid transparent;
        }
        
        .tab.active {
            color: #667eea;
            border-bottom-color: #667eea;
        }
        
        .tab:hover {
            color: #667eea;
        }
        
        .tab-content {
            display: none;
        }
        
        .tab-content.active {
            display: block;
        }
        
        .book-item {
            background: #f8f9fa;
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 10px;
            border-right: 4px solid #667eea;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 600;
            color: #333;
        }
        
        input, textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 14px;
            transition: border-color 0.3s;
        }
        
        input:focus, textarea:focus {
            outline: none;
            border-color: #667eea;
        }
        
        textarea {
            min-height: 100px;
            resize: vertical;
        }
        
        .btn {
            padding: 12px 30px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .btn-primary {
            background: #667eea;
            color: white;
        }
        
        .btn-primary:hover {
            background: #5568d3;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        
        .btn-success {
            background: #51cf66;
            color: white;
            margin-top: 20px;
        }
        
        .btn-success:hover {
            background: #40c057;
        }
        
        .alert {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            display: none;
        }
        
        .alert.success {
            background: #d3f9d8;
            color: #2b8a3e;
            border: 1px solid #51cf66;
        }
        
        .alert.show {
            display: block;
        }
        
        .instructions {
            background: #fff3bf;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
            border-right: 4px solid #ffd43b;
        }
        
        .instructions h3 {
            color: #e67700;
            margin-bottom: 10px;
        }
        
        .instructions ol {
            margin-right: 20px;
        }
        
        .instructions li {
            margin-bottom: 8px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎯 ממשק ניהול תוכן</h1>
        
        <div class="instructions">
            <h3>📋 הוראות שימוש:</h3>
            <ol>
                <li>ערוך את הפרטים בכל טאב</li>
                <li>לחץ "שמור שינויים"</li>
                <li>העתק את ה-JSON שמופיע מתחת</li>
                <li>הדבק אותו בקובץ המתאים ב-<code>public/data/</code></li>
                <li>בצע Commit + Push ל-GitHub</li>
            </ol>
        </div>
        
        <div class="alert success" id="alert">
            ✅ השינויים נשמרו בהצלחה!
        </div>
        
        <div class="tabs">
            <button class="tab active" onclick="switchTab('books')">📚 ספרים</button>
            <button class="tab" onclick="switchTab('publications')">📄 פרסומים</button>
            <button class="tab" onclick="switchTab('articles')">📰 מאמרים</button>
            <button class="tab" onclick="switchTab('timeline')">⏳ ציר זמן</button>
        </div>
        
        <div id="books-tab" class="tab-content active">
            <h2 style="margin-bottom: 20px;">ניהול ספרים</h2>
            <div id="books-container"></div>
            <button class="btn btn-success" onclick="saveBooks()">💾 שמור שינויים</button>
            
            <div style="margin-top: 30px; background: #f1f3f5; padding: 20px; border-radius: 10px;">
                <h3>📦 קובץ books.json:</h3>
                <textarea id="books-json" readonly style="font-family: monospace; min-height: 200px;"></textarea>
                <button class="btn btn-primary" style="margin-top: 10px;" onclick="copyToClipboard('books-json')">📋 העתק</button>
            </div>
        </div>
        
        <div id="publications-tab" class="tab-content">
            <h2 style="margin-bottom: 20px;">ניהול פרסומים</h2>
            <div id="publications-container"></div>
            <button class="btn btn-success" onclick="savePublications()">💾 שמור שינויים</button>
            
            <div style="margin-top: 30px; background: #f1f3f5; padding: 20px; border-radius: 10px;">
                <h3>📦 קובץ publications.json:</h3>
                <textarea id="publications-json" readonly style="font-family: monospace; min-height: 200px;"></textarea>
                <button class="btn btn-primary" style="margin-top: 10px;" onclick="copyToClipboard('publications-json')">📋 העתק</button>
            </div>
        </div>
        
        <div id="articles-tab" class="tab-content">
            <h2 style="margin-bottom: 20px;">ניהול מאמרים</h2>
            <div id="articles-container"></div>
            <button class="btn btn-success" onclick="saveArticles()">💾 שמור שינויים</button>
            
            <div style="margin-top: 30px; background: #f1f3f5; padding: 20px; border-radius: 10px;">
                <h3>📦 קובץ articles.json:</h3>
                <textarea id="articles-json" readonly style="font-family: monospace; min-height: 200px;"></textarea>
                <button class="btn btn-primary" style="margin-top: 10px;" onclick="copyToClipboard('articles-json')">📋 העתק</button>
            </div>
        </div>
        
        <div id="timeline-tab" class="tab-content">
            <h2 style="margin-bottom: 20px;">ניהול ציר זמן</h2>
            <p style="background: #e7f5ff; padding: 15px; border-radius: 8px; color: #1971c2; margin-bottom: 20px;">
                💡 ציר הזמן ניתן לעריכה ישירות בקוד - קובץ Home.tsx
            </p>
        </div>
    </div>
    
    <script>
        let booksData = [
            {
                "id": 1,
                "title": "רק לי זה קורה?",
                "year": "הוצאה עצמית, 2019.",
                "description": "שלמה הסכימה והחש הידיד של הרגע בתוכה, נפשה קונות שם האהוב הניבו. שהייתה להיכנס לתפקידה איתה; בעוברה עליי תבת כמה משתים שרת הזה משלהם בעצי פני ירקרק. לעצמי הסנסורה לפילוסו, אנא הושיב בונות.",
                "image": "/home/card_img_1.png"
            },
            {
                "id": 2,
                "title": "שלוש הנסיכות והאיש הנדיר",
                "year": "אמציה הוצאת ספרים, 2017.",
                "description": "ספר זה בוא ברוח כדי לחקסופונות הרגישת באד כהם משתופפות להתקות בין עדר בני הבית. שהקשקושי ברות עד כתו וזוחקות",
                "image": "/home/card_img_2.png"
            },
            {
                "id": 3,
                "title": "ניהול שירותי רווחה בישראל",
                "year": "הוצאת כרמל, ידיעות ספרים, 2023.",
                "description": "ניכר סיגרושה בשל משצותיית כדי הכללו שותדת נכו הכינע לעביט מקבות בכינית. וכמשיוזת הלארוצת ואובכות להקות מתשפת.",
                "image": "/home/card_img_3.png"
            }
        ];
        
        let publicationsData = [
            {
                "id": 1,
                "year": "2020",
                "title": "תכנית מבוקרת נגדית, חזרה על המסר - תגובת הציבור להודעות אזהרה במשך הגבורה",
                "subtitle": "דביר, א. | מהדורת כתב עת, 2-3 (229-232)",
                "downloadLink": "#"
            },
            {
                "id": 2,
                "year": "2013",
                "title": "תכנית מבוקרת נגדית, חזרה למסר - תגובת הציבור להודעות אזהרה במשך",
                "subtitle": "דביר, א. (עורכת) | האתגרים בתיכון הפנימייתי להכשרה שיטתית להודעה מסר אזהרה והתכוננות למסר",
                "downloadLink": "#"
            },
            {
                "id": 3,
                "year": "2012",
                "title": "מהנדסת שינוי, תפיסות עובדים סוציאליים בעבודתם במעונות לילדים ובנוער בסיכון",
                "subtitle": "דביר, א. ורייך, ח. | חברה ורווחה (38) 136, (111-132)",
                "downloadLink": "#"
            },
            {
                "id": 4,
                "year": "2010",
                "title": "האתגרים של תכנון העבודה ומבקרת הצעדים עם ילדים שיב לפנייתה שפספיטת והממצאים במעונות",
                "subtitle": "דביר, א. ורייך, ח. | הפסיכולוג, ח. | חברה ורווחה (32) 110, (87-110)",
                "downloadLink": "#"
            },
            {
                "id": 5,
                "year": "2010",
                "title": "משכל נשים במבט ד. ק. ר - שיעור מעגלים בקבץ",
                "subtitle": "דביר, א. | קובסון לשם היום-מוחיוביקרי- (20-21)",
                "downloadLink": "#"
            },
            {
                "id": 6,
                "year": "2007",
                "title": "תילדות עבבסט והתעתת עובדאות, שקורוא, חוא אספד",
                "subtitle": "דביר, א. | עבודת דוקטורט - אוניברסיטת בר-אילן",
                "downloadLink": "#"
            }
        ];
        
        let articlesData = [
            {
                "id": 1,
                "title": "מאמר 1",
                "image": "/images/Articles-1.png",
                "description": "תיאור המאמר"
            },
            {
                "id": 2,
                "title": "מאמר 2",
                "image": "/images/Articles-2.png",
                "description": "תיאור המאמר"
            },
            {
                "id": 3,
                "title": "מאמר 3",
                "image": "/images/Articles-3.png",
                "description": "תיאור המאמר"
            }
        ];
        
        // Initialize on page load
        window.addEventListener('DOMContentLoaded', () => {
            renderBooks();
            renderPublications();
            renderArticles();
        });
        
        function switchTab(tabName) {
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(tabName + '-tab').classList.add('active');
        }
        
        function renderBooks() {
            const container = document.getElementById('books-container');
            container.innerHTML = booksData.map((book, index) => `
                <div class="book-item">
                    <h3>ספר ${index + 1}</h3>
                    <div class="form-group">
                        <label>כותרת:</label>
                        <input type="text" value="${book.title}" onchange="updateBook(${index}, 'title', this.value)">
                    </div>
                    <div class="form-group">
                        <label>שנת הוצאה:</label>
                        <input type="text" value="${book.year}" onchange="updateBook(${index}, 'year', this.value)">
                    </div>
                    <div class="form-group">
                        <label>תיאור:</label>
                        <textarea onchange="updateBook(${index}, 'description', this.value)">${book.description}</textarea>
                    </div>
                    <div class="form-group">
                        <label>נתיב תמונה:</label>
                        <input type="text" value="${book.image}" onchange="updateBook(${index}, 'image', this.value)">
                    </div>
                </div>
            `).join('');
        }
        
        function updateBook(index, field, value) {
            booksData[index][field] = value;
        }
        
        function saveBooks() {
            const json = JSON.stringify(booksData, null, 2);
            document.getElementById('books-json').value = json;
            document.getElementById('alert').textContent = '✅ ה-JSON מוכן! העתק והדבק ב-public/data/books.json';
            document.getElementById('alert').classList.add('show');
            setTimeout(() => document.getElementById('alert').classList.remove('show'), 5000);
        }
        
        function copyToClipboard(elementId) {
            const textarea = document.getElementById(elementId);
            textarea.select();
            document.execCommand('copy');
            alert('הועתק ל-Clipboard!');
        }
        
        function renderPublications() {
            const container = document.getElementById('publications-container');
            container.innerHTML = publicationsData.map((pub, index) => `
                <div class="book-item">
                    <h3>פרסום ${index + 1}</h3>
                    <div class="form-group">
                        <label>שנה:</label>
                        <input type="text" value="${pub.year}" onchange="updatePublication(${index}, 'year', this.value)">
                    </div>
                    <div class="form-group">
                        <label>כותרת:</label>
                        <input type="text" value="${pub.title}" onchange="updatePublication(${index}, 'title', this.value)">
                    </div>
                    <div class="form-group">
                        <label>כותרת משנה:</label>
                        <textarea onchange="updatePublication(${index}, 'subtitle', this.value)">${pub.subtitle}</textarea>
                    </div>
                    <div class="form-group">
                        <label>קישור להורדה:</label>
                        <input type="text" value="${pub.downloadLink}" onchange="updatePublication(${index}, 'downloadLink', this.value)">
                    </div>
                </div>
            `).join('');
        }
        
        function updatePublication(index, field, value) {
            publicationsData[index][field] = value;
        }
        
        function savePublications() {
            const json = JSON.stringify(publicationsData, null, 2);
            document.getElementById('publications-json').value = json;
            document.getElementById('alert').textContent = '✅ ה-JSON מוכן! העתק והדבק ב-public/data/publications.json';
            document.getElementById('alert').classList.add('show');
            setTimeout(() => document.getElementById('alert').classList.remove('show'), 5000);
        }
        
        function renderArticles() {
            const container = document.getElementById('articles-container');
            container.innerHTML = articlesData.map((article, index) => `
                <div class="book-item">
                    <h3>מאמר ${index + 1}</h3>
                    <div class="form-group">
                        <label>כותרת:</label>
                        <input type="text" value="${article.title}" onchange="updateArticle(${index}, 'title', this.value)">
                    </div>
                    <div class="form-group">
                        <label>נתיב תמונה:</label>
                        <input type="text" value="${article.image}" onchange="updateArticle(${index}, 'image', this.value)">
                    </div>
                    <div class="form-group">
                        <label>תיאור:</label>
                        <textarea onchange="updateArticle(${index}, 'description', this.value)">${article.description}</textarea>
                    </div>
                </div>
            `).join('');
        }
        
        function updateArticle(index, field, value) {
            articlesData[index][field] = value;
        }
        
        function saveArticles() {
            const json = JSON.stringify(articlesData, null, 2);
            document.getElementById('articles-json').value = json;
            document.getElementById('alert').textContent = '✅ ה-JSON מוכן! העתק והדבק ב-public/data/articles.json';
            document.getElementById('alert').classList.add('show');
            setTimeout(() => document.getElementById('alert').classList.remove('show'), 5000);
        }
        
        // Press Enter to login
        document.getElementById('password-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') login();
        });
    </script>
</body>
</html>
