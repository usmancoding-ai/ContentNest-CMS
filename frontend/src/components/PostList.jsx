
// "use client";

// import React, { useState, useEffect } from "react";
// import PageLoader from "./PageLoader";
// import "./UI.css";

// function Loader() {
//   return (
//     <div className="pl-loader">
//       <div className="pl-spinner"></div>
//     </div>
//   );
// }

// function PostList({ postlist, setPostlist, setEditPost, fetchData, setAlert }) {
//   const [editingStatusId, setEditingStatusId] = useState(null);
//   const [loader, setLoader] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // DELETE
//   const delHandle = async (id) => {
//     setLoader(true);
//     try {
//       await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${id}`, {
//         method: "DELETE",
//       });

//       setPostlist((prev) => prev.filter((c) => c._id !== id));

//       setAlert?.({
//         show: true,
//         message: "Post deleted successfully!",
//         type: "success",
//       });
//     } catch (err) {
//       setAlert?.({
//         show: true,
//         message: "Failed to delete post.",
//         type: "error",
//       });
//     } finally {
//       setLoader(false);
//     }
//   };

//   // UPDATE STATUS (FIXED)
//   const updateStatus = async (id, status) => {
//     setLoader(true);

//     try {
//       const res = await fetch(
//         `${process.env.NEXT_PUBLIC_API}/posts/${id}/status`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ status }),
//         }
//       );

//       const updatedPost = await res.json();

//       // 🔥 instant UI update
//       setPostlist((prev) =>
//         prev.map((p) => (p._id === id ? updatedPost : p))
//       );

//       setEditingStatusId(null);

//       setAlert?.({
//         show: true,
//         message: "Status updated successfully!",
//         type: "success",
//       });
//     } catch (err) {
//       setAlert?.({
//         show: true,
//         message: "Failed to update status.",
//         type: "error",
//       });
//     } finally {
//       setLoader(false);
//     }
//   };

//   // LOAD DATA
//   useEffect(() => {
//     const load = async () => {
//       setLoading(true);
//       await fetchData();
//       setLoading(false);
//     };

//     load();
//   }, []);

//   if (loading || !postlist) return <PageLoader />;

//   return (
//     <div className="pl-container">
//       <h2 className="pl-main-heading">Post List</h2>

//       {postlist.length === 0 && !loader && (
//         <p className="pl-empty">No posts available</p>
//       )}

//       <table className="pl-table">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Title</th>
//             <th>Category</th>
//             <th>Tags</th>
//             <th>Breaking</th>
//             <th>Featured</th>
//             <th>Status</th>
//             <th>Date</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {postlist.map((post, index) => (
//             <tr
//               key={post._id}
//               className={
//                 post.status === "draft"
//                   ? "draft-row"
//                   : post.status === "pending"
//                   ? "pending-row"
//                   : post.status === "published"
//                   ? "published-row"
//                   : ""
//               }
//             >
//               <td>{index + 1}</td>
//               <td className="pl-title-cell">
//                 {post.image && (
//                   <img
//                     src={post.image}
//                     alt={post.title}
//                     className="pl-thumbnail"
//                   />
//                 )}
//                 {post.title}
//               </td>

//               <td>{post.category}</td>
//               <td>{post.tags}</td>
//               <td>{post.isBreaking ? "Yes" : "No"}</td>
//               <td>{post.isFeatured ? "Yes" : "No"}</td>

//               {/* STATUS BUTTON */}
//               <td>
//                 <button className="status-btn">
//                   {post.status}
//                 </button>
//               </td>

//               <td>{new Date(post.createdAt).toLocaleString()}</td>

//               <td className="pl-actions-cell">
//                 <button onClick={() => delHandle(post._id)} disabled={loader}>
//                   Delete
//                 </button>

//                 <button onClick={() => setEditPost(post)} disabled={loader}>
//                   Edit
//                 </button>

//                 <button
//                   onClick={() =>
//                     setEditingStatusId(
//                       editingStatusId === post._id ? null : post._id
//                     )
//                   }
//                   disabled={loader}
//                 >
//                   Quick Edit ({post.status})
//                 </button>

//                 {editingStatusId === post._id && (
//                   <select
//                     defaultValue={post.status || "draft"}
//                     onChange={(e) =>
//                       updateStatus(post._id, e.target.value)
//                     }
//                     disabled={loader}
//                   >
//                     <option value="draft">Draft</option>
//                     <option value="published">Published</option>
//                     <option value="pending">Pending</option>
//                   </select>
//                 )}

//                 {loader && <Loader />}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default PostList;



"use client";

import React, { useState, useEffect } from "react";
import PageLoader from "./PageLoader";
import "./UI.css";

function Loader() {
  return (
    <div className="pl-loader">
      <div className="pl-spinner"></div>
    </div>
  );
}

function PostList({
  postlist,
  setPostlist,
  setEditPost,
  fetchData,
  setAlert,
}) {
  const [editingStatusId, setEditingStatusId] = useState(null);
  const [loader, setLoader] = useState(false);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState([]);

  // LOAD DATA
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchData();
      setLoading(false);
    };
    load();
  }, []);

  // FILTER
  const filteredPosts = (postlist || [])
    .filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((post) =>
      filter === "all" ? true : post.status === filter
    );

  // DELETE SINGLE (DOUBLE CONFIRM)
  const delHandle = async (id) => {
    if (!confirm("Are you sure?")) return;
    if (!confirm("This will permanently delete. Continue?")) return;

    setLoader(true);
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${id}`, {
        method: "DELETE",
      });

      setPostlist((prev) => prev.filter((c) => c._id !== id));

      setAlert?.({
        show: true,
        message: "Post deleted successfully!",
        type: "success",
      });
    } finally {
      setLoader(false);
    }
  };

  // STATUS UPDATE
  const updateStatus = async (id, status) => {
    setLoader(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API}/posts/${id}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );

      const updatedPost = await res.json();

      setPostlist((prev) =>
        prev.map((p) => (p._id === id ? updatedPost : p))
      );

      setEditingStatusId(null);

      setAlert?.({
        show: true,
        message: "Status updated!",
        type: "success",
      });
    } finally {
      setLoader(false);
    }
  };

  // SELECT TOGGLE
  const toggleSelect = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((i) => i !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  // SELECT ALL
  const selectAll = () => {
    if (selected.length === filteredPosts.length) {
      setSelected([]);
    } else {
      setSelected(filteredPosts.map((p) => p._id));
    }
  };

  // BULK DELETE (DOUBLE CONFIRM)
  const deleteSelected = async () => {
    if (!selected.length) return;

    if (!confirm("Delete selected posts?")) return;
    if (!confirm("This action cannot be undone. Continue?")) return;

    setLoader(true);
    try {
      await Promise.all(
        selected.map((id) =>
          fetch(`${process.env.NEXT_PUBLIC_API}/posts/${id}`, {
            method: "DELETE",
          })
        )
      );

      setPostlist((prev) =>
        prev.filter((p) => !selected.includes(p._id))
      );

      setSelected([]);

      setAlert?.({
        show: true,
        message: "Selected posts deleted!",
        type: "success",
      });
    } finally {
      setLoader(false);
    }
  };

  if (loading || !postlist) return <PageLoader />;

  return (
    <div className="pl-container">

      {/* TOP BAR */}
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="pending">Pending</option>
        </select>

        <button onClick={selectAll}>
          Select All
        </button>

        <button onClick={deleteSelected} disabled={!selected.length}>
          Delete Selected ({selected.length})
        </button>
      </div>

      <h2 className="pl-main-heading">Post List</h2>

      {filteredPosts.length === 0 && !loader && (
        <p className="pl-empty">No posts available</p>
      )}

      <table className="pl-table">
        <thead>
          <tr>
            <th>Select</th>
            <th>#</th>
            <th>Title</th>
            <th>Category</th>
            <th>Tags</th>
            <th>Breaking</th>
            <th>Featured</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredPosts.map((post, index) => (
            <tr key={post._id}
          
              className={
                post.status === "draft"
                  ? "draft-row"
                  : post.status === "pending"
                  ? "pending-row"
                  : post.status === "published"
                  ? "published-row"
                  : ""
              }
            >

              <td>
                <input
                  type="checkbox"
                  checked={selected.includes(post._id)}
                  onChange={() => toggleSelect(post._id)}
                />
              </td>

              <td>{index + 1}</td>

              <td className="pl-title-cell">
                {post.image && (
                  <img
                    src={post.image}
                    alt=""
                    className="pl-thumbnail"
                  />
                )}
                {post.title}
              </td>

              <td>{post.category}</td>
              <td>{post.tags}</td>
              <td>{post.isBreaking ? "Yes" : "No"}</td>
              <td>{post.isFeatured ? "Yes" : "No"}</td>

              <td>
                <button className="status-btn">
                  {post.status}
                </button>
              </td>

              <td>
                {new Date(post.createdAt).toLocaleString()}
              </td>

              <td className="pl-actions-cell">
                <button onClick={() => delHandle(post._id)} disabled={loader}>
                  Delete
                </button>

                <button onClick={() => setEditPost(post)} disabled={loader}>
                  Edit
                </button>

                <button
                  onClick={() =>
                    setEditingStatusId(
                      editingStatusId === post._id ? null : post._id
                    )
                  }
                  disabled={loader}
                >
                  Quick Edit
                </button>

                {editingStatusId === post._id && (
                  <select
                    defaultValue={post.status}
                    onChange={(e) =>
                      updateStatus(post._id, e.target.value)
                    }
                    disabled={loader}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="pending">Pending</option>
                  </select>
                )}

                {loader && <Loader />}
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default PostList;
