# איך מגיעה תשובה לטלפון?

```mermaid
sequenceDiagram
    participant B as דפדפן בטלפון
    participant P as Cloudflare Pages
    participant W as Cloudflare Worker
    B->>P: GET /
    P-->>B: HTML + CSS + JavaScript
    B->>W: GET /?dish=1
    W-->>B: 200 JSON + CORS
    B->>B: הצגת התשובה ליד הפסטה
```

הדפדפן מקבל את הקוד מ-Pages. רק בלחיצה הוא פונה ישירות ל-Worker, ולכן כותרת CORS נדרשת בתשובת השרת.

```mermaid
flowchart LR
    A[Browser] -->|HTTPS| B[Cloudflare Tunnel]
    B <-->|cloudflared| C[127.0.0.1:8080]
    C --> D[local/hello.html]
```

הדף המקומי נמצא במסלול נפרד. סגירת המנהרה מנתקת את כתובת הגישה החיצונית שלו. האתר והשרת פועלים בענן גם כשהמחשב המקומי כבוי.
