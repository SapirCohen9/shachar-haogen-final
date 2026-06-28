# ERD – שחר העוגן

ה־ERD הרשמי להגשה צריך להיות מופק מתוך Supabase במסלול:

```text
Database → Schema Visualizer → schema public
```

הקובץ הזה מתאר את אותו מודל בפורמט Mermaid לצורך תיעוד ב־GitHub. הסכמה המעשית נמצאת בקובץ:

```text
supabase/schema.sql
```

## צילום ERD מתוך Supabase

לאחר הרצת `supabase/schema.sql` ב-Supabase יש לצלם מסך מתוך Schema Visualizer ולהוסיף אותו לתיקיית `docs` בשם לדוגמה:

```text
docs/supabase-erd.png
```

לאחר מכן אפשר להוסיף ל-README קישור/תמונה:

```md
![ERD מתוך Supabase](./docs/supabase-erd.png)
```

## Mermaid ERD

```mermaid
erDiagram
  products {
    uuid id PK
    text name
    text description
    numeric price
    text category
    text image
    text volume
    text color
    boolean recommended
    timestamptz created_at
  }

  customers {
    uuid id PK
    text full_name
    text email
    text phone
    timestamptz created_at
  }

  customer_addresses {
    uuid id PK
    uuid customer_id FK
    text address_line
    text city
    text postal_code
    text google_place_id
    timestamptz created_at
  }

  orders {
    uuid id PK
    text order_number UK
    uuid customer_id FK
    uuid address_id FK
    text delivery_type
    text status
    numeric total
    timestamptz created_at
  }

  order_items {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    integer quantity
    numeric unit_price
  }

  order_status_history {
    uuid id PK
    uuid order_id FK
    text status
    timestamptz changed_at
  }

  invoices {
    uuid id PK
    uuid order_id FK
    text invoice_number UK
    text pdf_url
    timestamptz issued_at
    numeric total
  }

  reviews {
    uuid id PK
    text customer_name
    integer rating
    text comment
    timestamptz created_at
  }

  site_settings {
    text key PK
    jsonb value
    timestamptz updated_at
  }

  activity_logs {
    uuid id PK
    text action_type
    text title
    text description
    text related_order_number
    timestamptz created_at
  }

  customers ||--o{ customer_addresses : has
  customers ||--o{ orders : places
  customer_addresses ||--o{ orders : used_for
  orders ||--o{ order_items : contains
  products ||--o{ order_items : included_in
  orders ||--o{ order_status_history : has
  orders ||--o| invoices : generates
```

## עדכון אחרון

בעדכון האחרון נוסף דשבורד מנהלים מקצועי, שליחת מייל בעת שינוי סטטוס הזמנה ולוג פעילות. לכן עודכן המודל עם `activity_logs`. יש להריץ מחדש את `supabase/schema.sql` ב-Supabase ואז לצלם מחדש את ה-ERD מתוך Schema Visualizer.

## הסבר קצר

- `products` — קטלוג המוצרים.
- `customers` — פרטי הלקוח.
- `customer_addresses` — כתובות משלוח, כולל מקום לחיבור Google Places.
- `orders` — הזמנה, סטטוס, סוג אספקה וסכום.
- `order_items` — פריטי ההזמנה וקישור למוצרים.
- `order_status_history` — היסטוריית שינויי סטטוס.
- `invoices` — חשבונית להזמנה שהושלמה.
- `reviews` — ביקורות לקוחות קיימות.
- `site_settings` — הגדרות אתר דינמיות, כולל ההודעות הרצות שניתנות לעריכה במסך המנהל.
- `activity_logs` — תיעוד פעולות מנהל כגון שינוי סטטוס, שליחת מייל ועדכון הודעות רצות.

## אבטחת גישה

בסכמה מופעל RLS לכל הטבלאות. בפרויקט הדמו קיימות Policies פתוחות יחסית כדי לאפשר בדיקה מלאה של הזרימה ללא מערכת משתמשים מורכבת. בגרסת Production יש להחליף אותן בהרשאות מבוססות Supabase Auth ותפקיד מנהל.
