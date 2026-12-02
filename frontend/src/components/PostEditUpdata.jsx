

// 
"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { NodeSelection } from "@tiptap/pm/state";

const EditorContent = dynamic(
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
      <h3 style={{ width: '100%', fontSize: '16px' }}>Media Manager</h3>
      <input type="file" ref={fileRef} onChange={handleFileChange} />
      {images.map((img) => (
        <div key={img.id} style={{ position: "relative" }}>
          <img
            src={img.url}
            style={{ width: "100px", height: "75px", objectFit: "cover", borderRadius: "6px", cursor: "pointer", border: '1px solid #ddd' }}
            onClick={() => onSelect(img.url)}
          />
          <button
            type="button"
            style={{ position: "absolute", top: "-5px", right: "-5px", cursor: "pointer", background: "red", color: "#fff", border: "none", borderRadius: "50%", width: "18px", height: "18px", fontSize: '10px' }}
            onClick={() => onDelete(img.id)}
          >X</button>
        </div>
      ))}
    </div>
  );
}




function PostEditUpdate({ editPost, setEditPost, fetchData, categories, tagsList, setAlert }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [details, setDetails] = useState("<p>Start writing your post...</p>");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [metaTitle, setMetaTitle] = useState("");
   const [metaKeywords, setMetaKeywords] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const fileRef = useRef();






  
const [mediaImages, setMediaImages] = useState([]);

const removeImage = (id) => {
  const img = mediaImages.find((i) => i.id === id);
  setMediaImages((prev) => prev.filter((i) => i.id !== id));
  // Editor se image delete karne wala optional part:
  if (img && editor) {
    editor.chain().focus().command(({ tr, state }) => {
      state.doc.descendants((node, pos) => {
        if (node.type.name === "image" && node.attrs.src === img.url) tr.delete(pos, pos + node.nodeSize);
      });
      return true;
    }).run();
  }
};





  


  
  useEffect(() => setMounted(true), []);

  const editor = useEditor({
    extensions: [
      StarterKit,


      
  
Image.extend({
  addAttributes() {
    return {
      src: {},
      width: { 
        default: "100%",
        renderHTML: attr => ({ style: `width: ${attr.width}; display: block;` }),
      },
    };
  },
}),
      
      Link.configure({
  openOnClick: false,
  HTMLAttributes: {
    target: null, 
    rel: null,
  },
  // Ye check karega ke link hamesha usi tab mein khule
  autolink: true,
}),
    ],
    content: details,
    editorProps: { attributes: { class: "tip-tap-editor" } },
    onUpdate: ({ editor }) => {
      setDetails(editor.getHTML());
    },
    immediatelyRender: false,
  });

  // ✅ FIXED IMAGE INSERT
  const insertImageInEditor = (url) => {
    if (!editor) return;

    editor.chain().focus().setImage({ src: url, width: "300px" }).run();

    // 🔥 force update
    setTimeout(() => {
      setDetails(editor.getHTML());
    }, 100);
  };

  // ✅ CLOUDINARY UPLOAD
  // const uploadImage = async (file) => {
  //   const formData = new FormData();
  //   formData.append("image", file);

  //   const res = await fetch(`${process.env.NEXT_PUBLIC_API}/media/upload`, {
  //     method: "POST",
  //     body: formData,
  //   });

  //   const data = await res.json();
  //   insertImageInEditor(data.url);
  // };



  // ✅ Naya Upload logic jo list mein image add karega
const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/media/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  
  // Media Manager ki list mein image add ho rahi hai
  setMediaImages((prev) => [...prev, { id: Date.now(), url: data.url }]);
};

  

  // ✅ LOAD EDIT DATA (FIXED)
  useEffect(() => {
  if (editPost && editor) {
    setTitle(editPost.title || "");
    setDescription(editPost.description || "");
    setDetails(editPost.details || "");
    setCategory(editPost.category || "");

    setTags(Array.isArray(editPost.tags) ? editPost.tags : []);

    setSlug(editPost.slug || "");
    setPreview(editPost.image || null);
    setIsBreaking(editPost.isBreaking || false);
    setIsFeatured(editPost.isFeatured || false);
    setMetaTitle(editPost.metaTitle || "");
    setMetaKeywords(editPost.metaKeywords || "");
    setMetaDescription(editPost.metaDescription || "");

    editor.commands.setContent(editPost.details || "");
    setDetails(editPost.details || "");
  }
}, [editPost, editor]);

  // slug
  useEffect(() => {
    setSlug(title.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-"));
  }, [title]);

  // preview
  useEffect(() => {
    if (!image) return;
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("details", details);
    formData.append("category", category);
   formData.append("tags", JSON.stringify(tags));
    formData.append("slug", slug);
    formData.append("isBreaking", isBreaking);
    formData.append("isFeatured", isFeatured);
    formData.append("metaTitle", metaTitle);
    formData.append("metaKeywords", metaKeywords);
    formData.append("metaDescription", metaDescription);
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API}/posts/${editPost._id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error();

      setAlert?.({ show: true, message: "Post updated successfully!", type: "success" });
      fetchData();
      setEditPost(null);
    } catch {
      setAlert?.({ show: true, message: "Failed to update post.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-style">
      <form className="post-form" onSubmit={handleSubmit}>
        <div className="editor">
          <h2>Edit Post</h2>

          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />

          {/* upload */}
          {/* <input type="file" onChange={(e) => uploadImage(e.target.files[0])} /> */}



          <MediaManager 
  images={mediaImages} 
  onSelect={insertImageInEditor} 
  onDelete={removeImage} 
  onUpload={uploadImage} 
/>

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

           


                <button 
  type="button" 
  onClick={() => editor.chain().focus().toggleBlockquote().run()}
  className={editor.isActive('blockquote') ? 'is-active' : ''}
  style={{ fontWeight: 'bold', border: '2-px solid #0070f3' }}
>
  Quote Box
</button>

                
                <button type="button" onClick={() => editor.chain().focus().updateAttributes("image", { width: "200px" }).run()}>Small</button>
                <button type="button" onClick={() => editor.chain().focus().updateAttributes("image", { width: "400px" }).run()}>Medium</button>
                <button type="button" onClick={() => editor.chain().focus().updateAttributes("image", { width: "700px" }).run()}>Large</button>

                <button type="button" onClick={() => {
                  const size = prompt("Enter width");
                  if (size) editor.chain().focus().updateAttributes("image", { width: size + "%" }).run();
                }}>Custom</button>
              </div>

              <EditorContent editor={editor} />
            </>
          )}

          <h3 className="sehead">SEO</h3>
          <input value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} placeholder="Meta Title" />
          <textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} placeholder="Meta Description" />
             <textarea value={metaKeywords} onChange={(e) => setMetaKeywords(e.target.value)} placeholder="Meta Keywords" />
        </div>

        <div className="right-panel">
          <h3>Settings</h3>


          
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Category</option>
            {categories?.map((c) => (
              <option key={c._id}>{c.name}</option>
            ))}
          </select>

          <label>Feature Image</label>
          <input type="file" ref={fileRef} onChange={(e) => setImage(e.target.files[0])} />
          {preview && <img src={preview} width={120} />}

       
<label>Tags</label>
{tagsList?.map((t) => (
  <label key={t._id} className="check-style tag-check">
    <input
      type="checkbox"
      // ✅ FIX: kyunki 'tags' ab sirf strings ka array hai, direct check karein
      checked={tags.includes(t.slug)} 
      onChange={(e) => {
        if (e.target.checked) {
          // ✅ FIX: Sirf slug add karein
          setTags([...tags, t.slug]);
        } else {
          // ✅ FIX: Jo uncheck kiya usay filter out karein
          setTags(tags.filter((tagSlug) => tagSlug !== t.slug));
        }
      }}
    />
    {t.name}
  </label>
))}  
          <div  className="breaking-sec">
          <label className="check-style">
            <input type="checkbox" checked={isBreaking} onChange={(e) => setIsBreaking(e.target.checked)} />
            Breaking
          </label>

          <label className="check-style">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
            Featured
          </label>

            </div>

          <button type="submit" className="editorpost">{loading ? "Updating..." : "Update"}</button>
          <button type="button" className="editorpost" onClick={() => setEditPost(null)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default PostEditUpdate;
