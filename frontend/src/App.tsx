import { useEffect, useState } from "react";
import "./App.css";

type Student = {
  id: number;
  name: string;
};

function App() {
  const [data, setData] = useState<Student[]>([]);
  const [name, setName] = useState("");

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState<string>(
    localStorage.getItem("token") || ""
  );

  const fetchStudents = async (authToken = token) => {
    if (!authToken) return;

    try {
      const res = await fetch(
        "http://localhost:4000/api/students",
        {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      );

      const result = await res.json();

      setData(result.students || []);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchStudents(token);
    }
  }, [token]);

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:4000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            login,
            password
          })
        }
      );

      const result = await res.json();

      if (!result.token) {
        alert("Invalid credentials");
        return;
      }

      localStorage.setItem("token", result.token);
      setToken(result.token);

      setLogin("");
      setPassword("");
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(
        `http://localhost:4000/api/students/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await res.json();

      if (result.success) {
        setData(prev =>
          prev.filter(s => s.id !== id)
        );
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const res = await fetch(
        "http://localhost:4000/api/students",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ name })
        }
      );

      const result = await res.json();

      if (result.student) {
        setData(prev => [...prev, result.student]);
        setName("");
      }
    } catch (err) {
      console.error("Add student error:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setData([]);
  };

  return (
    <div className="wrapper">
      <div className="card">
        {!token ? (
          <>
            <h1 className="title">Login</h1>

            <form className="login_form" onSubmit={handleLogin}>
              <input
                className="login_input"
                type="text"
                placeholder="Login"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
              />

              <input
                className="login_input"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button type="submit">Login</button>
            </form>
          </>
        ) : (
          <>
            <button className="logout_btn" onClick={handleLogout}>
              Logout
            </button>

            <form className="student_form" onSubmit={handleSubmit}>
              <input
                className="student_input"
                type="text"
                placeholder="Student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <button type="submit">Add Student</button>
            </form>

            <div className="students">
              {data.length > 0 ? (
                data.map((student) => (
                  <div className="student_item" key={student.id}>
                    <span>{student.name}</span>

                    <button
                      className="delete_btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              ) : (
                <p className="empty_text">No students yet</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;