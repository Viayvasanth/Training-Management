# Training Management System (React)

## Overview

The **Training Management System** is a simple web application built with **React** to manage training programs efficiently.
It helps organize and maintain relationships between **Subjects, Courses, Batches, and Students** in a structured way.

The system ensures that data is consistent and validated properly before performing any operations like adding or deleting records.

---

# What is a Training Management System?

A **Training Management System (TMS)** is a software application used to organize and manage training programs, courses, batches, and students.

It helps training institutes or organizations to:

* Manage subjects and courses
* Organize batches for different courses
* Enroll students into batches
* Track training structure efficiently

This project demonstrates how these entities are connected in a structured system.

---

# Project Structure

The application manages four main modules:

### 1. Subject Management

Manages the list of subjects available for courses.

Example:

* HTML
* CSS
* JavaScript
* React

Subjects act as the **foundation of the training structure**.

---

### 2. Course Management

Courses are created using multiple subjects.

Example:

* MERN Course

  * React
  * Node
  * Express
  * MongoDB

Each course references **subject IDs instead of subject names** to maintain relational integrity.

---

### 3. Batch Management

Batches are created under courses and include:

* Batch name
* Course reference
* Start date
* End date

Example:

* MERN Morning Batch
* Python Evening Batch

Each batch references a **course ID**.

---

### 4. Student Management

Students are enrolled into batches.

Each student stores:

* Student name
* Course ID
* Batch ID

Batch dropdown updates dynamically based on the selected course.

---

# Dashboard

The dashboard provides a quick overview of the system:

* Total Subjects
* Total Courses
* Total Batches
* Total Students

The dashboard updates automatically whenever data changes.

---

# Validations Implemented

The system includes several validation rules to maintain data consistency.

### Subject Validation

* A subject **cannot be deleted if it is associated with any course**.

---

### Course Validation

* A course **cannot be deleted if batches exist under that course**.

---

### Batch Validation

* Batch must reference a **valid course**.
* **Duplicate batch names under the same course are prevented**.
* A batch **cannot be deleted if students are assigned to it**.

---

### Student Validation

* Batch dropdown updates based on selected course.
* Batch selection is **validated during submission**.
* **Duplicate student entries in the same batch are prevented**.

---

# Key Concepts Used

This project demonstrates several important frontend concepts:

* React Functional Components
* React Context API for global state management
* LocalStorage for persistent data
* UUID generation for unique identifiers
* Relational data structure using IDs
* Validation logic to maintain data integrity

---

# Technologies Used

* React
* JavaScript (ES6)
* Context API
* LocalStorage
* UUID
* CSS

---

# Conclusion

This project demonstrates how a **training management system** can be implemented using React with proper validation and relational data handling.

It ensures:

* Clean data structure
* Consistent relationships between modules
* Reliable CRUD operations with validations
