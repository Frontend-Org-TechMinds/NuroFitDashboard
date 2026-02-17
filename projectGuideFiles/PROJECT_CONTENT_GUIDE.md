# NF (NeuroFit) Management System – Project Content Guide

## Purpose of This Document

This guide defines **what will be built** in the NF **dashboard only**. It is extracted from the NF Final Requirements and the NeuroFit price proposal. Use it for:

- **Single dashboard** with **roles and permissions**
- **Future multi-branch** support (data and structure prepared for branches)
- **Scope** for development, UI, and testing

---

## Implementation Priority

**The first phase is the Admin dashboard.**

- **Admin** adds **users** and **roles**.
- **Admin** assigns **permissions** and **roles** to each user.
- **Admin** has access to **all tabs/modules** in the system—he can see and use everything.
- Other roles (Reception, Specialist Doctor, Schedule Coordinator, HR & Accounts, Restaurant) are implemented later; their visibility and actions are controlled by the permissions the Admin grants.

---

## 1. System Overview

| Item | Description |
|------|-------------|
| **Project name** | NF (NeuroFit) Management System |
| **Type** | One dashboard (web only) |
| **Auth** | Email/phone + password (created by Admin or HR) |
| **Future** | Multi-branch; design data and permissions with branches in mind |
| **Chat** | In-app chat between roles (mentioned across requirements) |

---

## 2. Roles & Access (Dashboard Only)

| # | Role (EN) | Role (AR) | Login |
|---|-----------|-----------|--------|
| 1 | **Admin** | الأدمن | Founder/owner account |
| 2 | **Reception Staff** | موظف الاستقبال | Email + Password |
| 3 | **Specialist Doctor** | الطبيب المختص | Email/Phone + Password |
| 4 | **Schedule Coordinator** | منسق الجدول | Email/Phone + Password |
| 5 | **HR & Accounts** | الموارد البشرية والحسابات | Email/Phone + Password |
| 6 | **Restaurant** | المطعم | Email/Phone + Password |

**Note:** Admin sees and can use **all** modules; other roles see only what their assigned permissions allow.

---

## 3. Data Entities (for Dashboard & Future Multi-Branch)

Use these as the main “content” of the project when building modules and permissions.

| Entity | Description | Used By (main) |
|--------|-------------|----------------|
| **Patients (External)** | Outpatients; name, age, phone (WhatsApp), referral source, first assessment date/time, companion phone, balance (can be negative), status (in treatment / completed) | Reception, Doctor, Schedule, HR, Admin |
| **Patients (Internal)** | Inpatients; same as above + nationality, room number, passport image, accommodation fees, duration, meal plan (with restaurant), companion phone | HR, Reception, Admin |
| **Sessions** | Type (Gym, Hydrotherapy, Functional, Physical, Speech, Bladder rehab, Swallowing, etc.), count, duration; defined by specialist doctor | Doctor, Schedule, Admin |
| **Sessions Schedule** | Patient, treating doctor, partition (room/slot), time; cancellations (e.g. red), reschedule/change doctor with notifications | Schedule, Reception, Admin |
| **Daily Revenues** | Patient, amount, payment method, patient balance after payment | Reception, HR/Accounts, Admin |
| **Custody / Cash (جدول العهدة)** | Deposits & withdrawals; amount, purpose, date/time, recipient (for withdrawals); link to daily totals | Reception, HR/Accounts, Admin |
| **Treasury Sheet (شيت الخزنة)** | Daily treasury; handover from reception; deposits/withdrawals | HR/Accounts, Admin |
| **Invoices / Receipts** | Amount in numbers and letters, number of sessions | Reception, Admin |
| **Salaries / Payroll** | Fixed salary vs shifts; advances, bonuses, deductions; monthly | HR/Accounts, Admin |
| **Shifts (شيفتات)** | For doctors not on staff (e.g. emergency); count and value per shift; daily accounting | Reception, HR, Admin |
| **Rooms & Suites** | For patient accommodation; occupancy (occupied/vacant); added by Admin | Admin, HR |
| **Drug / Vital Sheet** | Per patient; drugs and vitals | Admin (and other roles as per permissions) |
| **Nutrition Table** | Meals (breakfast, lunch, dinner); items from restaurant; quantities | Restaurant, Admin |
| **Complaints** | From patients, staff, doctors; managed per role | All dashboard roles, Admin |
| **Absences / Apologies** | Staff and patient apologies (e.g. for sessions); monthly limits (e.g. 2 apologies per patient per month) | HR, Schedule, Admin |
| **Attendance / Check-in-out** | Via dashboard; location-based; HR can record on behalf of staff | HR, Admin |
| **Documents** | Application forms, work contracts, surveys, QR forms, declarations, official docs | HR, Admin |
| **Maintenance Requests** | Sent to management | HR, Admin |
| **Job Applications / Interviews** | Application for new hires; 3 interview stages; scheduling; reject with reason | HR, Admin |
| **Emergency Doctors (non-staff)** | Name, phone, address, ID, graduation year | HR, Admin |
| **Warehouse / Inventory** | Per center (patient center warehouse); restaurant inventory | Reception, Restaurant, Admin |
| **QR Code** | For patient file / application requests | Reception |

---

## 4. Role-Based Content & Permissions (What to Build)

### 4.1 Admin (Dashboard) — Implement First

- Login: **founder/owner** account.
- **Users & roles:** add users and create/assign **roles**.
- **Permissions:** define and assign **permissions** per role (and optionally per user); control who can see and do what.
- **All tabs:** Admin has access to **every module/tab** in the system—he can see and use Reception, Doctor, Schedule, HR, Restaurant, and any other area.
- **Rooms & suites:** add rooms/suites for patient accommodation.
- **Block user:** block any user from logging in.
- **Complaints:** view and manage complaints from all roles.
- **Restaurant:** monitor restaurant and workflow with center.
- Everything else in the dashboard is available to Admin by default.

### 4.2 Reception Staff (Dashboard)

- Login: email + password.
- **Patients (external) note the internal and external is the same but just type and some other filds :**
  - Add new external patients (name, age, phone with WhatsApp, referral source, first assessment date/time, companion phone).
  - Patient must have a **balance** (can be negative).
  - Differentiate **in treatment** vs **treatment completed**.
- View/edit full list of external patients and their data.
- View doctors’ and patients’ **sessions table**.
- **Re-evaluation appointments:** manage (patient data, re-evaluation date/time); internal & external.
- **Session fees:** collect fees set by management; update patient balance; record in **daily revenues** (patient, amount, payment method, balance after payment).
- **Receipts:** issue receipt (name, amount in numbers and letters, number of sessions).
- **Daily revenues:** allow **withdrawals** (amount, reason, patient, balance after withdrawal, payment method).
- **Custody table:** deposits (amount, purpose, date/time) and withdrawals (amount, purpose, recipient, date/time); daily totals.
- View patient **balance** and all deposit/withdrawal history.
- Manage **inverntory of the center**.
- View **doctors’ shifts** (non-staff) for accounting.


### 4.3 Specialist Doctor (Dashboard)

- Login: email/phone + password.
- View **daily cases** (external from reception; internal from HR).
- View **full patient data**.
- **Diagnosis & report:** write diagnosis and treatment report; define **sessions** (type, number, duration). Session types: Gym, Hydrotherapy, Functional, Physical, Speech, Bladder rehab, Swallowing, etc.
- View **re-evaluation** cases and write re-examination report (same flow as initial).
- If sessions are defined, **notify** schedule coordinator for the same day.
- View **treating doctors’ reports** (if any).
- **Chat** with other roles.

### 4.4 Schedule Coordinator (Dashboard)

- Login: email/phone + password.
- Receive cases that **need sessions** (after specialist or re-evaluation).
- Manage **sessions table:** patient, treating doctor, **partition** (treatment place), session time.
- **Cancellations:** when patient or doctor cancels, show in red and notify; coordinator can add another session in the slot.
- **Reschedule** sessions and change doctor; **notify** patient and doctor.
- Mark session **ended** (if not done by treating doctor).
- **Chat** with other roles.
- **Rules:** 1 hour per session; partitions receive one session (any patient type); doctor can work in 1.5–2 and 5.5–6 slots; **grouping by specialty** when showing doctors; patient can apologize up to 2 times per month (then session fee is deducted).

### 4.5 HR & Accounts (Dashboard)

- Login: email/phone + password.
- **Internal patients:** add (name, age, nationality, phone with WhatsApp, room number, first assessment date/time, companion phone, passport image, accommodation fees, duration, meal plan with restaurant).
- **Daily treasury:** daily account from reception custody; handover and record in **treasury sheet**.
- View external patients and their data.
- **Treasury sheet:** deposits and withdrawals (same structure as custody); daily totals.
- **Payroll:** if withdrawal is advance/bonus/penalty for an employee, add to **salary sheet** (amount, month, date/time) to deduct from salary.
- **Employees:** full CRUD.
- **Job applications:** manage applications; 3 interview stages; schedule; update/approve/reject (with reason).
- **Post-approval documents:** ID, birth certificate, qualification, employment form, print, proof of enrollment, criminal status, military, practice certificate (for doctors/nurses), government employment statement.
- **Salary types:** fixed salary vs shifts; set when adding employee.
- **Emergency (non-staff) doctors:** name, phone, address, ID, graduation year.
- **Shifts table:** shifts and value per shift for non-staff doctors; daily accounting.
- **Attendance:** staff check-in/out via dashboard; HR can record on behalf; by location.
- View **rooms/suites** (occupied/vacant); assign room to patient.
- View **apologies** (staff & patient) and **session absences**.
- **Complaints** management.
- **Maintenance requests** to management.
- **Documents:** manage official documents (contracts, forms, surveys, QR forms, declarations).
- **Chat** with other roles.

### 4.6 Restaurant (Dashboard)

- Login: email/phone + password.
- **Inventory:** manage items (for meal orders and nutrition planning).
- View **daily table** of required meals (breakfast, lunch, dinner).
- View **balance and financial transactions** with center.
- **Daily invoices** for total meal value.
- **Chat** with other roles.

---

## 5. Technical Notes for “One Dashboard + Roles + Future Multi-Branch”

- **Single codebase:** one dashboard; visibility and actions depend on **role** and **permissions**.
- **Permissions:** every screen and action (add, edit, delete, view) should be gated by role/permission (e.g. CASL or similar).
- **Multi-branch later:** 
  - Add **branch/center ID** to: patients, sessions, rooms, revenues, custody, treasury, employees, shifts, inventory.
  - All list views and reports filter by **current user’s branch** (and optionally “all branches” for admin).
  - Login can be per branch or branch selected after login.
- **Chat:** same system across roles; optionally scope by branch in future.
- **Notifications:** real-time where specified (e.g. schedule changes, emergencies, new patient, apologies); use your existing real-time approach (e.g. WebSocket + SWR).

---

## 6. Implementation Checklist (Content Scope)

Use this to track what “content” (modules/entities/screens) exists in the project.

- [ ] **Auth:** Login (email/phone + password), role-based redirect.
- [ ] **Patients:** External & internal CRUD; balance; status (in treatment / completed).
- [ ] **Sessions:** Types, counts, duration; defined by specialist.
- [ ] **Schedule:** Sessions table; partitions; doctors; cancellations; reschedule; notifications.
- [ ] **Revenues & custody:** Daily revenues, custody table, receipts, withdrawals.
- [ ] **Treasury:** Treasury sheet; handover from reception.
- [ ] **HR:** Employees, payroll (fixed + shifts), advances/bonuses/deductions, salary sheet.
- [ ] **Recruitment:** Applications, 3 interviews, documents, reject with reason.
- [ ] **Shifts:** Non-staff doctors; shifts table; daily accounting.
- [ ] **Rooms & suites:** Add (Admin); occupancy; assign to patient.
- [ ] **Attendance:** Check-in/out (app + dashboard); by location; HR override.
- [ ] **Complaints:** Create and manage per role.
- [ ] **Apologies / absences:** Staff and patient; link to sessions and payroll.
- [ ] **Nursing schedule:** Shifts; head/assistant per room; editable.
- [ ] **Drug sheet & vitals:** Per patient; relevant dashboard roles.
- [ ] **Consultant reports:** Add after session; view by relevant dashboard roles.
- [ ] **Nutrition:** Table per patient; restaurant items; meal options.
- [ ] **Restaurant:** Inventory, daily orders, invoices, balance with center.
- [ ] **Warehouse:** Center warehouse (reception); restaurant inventory.
- [ ] **Documents:** Official docs, contracts, forms, QR forms.
- [ ] **Maintenance:** Requests to management.
- [ ] **Admin (first):** Users, roles, permissions; block user; rooms; access to all tabs.
- [ ] **Chat:** Between roles (and optionally branches later).
- [ ] **Notifications:** Real-time where required (schedule, emergency, new patient, etc.).

---

## 7. Source Documents

- **NF Final Requirements (1).pdf** – Detailed role-by-role requirements (Arabic/English).
- **عرض السعر النهائي لنظام نيوروفيت (1).pdf** – Proposal: timeline, pricing, phases (Arabic).

Use this guide as the single reference for “what content the project includes” and for defining roles, permissions, and data model for the dashboard and future multi-branch setup.
