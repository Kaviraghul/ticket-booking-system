# BookMyShow - Low Level Design (LLD)

## Functional Requirements

1. BookMyShow operates across multiple **Cities**, each having its own theaters, events, and schedules.
2. Each **City** can contain multiple **Theaters/Cinemas**.
3. Every **Theater** can have one or more **Auditoriums**.
4. Different or the same **Movies** can be played across multiple auditoriums.
5. Each **Auditorium** contains multiple **Seats**.
6. Seats are categorized into:

   * Gold
   * Platinum
   * Silver
7. Some auditoriums support **3D screenings**.
8. Movie metadata includes:

   * Type
   * Cast
   * Language(s)
9. An authenticated **User** can make a **Booking** for a specific **Show**.
10. Multiple seats can be booked within a single booking.
11. Tickets can be booked up to **1 hour before the show starts**.
12. The system maintains the **status of every seat** for each show.
13. Seats are temporarily locked during the booking process.
14. If payment succeeds, seats are booked; otherwise, they are released automatically.
15. Users can pay using:

    * Credit Card
    * Debit Card
    * UPI
    * Net Banking
16. Actual ticket inventory is maintained by third-party providers such as PVR and INOX.
17. BookMyShow integrates with provider APIs using the **Adapter Design Pattern**.
18. Seat pricing is determined by the combination of **Show** and **Seat Type**, not by the seat itself.

---

## Design Decisions

### ShowSeat

A seat can have different states for different shows.

```text
Seat A1
├── Show 1 → Available
├── Show 2 → Booked
└── Show 3 → Locked
```

Therefore, seat status is maintained in a separate mapping entity:

```text
ShowSeat = Show + Seat + Status
```

### ShowSeatType

Seat prices vary based on the show.

Instead of storing price on every `ShowSeat`, we store pricing at the seat-type level.

```text
ShowSeatType = Show + SeatType + Price
```

Example:

```text
Show XYZ

Gold      → ₹250
Platinum  → ₹400
Silver    → ₹150
```

This reduces storage requirements and avoids redundant data.

### Booking

`showId` is stored directly inside `Booking`.

```sql
SELECT * FROM bookings WHERE show_id = ?
```

This avoids expensive joins through `ShowSeat` and improves query performance.

### Payments

A booking can contain multiple payment attempts.

Examples:

* First payment failed, second payment succeeded.
* Partial payment via reward points and remaining amount via UPI.
* EMI or installment-based payments.

Therefore:

```text
Booking
└── payments : List<Payment>
```

---

# Class Design

## City

```text
City
- name : String
- pincode : Integer
- theaters : List<Theater>
```

## Address

```text
Address
- street : String
- city : String
- state : String
- country : String
- pincode : Integer
```

## Theater

```text
Theater
- name : String
- city : City
- address : Address
- auditoriums : List<Auditorium>
```

## Auditorium

```text
Auditorium
- name : String
- seats : List<Seat>
- screenType : [2D | 3D]
- theater : Theater
```

## Seat

```text
Seat
- seatNumber : String
- seatType : SeatType
- location : String
```

## SeatType

```text
SeatType
- type : [Gold | Platinum | Silver]
```

## Artist

```text
Artist
- id : String
- name : String
```

## Movie

```text
Movie
- title : String
- cast : List<Artist>
- languages : List<String>
- genre : String
```

## Show

```text
Show
- movie : Movie
- startTime : DateTime
- auditorium : Auditorium
- status : [Scheduled | Cancelled | Completed]
- showSeats : List<ShowSeat>
- showSeatTypes : List<ShowSeatType>
```

## ShowSeat

```text
ShowSeat
- show : Show
- seat : Seat
- status : [Available | Locked | Booked]
- lockedUntil : DateTime
```

## ShowSeatType

```text
ShowSeatType
- show : Show
- seatType : SeatType
- price : Decimal
```

## User

```text
User
- id : String
- name : String
- email : String
- phoneNumber : String
```

## Booking

```text
Booking
- user : User
- show : Show
- showSeats : List<ShowSeat>
- amount : Decimal
- status : [Pending | Success | Cancelled]
- payments : List<Payment>
```

## Payment

```text
Payment
- id : String
- amount : Decimal
- type : [CreditCard | DebitCard | UPI | NetBanking]
- status : [Pending | Success | Failure]
- transactionTime : DateTime
```

### Payment Implementations

```text
CreditCardPayment
- cardNumber
- transactionDate

DebitCardPayment
- cardNumber

UPIPayment
- upiId
- payerDetails
- payeeDetails

NetBankingPayment
- bankName
- accountReference
```

---

# Third-Party Integration

BookMyShow does not own the source of truth for ticket inventory.

Ticket availability is maintained by cinema providers.

```text
CinemaProviderAdapter
        ▲
        │
 ┌──────┴──────┐
 │             │
PVRAdapter  INOXAdapter
```

Responsibilities:

* Fetch show details
* Fetch seat availability
* Lock seats
* Confirm bookings
* Cancel bookings

---

# Key Relationships

```text
City
 └── Theater
      └── Auditorium
           ├── Seat
           └── Show
                ├── Movie
                ├── ShowSeat
                └── ShowSeatType

User
 └── Booking
      ├── Show
      ├── ShowSeat
      └── Payment(s)
```


---------------------------------------------------
Event Service owns
1. Movie
2. Artist
3. Genre
4. Language
5. City
6. Theater
7. Auditorium
8. Seat
9. Show
10. ShowSeatType
# I would NOT keep it here. Why? Because ShowSeat is inventory. Inventory changes constantly. That is Booking Service's responsibility.

City
│
├── Theater
│      │
│      ├── Auditorium
│      │       │
│      │       ├── Seat
│      │       └── Show
│      │               │
│      │               ├── Movie
│      │               ├── ShowSeat
│      │               └── ShowSeatType
│
└── Artist