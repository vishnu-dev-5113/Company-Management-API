# Company Management API

A scalable Node.js & Express REST API built to manage organizational data. The core philosophy of this project is **incremental evolution**—starting from a simple employee directory and systematically scaling up to a robust enterprise management system as the business "grows."

## 🚀 Project Vision & Evolution

Instead of building a massive, complex system all at once, this backend evolves step-by-step to mimic real-world business growth and architectural scaling challenges:

* **Phase 1: The Startup (Current)** – Focuses on core `Employee` management with full CRUD operations, database-level data integrity (UUIDs, strict age/gender check constraints), and fundamental Express routing.
* **Phase 2: The Expansion** – Introduction of structural hierarchies. Implementing a `Department` entity and establishing relational integrity via Foreign Keys (`1:N` relationships).

## 🛠️ Tech Stack

* **Runtime Environment:** Node.js
* **Framework:** Express.js
* **Database:** PostgreSQL
* **ORM/Query Builder:** Raw SQL / pg-pool

## 📖 Key Features Implemented So Far

* **Automated Data Integrity:** Leverages PostgreSQL native capabilities (`gen_random_uuid()`) to handle primary keys out-of-the-box, taking the burden off the application layer.
* **Strict Validation Rules:** Database-enforced constraints to maintain pristine data hygiene (e.g., age boundaries, specific gender enums, and name uniqueness).
* **Modular Architecture:** Structured Express routing built for maintainability as the project scope grows.

