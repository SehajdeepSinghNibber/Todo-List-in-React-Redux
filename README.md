# 📝 Todo App — React + Redux + Chakra UI

A modern Todo application built with **React**, **Redux Toolkit**, and **Chakra UI**.
It allows users to add, edit, delete, and toggle tasks with a clean UI and toast notifications.

---

## 🚀 Features

* ✅ Add new todos
* ✏️ Edit existing todos
* 🗑 Delete todos
* ✔ Toggle complete / incomplete
* 🔔 Toast notifications
* 🎨 Clean UI with Chakra UI
* 🧠 State management with Redux Toolkit

---

## 🛠 Tech Stack

* React
* Redux Toolkit
* Chakra UI
* React Icons
* Vite

---

## 📂 Project Structure

```
src
 ├── components
 │     └── Todo.jsx
 │
 ├── redux
 │     └── todoSlice.js
 │
 ├── App.jsx
 ├── main.jsx
```

---

## 🧩 Usage

* Type a task in the input field
* Click ➕ to add
* Click ✏️ to edit
* Click ✔ to mark complete
* Click 🗑 to delete

---

## 🧠 Redux Logic

State is managed using Redux Toolkit.

### Store Structure

```
todo: {
  todo_list: [
    {
      id: number,
      text: string,
      completed: boolean
    }
  ]
}
```

---

## 🔔 Notifications

Chakra UI toast is used to show:

* Validation warnings
* Success messages
* Delete confirmations

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a new branch
3. Commit changes
4. Open a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Sehajdeep Singh

---

# ⭐ If you like this project, give it a star!