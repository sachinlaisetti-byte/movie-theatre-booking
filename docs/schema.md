# Database Schema (ER Diagram)

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : places
    MOVIES ||--o{ SHOWS : has
    SCREENS ||--o{ SEATS : contains
    SCREENS ||--o{ SHOWS : hosts
    SHOWS ||--o{ BOOKINGS : receives
    BOOKINGS ||--o{ BOOKED_SEATS : includes
    SHOWS ||--o{ BOOKED_SEATS : locks
    SEATS ||--o{ BOOKED_SEATS : reserved_in

    USERS {
        int id PK
        string name
        string email UK
        string password_hash
        string role
    }
    MOVIES {
        int id PK
        string title
        int duration_min
        string genre
    }
    SCREENS {
        int id PK
        string name UK
        string format
    }
    SEATS {
        int id PK
        int screen_id FK
        string row_label
        int seat_number
        string seat_type
    }
    SHOWS {
        int id PK
        int movie_id FK
        int screen_id FK
        string start_time
        string language
        real price
    }
    BOOKINGS {
        int id PK
        int user_id FK
        int show_id FK
        string status
        real total_amount
        string created_at
    }
    BOOKED_SEATS {
        int id PK
        int booking_id FK
        int show_id FK
        int seat_id FK
    }
```
