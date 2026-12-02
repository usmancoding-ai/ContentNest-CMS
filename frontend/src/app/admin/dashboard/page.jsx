


"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import PostForm from "../../../components/PostForm";
import CategoryForm from "../../../components/CategoryForm";
import PostManager from "../../../components/PostManager";
import TagsForm from "../../../components/TagsForm";
import Sidebar from "../../../components/Sidebar";
import AlertMessage from "../../../components/AlertMessage";
import TrashPosts from "../../../components/TrashPosts";
import PostEditUpdate from "../../../components/PostEditUpdata";
import MediaSidebar from "../../../components/MediaSidebar";
import Entries from "@/components/Enteries"; // ✅ ADDED

export default function DashboardPage() {
  const router = useRouter();

  const [activeComp, setActiveComp] = useState("add-post");
  const [alert, setAlert] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [isAuth, setIsAuth] = useState(null);

  // 🔒 Auth check
  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      router.push("/admin/login");
    } else {
      setIsAuth(true);
    }
  }, [router]);

  if (!isAuth) return null;

  const renderComponent = () => {
    switch (activeComp) {
      case "add-post":
        return <PostForm setAlert={setAlert} />;

      case "add-category":
        return <CategoryForm setAlert={setAlert} />;

      case "add-tag":
        return <TagsForm setAlert={setAlert} />;

      case "post-list":
        return <PostManager setAlert={setAlert} />;

      case "media-sidebar":
        return <MediaSidebar />;

      case "trash-posts":
        return <TrashPosts setAlert={setAlert} />;

      // ✅ CONTACT ENTRIES
      case "contact-entries":
        return <Entries />;

      default:
        return <PostForm setAlert={setAlert} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar onSelect={setActiveComp} />

      <div className="main-content">
        {renderComponent()}

        {alert.show && (
          <AlertMessage
            message={alert.message}
            type={alert.type}
            onClose={() =>
              setAlert({ show: false, message: "", type: "success" })
            }
          />
        )}
      </div>
    </div>
  );
}