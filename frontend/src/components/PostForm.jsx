"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { NodeSelection } from "@tiptap/pm/state";
import { TextInput, Textarea, Button } from "@mantine/core";

const DynamicEditorContent = dynamic(
  () => import("@tiptap/react").then((mod) => mod.EditorContent),
  { ssr: false }
);

function MediaManager({ images, onSelect, onDelete, onUpload }) {
  const fileRef = useRef();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    onUpload(file);
    e.target.value = "";
  };

  return (
    <div className="media-manager" style={{ display: "flex", gap: "10px", margin: "10px 0", flexWrap: "wrap" }}>
    <h1>Media Manager</h1>
      <input type="file" ref={fileRef} onChange={handleFileChange} />
      {images.map((img) => (
        <div key={img.id} style={{ position: "relative" }}>
          <img
            src={img.url}
            style={{ width: "120px", height: "90px", objectFit: "cover", borderRadius: "6px", cursor: "pointer" }}
            onClick={() => onSelect(img.url)}
          />
          <button
            style={{
              position: "absolute",
              top: "-5px",
              right: "-5px",
              cursor: "pointer",
              background: "red",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              fontWeight: "bold",
            }}
            onClick={() => onDelete(img.id)}
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}

function PostForm({ setAlert }) {
  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [details, setDetails] = useState("<p>Start writing your post...</p>");
  const [categories, setCategories] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [mediaImages, setMediaImages] = useState([]);
  const fileRef = useRef();
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [metaKeywords, setMetaKeywords] = useState("");
  // Add in useState at top
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  useEffect(() => setMounted(true), []);

  // TipTap Editor with resize support
  const editor = useEditor({
    extensions: [
      StarterKit,

      
     
  



        Image.extend({
  addAttributes() {
    return {
      src: {},
      width: { 
        default: "100%",
        // Ye line attributes ko HTML mein render karne mein madad karti hai
        renderHTML: attributes => ({
          style: `width: ${attributes.width}; display: block;`,
        }),
      },
    };
  },
  // addNodeView ko yahan se hata diya gaya hai (Delete it)
}),

                   
Link.configure({
  openOnClick: false,
  HTMLAttributes: {
    // Yahan target: '_blank' ko DELETE kar dena hai ya remove karna hai
    target: null, 
    rel: null,
  },
  // Ye check karega ke link hamesha usi tab mein khule
  autolink: true,
}),
    ],
    content: details,
    editorProps: { attributes: { class: "tip-tap-editor" } },
    onUpdate: ({ editor }) => setDetails(editor.getHTML()),
    immediatelyRender: false,
  });

  // Insert image
  const insertImage = (url) => {
    if (!editor) return;

    editor.chain().focus().setImage({ src: url, width: "100%" }).run();

    setTimeout(() => {
      editor.commands.command(({ state, dispatch }) => {
        state.doc.descendants((node, pos) => {
          if (node.type.name === "image" && node.attrs.src === url) {
            dispatch(state.tr.setSelection(NodeSelection.create(state.doc, pos)));
          }
        });
        return true;
      });
    }, 100);
  };

  // Delete image
  const deleteImageFromEditor = (url) => {
    if (!editor) return;

    editor.chain().focus().command(({ tr, state }) => {
      state.doc.descendants((node, pos) => {
        if (node.type.name === "image" && node.attrs.src === url) {
          tr.delete(pos, pos + node.nodeSize);
        }
      });
      return true;
    }).run();
  };

  const removeImage = (id) => {
    const img = mediaImages.find((i) => i.id === id);
    setMediaImages((prev) => prev.filter((i) => i.id !== id));
    if (img) deleteImageFromEditor(img.url);
  };


  // const uploadImage = (file) => {
  //   const url = URL.createObjectURL(file);
  //   setMediaImages((prev) => [...prev, { id: Date.now(), url }]);
  // };
  

  const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/media/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  // Cloudinary URL save
  setMediaImages((prev) => [
    ...prev,
    { id: Date.now(), url: data.url }
  ]);
};

  // Resize image
  const resizeImage = (width) => {
    if (!editor) return;
    editor.chain().focus().updateAttributes("image", { width }).run();
  };

  // Slug
  useEffect(() => {
    setSlug(title.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-"));
  }, [title]);

  // Preview
  useEffect(() => {
    if (!image) return setPreview(null);
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  
  // Fetch categories and tags
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, tagRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API}/category`),
          fetch(`${process.env.NEXT_PUBLIC_API}/tags`),
        ]);
        setCategories(await catRes.json());
        setTagsList(await tagRes.json());
      } catch {
        setAlert?.({ show: true, message: "Failed to load categories/tags", type: "error" });
      }
    };
    fetchData();
  }, []);




  

//   useEffect(() => {
//   const handleBeforeUnload = (e) => {
//     // Agar loading ho rahi hai (yani publish button dab chuka hai), toh alert mat dikhao
//     if (loading) return;

//     const isFormDirty = title.trim() !== "" || (details !== "" && details !== "<p>Start writing your post...</p>");
//     if (isFormDirty) {
//       e.preventDefault();
//       e.returnValue = ""; 
//     }
//   };

//   const handleSidebarClick = (e) => {
//     // Agar loading ho rahi hai, toh sidebar click par bhi alert mat dikhao
//     if (loading) return;

//     const sidebarItem = e.target.closest(".sidebar-item") || e.target.closest("button");
//     const isEditorClick = e.target.closest(".editor-toolbar") || e.target.closest(".tip-tap-editor");
//     const isFormDirty = title.trim() !== "" || (details !== "" && details !== "<p>Start writing your post...</p>");

//     // Agar sidebar par click hai, editor ke bahar hai, aur form mein data hai
//     if (sidebarItem && !isEditorClick && isFormDirty) {
//       const confirmLeave = window.confirm("You have unsaved changes. Do you really want to switch tabs?");
//       if (!confirmLeave) {
//         e.stopPropagation();
//         e.preventDefault();
//       }
//     }
//   };

//   window.addEventListener("beforeunload", handleBeforeUnload);
//   document.addEventListener("click", handleSidebarClick, true);

//   return () => {
//     window.removeEventListener("beforeunload", handleBeforeUnload);
//     document.removeEventListener("click", handleSidebarClick, true);
//   };
// }, [title, details, loading]); // loading dependency yahan bohat zaroori hai



  


  
  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("details", details);
    formData.append("category", category);
    formData.append("tags", JSON.stringify(tags));
    formData.append("isBreaking", isBreaking);
    formData.append("isFeatured", isFeatured);
    formData.append("metaTitle", metaTitle);
    formData.append("metaDescription", metaDescription);
    formData.append("metaKeywords", metaKeywords);
    if (image) formData.append("image", image);
    if (slug) formData.append("slug", slug);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Success
        setAlert?.({ show: true, message: "Post added successfully", type: "success" });

        // Reset form
        setTitle("");
        setDescription("");
        setDetails("<p>Start writing your post...</p>");
        setCategory("");
        setTags("");
        setImage(null);
        setSlug("");
        setPreview(null);
        fileRef.current.value = "";
        editor?.commands.clearContent();
        setMediaImages([]);
        setIsBreaking(false);
        setIsFeatured(false);
        setMetaTitle("");
        setMetaDescription("");
        setMetaKeywords("");
      } else {
        // ⚠️ Duplicate slug or other backend error
        setAlert?.({ show: true, message: data.error || "Failed to add post", type: "error" });
      }
    } catch (err) {
      setAlert?.({ show: true, message: "Failed to add post", type: "error" });
    } finally {
      setLoading(false);
    }
  };




  
  return (
    <div className="dashboard-style">
      <form className="post-form" onSubmit={handleSubmit}>
        <div className="editor">
          <h2>Add New Post</h2>

          <TextInput placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required disabled={loading} />
          <TextInput placeholder="Slug" value={slug} onChange={(e) => setSlug(e.target.value)} disabled={loading} />
          <Textarea placeholder="Short Description" value={description} onChange={(e) => setDescription(e.target.value)} required disabled={loading} />

          <MediaManager images={mediaImages} onSelect={insertImage} onDelete={removeImage} onUpload={uploadImage} />
          {mounted && editor && (
            <>
              <div className="editor-toolbar">
                <button type="button" onClick={() => editor.chain().focus().toggleBold().run()}>B</button>
                <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()}>I</button>
                <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()}>S</button>
                <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>H1</button>
                <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
                <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</button>
                <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()}>• List</button>
                <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()}>1. List</button>
                <button type="button" onClick={() => editor.chain().focus().setLink({ href: prompt("Enter URL") }).run()}>Link</button>
                <button type="button" onClick={() => editor.chain().focus().undo().run()}>Undo</button>
                <button type="button" onClick={() => editor.chain().focus().redo().run()}>Redo</button>
                <button type="button" onClick={() => editor.commands.clearContent()}>Clear</button>

                
                
<button 
  type="button" 
  onClick={() => editor.chain().focus().toggleBlockquote().run()}
  className={editor.isActive('blockquote') ? 'is-active' : ''}
  style={{ fontWeight: 'bold', border: '2-px solid #0070f3' }}
>
  Quote Box
</button>
                
                {/* IMAGE RESIZE */}
                <button type="button" onClick={() => resizeImage("200px")}>Small</button>
                <button type="button" onClick={() => resizeImage("400px")}>Medium</button>
                <button type="button" onClick={() => resizeImage("700px")}>Large</button>
                <button type="button" onClick={() => {
                  const size = prompt("Enter width in px");
                  if (size) resizeImage(size + "%");
                }}>Custom</button>
              </div>

              <DynamicEditorContent editor={editor} />
            </>
          )}

          <h3 className="sehead">SEO Settings</h3>
          <TextInput
            placeholder="Meta Title"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            disabled={loading}
          />
          <Textarea
            placeholder="Meta Description"
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            disabled={loading}
          />
          <Textarea
            placeholder="Meta Keywords"
            value={metaKeywords}
            onChange={(e) => setMetaKeywords(e.target.value)}
            disabled={loading}
            >
          </Textarea>
          <Button className="editorpost" type="submit" disabled={loading}>{loading ? "Loading..." : "Publish Post"}</Button>

        </div>

        <div className="right-panel">
          <h3>Post Settings</h3>

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            disabled={loading || categories.length === 0}
            style={{ height: '35px', padding: '5px 10px', fontSize: '14px', borderRadius: '4px' }}
          >
            <option value="">Select Category</option>
            {categories?.map((cat) => (
              <option key={cat._id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          <label>Feature Image</label>
          <input type="file" ref={fileRef} onChange={(e) => setImage(e.target.files[0])} disabled={loading} />
          {preview && (
            <div className="image-preview">
              <p>Preview</p>
              <img src={preview} alt="preview" style={{ width: "120px", height: "90px", objectFit: "cover", borderRadius: "6px", marginTop: "5px" }} />
            </div>
          )}

          <label>Tags</label>
         {tagsList?.map((t) => (
  <label key={t._id} className="check-style tag-check">
    <input
      type="checkbox"
      checked={tags.includes(t.slug)}
      onChange={(e) => {
        if (e.target.checked) {
          setTags([...tags, t.slug]);
        } else {
          setTags(tags.filter((item) => item !== t.slug));
        }
      }}
    />
    {t.name}
  </label>
))}

          <div className="breaking-sec">
            <div>
              <label className="check-style"> Breaking
                {/* // In JSX, checkboxes are correct */}
                <input
                  type="checkbox"
                  checked={isBreaking}
                  onChange={(e) => setIsBreaking(e.target.checked)}
                  disabled={loading}
                />
              </label>
            </div>
            <div>
              <label className="check-style">
                Featured

                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  disabled={loading}
                />
              </label>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}

export default PostForm;
