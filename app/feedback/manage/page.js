// "use client";

// import { useState, useEffect } from "react";

// export default function ManageFeedback() {
//   const [feedbacks, setFeedbacks] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [form, setForm] = useState({ name: "", email: "", message: "" });

//   const fetchData = async () => {
//     const res = await fetch("/api/feedback");
//     const data = await res.json();
//     setFeedbacks(data.feedbacks || []);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleEdit = (item) => {
//     setEditId(item._id);
//     setForm({
//       name: item.name,
//       email: item.email,
//       message: item.message,
//     });
//   };

//   const handleUpdate = async () => {
//     const res = await fetch(`/api/feedback/${editId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     if (res.ok) {
//       alert("Updated Successfully!");
//       setEditId(null);
//       setForm({ name: "", email: "", message: "" });
//       fetchData();
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("Are you sure to delete?")) return;

//     const res = await fetch(`/api/feedback/${id}`, {
//       method: "DELETE",
//     });

//     if (res.ok) {
//       alert("Deleted Successfully!");
//       fetchData();
//     }
//   };

//   return (
//     <div className="feedback-page">

//       {/* NAVBAR */}
//       <nav className="radar-nav">
//         <a href="/" className="radar-brand">WeatherApp</a>

//         <div className="radar-links">
//           <a href="/weather" className="radar-link">Weather</a>
//           <a href="/weather-news" className="radar-link">News</a>
//           <a href="/feedback" className="radar-link">Feedback</a>
//           <a href="/radar" className="radar-link ">Radar Map</a>

//         </div>
//       </nav>

//       <div className="container py-4">

//         <h2 className="text-center mb-4">Reviews</h2>

//         {/* Edit Form */}
//         {editId && (
//           <div className="card shadow mb-4">
//             <div className="card-header bg-warning">Edit Feedback</div>
//             <div className="card-body">
//               <input
//                 className="form-control mb-3"
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//               />

//               <input
//                 className="form-control mb-3"
//                 value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })}
//               />

//               <textarea
//                 className="form-control mb-3"
//                 rows={3}
//                 value={form.message}
//                 onChange={(e) => setForm({ ...form, message: e.target.value })}
//               ></textarea>

//               <button className="btn btn-primary me-2" onClick={handleUpdate}>
//                 Update
//               </button>

//               <button
//                 className="btn btn-secondary"
//                 onClick={() => {
//                   setEditId(null);
//                   setForm({ name: "", email: "", message: "" });
//                 }}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Table */}
//         <div className="card shadow">
//           {/* <div className="card-header bg-dark text-white">Feedback List</div> */}
//           <div className="card-body table-responsive">
//             <table className="table table-striped text-center">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Message</th>
//                   <th>Date</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {feedbacks.map((fb, i) => (
//                   <tr key={fb._id}>
//                     <td>{i + 1}</td>
//                     <td>{fb.name}</td>
//                     <td>{fb.email}</td>
//                     <td>{fb.message}</td>
//                     <td>{new Date(fb.createdAt).toLocaleString()}</td>
//                     <td>
//                       <button
//                         className="btn btn-warning btn-sm me-2"
//                         onClick={() => handleEdit(fb)}
//                       >
//                         Edit
//                       </button>

//                       <button
//                         className="btn btn-danger btn-sm"
//                         onClick={() => handleDelete(fb._id)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>

//             </table>
//           </div>
//         </div>
//       </div>

//       {/* STYLES */}
//       <style jsx>{`
        
//         .radar-nav {
//           height: 60px;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 0 20px;
//           background: #1b1f24;
//           color: white;
//           font-family: Arial, sans-serif;
//         }

//         .radar-brand {
//           font-size: 22px;
//           font-weight: bold;
//           color: #ccc;
//           text-decoration: none;
//           font-family: Georgia, 'Times New Roman', Times, serif;
//         }

//         .radar-links {
//           display: flex;
//           gap: 20px;
//           font-family: Georgia, 'Times New Roman', Times, serif;
//         }

//         .radar-link {
//           color: #ccc;
//           text-decoration: none;
//           font-size: 16px;
//           transition: 0.3s ease;
//         }

//         .radar-link:hover,
//         .radar-link.active {
//           color: #4da6ff;
//         }
//   .feedback-page {
//     min-height: 100vh;
//     background-image: url("/weather-bg/default.jpg");
//     background-size: cover;
//     background-position: center;
//     backdrop-filter: blur(6px);
//     padding-bottom: 50px;
//   }

//   .card {
//     border-radius: 20px !important;
//     background: rgba(255, 255, 255, 0.18) !important;
//     backdrop-filter: blur(12px);
//     border: 1px solid rgba(255,255,255,0.35) !important;
//     box-shadow: 0px 10px 25px rgba(0,0,0,0.25);
//     animation: fadeInUp 0.8s ease-in-out;
//   }

//   .card-header {
//     border-radius: 20px 20px 0 0 !important;
//     background: linear-gradient(90deg, #111, #333) !important;
//     color: white;
//     font-weight: bold;
//     font-size: 20px;
//   }

//   table {
//     color: #fff !important;
//     font-size: 16px;
//   }

//   .table-striped tbody tr {
//     background: rgba(0,0,0,0.3);
//   }

//   .table-striped tbody tr:hover {
//     background: rgba(255,255,255,0.1);
//     transform: scale(1.01);
//     transition: 0.3s;
//   }

//   .btn-warning {
//     background: linear-gradient(90deg, #ffa726, #ffcc80);
//     border: none;
//     color: black;
//     font-weight: 600;
//     transition: 0.3s;
//   }

//   .btn-warning:hover {
//     transform: translateY(-2px);
//     box-shadow: 0px 5px 15px rgba(255,165,0,0.4);
//   }

//   .btn-danger {
//     background: linear-gradient(90deg, #ff5252, #ff8a80);
//     font-weight: 600;
//     border: none;
//     transition: 0.3s;
//   }

//   .btn-danger:hover {
//     transform: translateY(-2px);
//     box-shadow: 0px 5px 18px rgba(255,0,0,0.4);
//   }

//   @keyframes fadeInUp {
//     from { opacity: 0; transform: translateY(40px); }
//     to { opacity: 1; transform: translateY(0); }
//   }

//       `}</style>
//     </div>
//   );
// }



"use client";

import { useState, useEffect } from "react";

export default function ManageFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const fetchData = async () => {
    const res = await fetch("/api/feedback");
    const data = await res.json();
    setFeedbacks(data.feedbacks || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({
      name: item.name,
      email: item.email,
      message: item.message,
    });
  };

  const handleUpdate = async () => {
    const res = await fetch(`/api/feedback/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Updated Successfully!");
      setEditId(null);
      setForm({ name: "", email: "", message: "" });
      fetchData();
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure to delete?")) return;

    const res = await fetch(`/api/feedback/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Deleted Successfully!");
      fetchData();
    }
  };

  return (
    <div className="feedback-page">

      {/* NAVBAR */}
      <nav className="radar-nav">
        <a href="/" className="radar-brand">WeatherApp</a>

        <div className="radar-links">
          <a href="/weather" className="radar-link">Weather</a>
          <a href="/weather-news" className="radar-link">News</a>
          <a href="/feedback" className="radar-link">Feedback</a>
          <a href="/radar" className="radar-link">Radar Map</a>
        </div>
      </nav>

      <div className="container py-4">

        <h2 className="text-center mb-4">Reviews</h2>

        {/* Edit Form */}
        {editId && (
          <div className="card shadow mb-4">
            <div className="card-header bg-warning">Edit Feedback</div>
            <div className="card-body">

              <input
                className="form-control mb-3"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                className="form-control mb-3"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <textarea
                className="form-control mb-3"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              ></textarea>

              <button className="btn btn-primary me-2" onClick={handleUpdate}>
                Update
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* GOOGLE REVIEW CARDS */}
        <div className="review-grid">
          {feedbacks.map((fb, i) => (
            <div key={fb._id} className="review-card shadow">

              {/* Avatar + name */}
              <div className="d-flex align-items-center mb-3">
                <div className="avatar-circle">
                  {fb.name.charAt(0).toUpperCase()}
                </div>

                <div className="ms-3">
                  <h5 className="m-0 text-white">{fb.name}</h5>
                  <small className="text-light">{fb.email}</small>
                </div>
              </div>

              {/* Message */}
              <p className="review-message">{fb.message}</p>

              {/* Date */}
              <p className="review-date">
                {new Date(fb.createdAt).toLocaleString()}
              </p>

              {/* Buttons */}
              <div className="mt-3 d-flex gap-2">
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => handleEdit(fb)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(fb._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* STYLES */}
      <style jsx>{`
        
        .radar-nav {
          height: 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          background: #1b1f24;
          color: white;
        }

        .radar-brand {
          font-size: 22px;
          font-weight: bold;
          color: #ccc;
          text-decoration: none;
        }

        .radar-links {
          display: flex;
          gap: 20px;
        }

        .radar-link {
          color: #ccc;
          text-decoration: none;
          transition: 0.3s;
        }

        .radar-link:hover {
          color: #4da6ff;
        }

        .feedback-page {
          min-height: 100vh;
          background-image: url("/weather-bg/default.jpg");
          background-size: cover;
          background-position: center;
          backdrop-filter: blur(6px);
          padding-bottom: 50px;
        }

        .card {
          border-radius: 20px !important;
          background: rgba(255, 255, 255, 0.18) !important;
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.35) !important;
          box-shadow: 0px 10px 25px rgba(0,0,0,0.25);
        }

        /* Google Review Grid */
        .review-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          margin-top: 20px;
        }

        /* Review Card */
        .review-card {
          background: rgba(0, 0, 0, 0.49);
          border-radius: 20px;
          padding: 20px;
          border: 1px solid rgba(0, 0, 0, 0.38);
          backdrop-filter: blur(10px);
          transition: 0.3s;
          color: white;
        }

        .review-card:hover {
          transform: translateY(-6px);
          box-shadow: 0px 12px 30px rgba(0,0,0,0.35);
        }

        .avatar-circle {
          width: 55px;
          height: 55px;
          background: #4285f4;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          font-weight: bold;
          box-shadow: 0 3px 10px rgba(66,133,244,0.4);
        }

        .review-message {
          font-size: 16px;
          margin-bottom: 10px;
          color: #ffffffff;
        }

        .review-date {
          font-size: 13px;
          color: #ffffffff;
        }

        .btn-warning {
          font-weight: 600;
        }

      `}</style>
    </div>
  );
}

