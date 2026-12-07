# Elite Recruit

פלטפורמת תרגול והכנה למבחני הקבלה של שב״ס, המשטרה וגופי הביטחון — בעברית ובערבית.

- `public/` — האתר (HTML אחד + `firebase.js` להתחברות ושמירת התקדמות)
- `firestore.rules` — כל משתמש קורא וכותב רק את המסמך שלו (מודבק ידנית בקונסול: Firestore → Rules)
- כל push ל־`main` עולה לאתר הבדיקות. לאתר החי: Actions → Deploy → Run workflow → `live`.
