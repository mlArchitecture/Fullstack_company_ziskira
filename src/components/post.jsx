import React, { useState, useRef } from "react";
import styles from "./post.module.css";
import axios from "axios";


function Post() {
  const title = useRef(null);
  const content = useRef(null);
  const [isFocused, setIsFocused] = useState({ title: false, content: false });
  const [posting, setPosting] = useState(false);
  const [showPosts, setShowPosts] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [userName, setUserName] = useState(null);
  const [editingPost, setEditingPost] = useState(null);

  const handleSubmit =async (e) => {
    e.preventDefault();
    console.log("Post Submitted");
    setPosting(true);

    try{
      const token = window.localStorage.getItem('token');
      const res=await axios.post("http://localhost:5000/createPost", {
        token: token,
        title: title.current.value,
        content: content.current.value
      })
      console.log("Post creation response:", res.data);
    }
    catch(err){
      console.log("Error creating post:", err);
      alert("Failed to create post");
    }finally{
      setPosting(false);
      title.current.value = "";
      content.current.value = "";
    }
  };

  const handleLogout = () => {
    console.log("Logout clicked");
    window.localStorage.removeItem('token');
    window.location.href = "/";
  };

  const handleShowPosts = async () => {
    console.log("Show posts clicked");
    setShowPosts(true);
    setLoadingPosts(true);
    console.log("Fetching posts...");
    try {
      const token = window.localStorage.getItem('token');
      console.log("Using token:", token);
      const res = await axios.post("http://localhost:5000/getPosts", { token: token });
      console.log("Posts fetched:", res.data.posts);
      setPosts(res.data.posts);
    } catch (err) {
      console.log("Error fetching posts:", err);
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }
    
    try {
      const token = window.localStorage.getItem('token');
      console.log("Deleting post with ID:", postId);
      await axios.post("http://localhost:5000/deletePost", { 
        token: token,
        postId: postId 
      });
      
     
      setPosts(posts.filter(post => post._id !== postId));
      console.log("Post deleted successfully");
    } catch (err) {
      console.log("Error deleting post:", err);
      alert("Failed to delete post");
    }
  };

  const handleUpdate = (post) => {
    setEditingPost(post);
    title.current.value = post.title;
    content.current.value = post.content;
    
    // Scroll to top to show the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setPosting(true);
    
    try {
      const token = window.localStorage.getItem('token');
      const response=await axios.post("http://localhost:5000/updatePost", {
        token: token,
        postId: editingPost._id,
        title: title.current.value,
        content: content.current.value
      });
      console.log("Update response:", response.data);
      
      setPosts(posts.map((post, key) => {
        if(post._id === editingPost._id){
          return {
            ...post,
            title: title.current.value,
            content: content.current.value
          };
        }
      }));

    
      title.current.value = "";
      content.current.value = "";
      setEditingPost(null);
      console.log("Post updated successfully");
    } catch (err) {
      console.log("Error updating post:", err);
      alert("Failed to update post");
    } finally {
      setPosting(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
    title.current.value = "";
    content.current.value = "";
  };

  return (
    <div className={styles.wrapper}>
      {/* Logout Button */}
      <button className={styles.logout_btn} onClick={handleLogout}>
        Logout
      </button>

      {/* Main Body */}
      <div className={styles.body}>
        {/* Left Part - Post Form */}
        <div className={styles.left_section}>
          <div className={styles.container}>
            <div className={styles.header}>
              <h1 className={styles.heading}>
                {editingPost ? "Update Post" : "Create New Post"}
              </h1>
              <p className={styles.subheading}>
                {editingPost ? "Edit your existing post" : "Share your thoughts with the world"}
              </p>
            </div>

            <div className={styles.post_box}>
              <div className={styles.input_group}>
                <label
                  htmlFor="title"
                  className={`${styles.label} ${
                    isFocused.title ? styles.label_focused : ""
                  }`}
                >
                  TITLE
                </label>
                <input
                  type="text"
                  id="title"
                  placeholder="Enter an eye-catching title..."
                  ref={title}
                  className={styles.input}
                  onFocus={() => setIsFocused({ ...isFocused, title: true })}
                  onBlur={() => setIsFocused({ ...isFocused, title: false })}
                />
              </div>

              <div className={styles.input_group}>
                <label
                  htmlFor="content"
                  className={`${styles.label} ${
                    isFocused.content ? styles.label_focused : ""
                  }`}
                >
                  CONTENT
                </label>
                <textarea
                  id="content"
                  placeholder="Write your post here..."
                  ref={content}
                  className={styles.textarea}
                  onFocus={() => setIsFocused({ ...isFocused, content: true })}
                  onBlur={() => setIsFocused({ ...isFocused, content: false })}
                ></textarea>
              </div>

              <div className={styles.button_group}>
                <button 
                  onClick={editingPost ? handleUpdateSubmit : handleSubmit} 
                  className={styles.post_btn}
                >
                  {posting ? (
                    <>
                      <span className={styles.btn_text}>
                        {editingPost ? "Updating" : "Posting"}
                      </span>
                      <span className={styles.btn_icon}>...</span>
                    </>
                  ) : (
                    <>
                      <span className={styles.btn_text}>
                        {editingPost ? "Update" : "Publish"}
                      </span>
                      <span className={styles.btn_icon}>→</span>
                    </>
                  )}
                </button>
                
                {editingPost && (
                  <button 
                    onClick={handleCancelEdit} 
                    className={styles.cancel_btn}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.right_section}>
          <div className={styles.right_content}>
            <h2 className={styles.right_heading}>Posts</h2>
            <p className={styles.right_subheading}>
              View all your published content
            </p>

            {showPosts ? (
              loadingPosts ? (
                <p>Loading posts...</p>
              ) : (
                <div className={styles.posts_container}>
                  {posts.length > 0 ? (
                    <table className={styles.posts_table}>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Content</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {posts.map((post) => (
                          <tr key={post._id}>
                            <td className={styles.title_cell}>{post.title}</td>
                            <td className={styles.content_cell}>{post.content}</td>
                            <td className={styles.actions_cell}>
                              <button
                                className={styles.update_btn}
                                onClick={() => handleUpdate(post)}
                              >
                                Update
                              </button>
                              <button
                                className={styles.delete_btn}
                                onClick={() => handleDelete(post._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p>No posts yet.</p>
                  )}
                </div>
              )
            ) : (
              <button
                className={styles.show_posts_btn}
                onClick={handleShowPosts}
              >
                <span className={styles.show_posts_text}>Show All Posts</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;