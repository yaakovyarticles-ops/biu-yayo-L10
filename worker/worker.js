// הנתונים להדגמה בלבד. בדיקת הרכיבים מתבצעת בשרת.
const dishes = new Map([
  ['1', { dish: 'פסטה פסטו', nuts: true, answer: 'כן, ברוטב הפסטו יש אגוזי מלך.' }],
  ['2', { dish: 'מרק עגבניות', nuts: false, answer: 'לא, במתכון של מרק העגבניות אין אגוזים.' }],
  ['3', { dish: 'טארט שוקולד', nuts: true, answer: 'כן, בבצק של הטארט יש אגוזי לוז.' }]
]);

export default {
  fetch(request) {
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8'
    };
    const json = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers, 'Access-Control-Allow-Methods': 'GET, OPTIONS'
      } });
    }
    if (request.method !== 'GET') {
      headers.Allow = 'GET, OPTIONS';
      return json({ error: 'יש לשלוח בקשת קריאה בלבד.' }, 405);
    }
    const url = new URL(request.url);
    if (url.pathname !== '/') return json({ error: 'הכתובת לא נמצאה.' }, 404);
    const ids = url.searchParams.getAll('dish');
    if (!ids.length) {
      return json({ menu: Array.from(dishes, ([id, item]) => ({ id, dish: item.dish })),
        example: '/?dish=1' });
    }
    if (ids.length !== 1 || !dishes.has(ids[0])) {
      return json({ error: 'מנה לא מוכרת. יש לבחור מספר אחד מ-1 עד 3.' }, 400);
    }
    return json(dishes.get(ids[0]));
  }
};
