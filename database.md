                         ┌──────────────────┐
                         │      USERS       │
                         │   Collection     │
                         ├──────────────────┤
                         │ _id : ObjectId   │
                         │ name : String    │
                         │ email : String   │
                         │ password:String  │
                         │ phone : String   │
                         │ role : String    |
                         | status: string   │
                         │ createdAt : Date │
                         │ updatedAt : Date │
                         └────────┬─────────┘
                                  │
                    ┌─────────────┼────────────────┐
                    │             │                │
                    │ 1:N         │ 1:N            │ 1:N
                    ▼             ▼                ▼
          ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
          │     BOOKINGS     │ │     REVIEWS      │ │     Vehicle      │
          │   Collection     │ │   Collection     │ │   Collection     │
          ├──────────────────┤ ├──────────────────┤ ├──────────────────┤
          │ _id : ObjectId   │ │ _id : ObjectId   │ │ _id : ObjectId   │
          │ bookingNumber    │ │ user:ObjectId    │ │ name : String    │
          │ user:ObjectId    │ │ vehicle:ObjectId │ │ brand : String   │
          │ vehicle:ObjectId │ │ booking:ObjectId │ │ model : String   │
          │ pickupLocation   │ │ rating:Number    │ │ category:ObjectId│
          │ pickupDate: Date │ │ title:String     │ │ location:ObjectId│
          │ returnDate: Date │ │ comment:String   │ │ pricePerDay:Number│
          │ rentalDays:Number│ │ isApproved:Boolean││ engineCC:Number   │
          │ pricePerDay:Number││ createdAt: Date  │ │ fuelType:String  │
          │ totalAmount:Number││ updatedAt: Date  │ │ description:String│
          │ bookingStatus:str│ └──────────────────┘ │ images[]         │
          │ approvedAt: Date │             │        │ status:String    │
          │ createdAt : Date │             │        │ createdAt : Date │
          │ updatedAt : Date │             │        │ updatedAt : Date │
          └────────┬─────────┘             │        └────────┬─────────┘
                                           │                 │
                                           └─────────────────┘
                                                  N:1
                   
                  
         


          ┌──────────────────┐       ┌──────────────────┐
          │ VEHICLE CATEGORY │       │    LOCATIONS     │
          │   Collection     │       │   Collection     │
          ├──────────────────┤       ├──────────────────┤
          │ _id : ObjectId   │       │ _id : ObjectId   │
          │ name : String    │       │ name : String    │
          │ description:String│      │ city : String    │
          │ isActive:Boolean │       │ address : String │
          │ createdAt : Date │       │ latitude:Number  │
          │ updatedAt : Date │       │ longitude:Number │
          └────────┬─────────┘       │ isActive:Boolean │
                   │                 │ createdAt : Date │
                   │ 1:N             │ updatedAt : Date │
                   ▼                 └──────────────────┘
                VEHICLES



CATEGORIES :
Cruiser
Sports
Commuter
Adventure
Scooter
Electric
Premium
                  

Relationships:

USER
 ├── 1:N → BOOKINGS
 └── 1:N → vehicle      [as admin/owner if we later add ownership]

vehicle
 ├── N:1 → vehicle CATEGORY
 ├── N:1 → LOCATION
 ├── 1:N → BOOKINGS

BOOKING
 ├── N:1 → USER
 ├── N:1 → BIKE
 └── N:1 → LOCATION

vehicle CATEGORY
 └── 1:N → BIKES

LOCATION
 ├── 1:N → vehicles
 └── 1:N → BOOKINGS







 new db design


┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│       USERS          │   │      LOCATIONS       │   │       VEHICLES       │
│      Collection      │   │      Collection      │   │      Collection      │
├──────────────────────┤   ├──────────────────────┤   ├──────────────────────┤
│ _id : ObjectId       │   │ _id : ObjectId       │   │ _id : ObjectId       │
│ name : String        │   │ name : String        │   │ name : String        │
│ email : String       │   │ city : String        │   │ brand : String       │
│ phone : String       │   │ state : String       │   │ model : String       │
│ password : String    │   │ address : String     │   │ category:ObjectId    │
│ role : String        │   │ pincode : String     │   │ location:ObjectId    │
│ isActive : Boolean   │   │ latitude : Number    │   │ pricePerDay:Number   │
│ createdAt : Date     │   │ longitude : Number   │   │ dailyKmLimit:Number  │
│ updatedAt : Date     │   │ isActive : Boolean   │   │ extraKmCharge:Number │
└──────────┬───────────┘   │ createdAt : Date     │   │ lateChargePerHour:Num│
           │               │ updatedAt : Date     │   │ engineCC : Number    │
           │               └──────────┬───────────┘   │ fuelType : String     │
           │                          │               │ transmission:String  │
           │                          │               │ description : String │
           │                          │               │ images[]             │
           │                          │               │ status : String      │
           │                          │               │ createdAt : Date     │
           │                          │               │ updatedAt : Date     │
           │                          │               └──────────┬───────────┘
           │                          │                          │
           │                          │                          │
           │                          │                          │
           │                          │                          │
           │                          │                          │
           │                          │                          │
           ▼                          ▼                          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              BOOKINGS                                       │
│                              Collection                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│ _id : ObjectId                                                              │
│ bookingNumber : String                                                      │
│ user : ObjectId                                                             │
│ vehicle : ObjectId                                                          │
│ pickupLocation : ObjectId                                                   │
│ pickupDate : Date                                                           │
│ expectedReturnDate : Date                                                   │
│ actualReturnDate : Date                                                     │
│ rentalDays : Number                                                         │
│                                                                              │
│ pricingSnapshot                                                             │
│   ├── pricePerDay : Number                                                  │
│   ├── dailyKmLimit : Number                                                 │
│   ├── extraKmCharge : Number                                                │
│   └── lateChargePerHour : Number                                            │
│                                                                              │
│ pickup                                                                      │
│   ├── odometer : Number                                                     │
│   ├── images[]                                                              │
│   └── completedAt : Date                                                     │
│                                                                              │
│ return                                                                      │
│   ├── odometer : Number                                                     │
│   ├── images[]                                                              │
│   └── completedAt : Date                                                     │
│                                                                              │
│ usage                                                                       │
│   ├── totalKm : Number                                                      │
│   ├── allowedKm : Number                                                    │
│   └── extraKm : Number                                                      │
│                                                                              │
│ charges                                                                     │
│   ├── baseAmount : Number                                                   │
│   ├── extraKmCharge : Number                                                │
│   ├── lateReturnCharge : Number                                             │
│   ├── damageCharge : Number                                                 │
│   ├── discount : Number                                                     │
│   └── totalAmount : Number                                                  │
│                                                                              │
│ bookingStatus : String                                                      │
│ paymentStatus : String                                                       │
│ createdAt : Date                                                             │
│ updatedAt : Date                                                             │
└─────────────────────────────────────────────────────────────────────────────┘