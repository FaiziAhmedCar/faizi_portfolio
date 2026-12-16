"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const EMPTY_PROJECT = {
  title: "",
  desc: "",
  subdesc: "",
  href: "",
  texture: "",
  logo: "",
  spotlight: "",
  tagsText: "",
};

const EMPTY_EXPERIENCE = {
  name: "",
  pos: "",
  duration: "",
  title: "",
  icon: "",
  animation: "idle",
};

const EMPTY_REVIEW = {
  name: "",
  position: "",
  img: "",
  review: "",
};

function MediaPreview({ url, type = "image", label }) {
  if (!url) return null;
  return (
    <div className="rounded-lg border border-black-300 bg-black-100 p-2">
      {label && <p className="text-[11px] text-white-500 mb-1.5">{label}</p>}
      {type === "video" ? (
        <video
          src={url}
          controls
          muted
          playsInline
          className="w-full max-h-44 rounded object-contain bg-black"
        />
      ) : (
        <img
          src={url}
          alt={label || "Preview"}
          className="max-h-24 max-w-full rounded object-contain bg-black/40"
        />
      )}
    </div>
  );
}

function CloudifyUploadButton({ onUploaded, accept = "image/*,video/*" }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      if (data.url) onUploaded(data.url);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <label className="cursor-pointer shrink-0 px-3 py-2 rounded-md bg-black-300 border border-black-500 text-xs text-white hover:bg-black-500 transition-colors">
      {uploading ? "Uploading..." : "Upload to Cloudify"}
      <input type="file" accept={accept} onChange={handleFile} className="hidden" />
    </label>
  );
}

export default function AdminDashboard({ initialUser = null }) {
  const [authState, setAuthState] = useState({ loading: false, user: initialUser });
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("projects");

  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [messages, setMessages] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");

  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);

  const [editingExp, setEditingExp] = useState(null);
  const [expForm, setExpForm] = useState(EMPTY_EXPERIENCE);

  const [editingReview, setEditingReview] = useState(null);
  const [reviewForm, setReviewForm] = useState(EMPTY_REVIEW);

  const loadAllData = useCallback(async () => {
    const [pRes, eRes, rRes, mRes] = await Promise.all([
      fetch("/api/admin/projects"),
      fetch("/api/admin/experiences"),
      fetch("/api/admin/reviews"),
      fetch("/api/contact"),
    ]);
    if (pRes.ok) setProjects((await pRes.json()).items || []);
    if (eRes.ok) setExperiences((await eRes.json()).items || []);
    if (rRes.ok) setReviews((await rRes.json()).items || []);
    if (mRes.ok) setMessages((await mRes.json()).messages || []);
  }, []);

  useEffect(() => {
    if (authState.user) {
      loadAllData();
    }
  }, [authState.user, loadAllData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Invalid credentials");
      return;
    }
    setAuthState({ loading: false, user: data.user });
    await loadAllData();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthState({ loading: false, user: null });
  };

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3000);
  };

  const saveProject = async (e) => {
    e.preventDefault();
    const tags = projectForm.tagsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const [name, path] = line.split("|").map((s) => s.trim());
        return { id: idx + 1, name: name || "Tech", path: path || "" };
      });

    const payload = {
      ...(editingProject ? { _id: editingProject } : {}),
      title: projectForm.title,
      desc: projectForm.desc,
      subdesc: projectForm.subdesc,
      href: projectForm.href,
      texture: projectForm.texture,
      logo: projectForm.logo,
      spotlight: projectForm.spotlight,
      logoStyle: {
        backgroundColor: "#13202F",
        border: "0.2px solid #17293E",
        boxShadow: "0px 0px 60px 0px #2F6DB54D",
      },
      tags,
    };

    const res = await fetch("/api/admin/projects", {
      method: editingProject ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingProject(null);
      setProjectForm(EMPTY_PROJECT);
      await loadAllData();
      flash("Project saved.");
    }
  };

  const saveExperience = async (e) => {
    e.preventDefault();
    const payload = {
      ...(editingExp ? { _id: editingExp } : {}),
      ...expForm,
    };
    const res = await fetch("/api/admin/experiences", {
      method: editingExp ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingExp(null);
      setExpForm(EMPTY_EXPERIENCE);
      await loadAllData();
      flash("Experience saved.");
    }
  };

  const saveReview = async (e) => {
    e.preventDefault();
    const payload = {
      ...(editingReview ? { _id: editingReview } : {}),
      ...reviewForm,
    };
    const res = await fetch("/api/admin/reviews", {
      method: editingReview ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingReview(null);
      setReviewForm(EMPTY_REVIEW);
      await loadAllData();
      flash("Review saved.");
    }
  };

  const deleteItem = async (endpoint, id) => {
    if (!confirm("Delete this item?")) return;
    const res = await fetch(`${endpoint}?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
      flash("Deleted.");
    }
  };

  if (!authState.user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-black-200 border border-black-300 rounded-xl p-8">
          <h1 className="text-2xl font-bold text-white mb-2">Admin Login</h1>
          <p className="text-sm text-white-600 mb-6">
            Sign in to manage portfolio projects, experience, reviews, and messages.
          </p>
          {loginError && (
            <div className="mb-4 p-3 rounded-md bg-red-950/60 border border-red-800 text-red-200 text-sm">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
            <label className="block space-y-2">
              <span className="field-label">Email</span>
              <input
                type="email"
                name="admin_email"
                autoComplete="off"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="field-input"
                placeholder="Enter email"
              />
            </label>
            <label className="block space-y-2">
              <span className="field-label">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="admin_password"
                  autoComplete="new-password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="field-input pr-16"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white-600 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            <button type="submit" className="field-btn w-full mt-2">
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-white-600 hover:text-white">
              ← Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-5 py-10 text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black-300">
        <div>
          <h1 className="text-3xl font-bold">Portfolio Admin</h1>
          <p className="text-sm text-white-600">Signed in as {authState.user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="px-4 py-2 rounded-md bg-black-200 border border-black-300 text-sm hover:bg-black-300"
          >
            View Site
          </Link>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-md bg-red-950/60 border border-red-800 text-sm text-red-200 hover:bg-red-900/60"
          >
            Logout
          </button>
        </div>
      </header>

      {statusMsg && (
        <div className="mt-4 p-3 rounded-md bg-emerald-950/60 border border-emerald-700 text-emerald-200 text-sm">
          {statusMsg}
        </div>
      )}

      <nav className="flex flex-wrap gap-2 my-6">
        {[
          { key: "projects", label: `Projects (${projects.length})` },
          { key: "experiences", label: `Experience (${experiences.length})` },
          { key: "reviews", label: `Reviews (${reviews.length})` },
          { key: "messages", label: `Messages (${messages.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${
              activeTab === tab.key
                ? "bg-white text-black border-white"
                : "bg-black-200 text-white-600 border-black-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === "projects" && (
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={saveProject} className="bg-black-200 border border-black-300 rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">
              {editingProject ? "Edit Project" : "Add Project"}
            </h2>
            <input
              required
              placeholder="Title"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              className="field-input"
            />
            <textarea
              required
              rows={3}
              placeholder="Short description"
              value={projectForm.desc}
              onChange={(e) => setProjectForm({ ...projectForm, desc: e.target.value })}
              className="field-input"
            />
            <textarea
              rows={3}
              placeholder="Sub-description"
              value={projectForm.subdesc}
              onChange={(e) => setProjectForm({ ...projectForm, subdesc: e.target.value })}
              className="field-input"
            />
            <input
              placeholder="Live site URL"
              value={projectForm.href}
              onChange={(e) => setProjectForm({ ...projectForm, href: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-2 items-center">
              <input
                placeholder="Demo video URL (Cloudify)"
                value={projectForm.texture}
                onChange={(e) => setProjectForm({ ...projectForm, texture: e.target.value })}
                className="field-input"
              />
              <CloudifyUploadButton
                accept="video/*"
                onUploaded={(url) => setProjectForm((p) => ({ ...p, texture: url }))}
              />
            </div>
            <MediaPreview url={projectForm.texture} type="video" label="Demo Video Preview" />
            <div className="flex gap-2 items-center">
              <input
                placeholder="Logo URL (Cloudify)"
                value={projectForm.logo}
                onChange={(e) => setProjectForm({ ...projectForm, logo: e.target.value })}
                className="field-input"
              />
              <CloudifyUploadButton
                accept="image/*"
                onUploaded={(url) => setProjectForm((p) => ({ ...p, logo: url }))}
              />
            </div>
            <MediaPreview url={projectForm.logo} type="image" label="Logo Preview" />
            <div className="flex gap-2 items-center">
              <input
                placeholder="Spotlight image URL (Cloudify)"
                value={projectForm.spotlight}
                onChange={(e) => setProjectForm({ ...projectForm, spotlight: e.target.value })}
                className="field-input"
              />
              <CloudifyUploadButton
                accept="image/*"
                onUploaded={(url) => setProjectForm((p) => ({ ...p, spotlight: url }))}
              />
            </div>
            <MediaPreview url={projectForm.spotlight} type="image" label="Spotlight Preview" />
            <textarea
              rows={3}
              placeholder="Tags (one per line: Name | IconURL)"
              value={projectForm.tagsText}
              onChange={(e) => setProjectForm({ ...projectForm, tagsText: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-3">
              <button type="submit" className="field-btn">
                {editingProject ? "Update Project" : "Create Project"}
              </button>
              {editingProject && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(null);
                    setProjectForm(EMPTY_PROJECT);
                  }}
                  className="px-4 py-2 rounded-md bg-black-300 text-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            {projects.map((p) => (
              <div
                key={p._id}
                className="bg-black-200 border border-black-300 rounded-xl p-5 flex flex-col gap-2"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    {p.logo && (
                      <img
                        src={p.logo}
                        alt={p.title}
                        className="w-10 h-10 rounded-md object-contain bg-black-300 p-1 shrink-0"
                      />
                    )}
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingProject(p._id);
                        setProjectForm({
                          title: p.title || "",
                          desc: p.desc || "",
                          subdesc: p.subdesc || "",
                          href: p.href || "",
                          texture: p.texture || "",
                          logo: p.logo || "",
                          spotlight: p.spotlight || "",
                          tagsText: (p.tags || [])
                            .map((t) => `${t.name} | ${t.path}`)
                            .join("\n"),
                        });
                      }}
                      className="px-3 py-1 rounded bg-black-300 text-xs hover:bg-black-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteItem("/api/admin/projects", p._id)}
                      className="px-3 py-1 rounded bg-red-950/60 border border-red-800 text-xs text-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-white-600 line-clamp-2">{p.desc}</p>
                {(p.texture || p.spotlight) && (
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {p.spotlight && (
                      <img
                        src={p.spotlight}
                        alt={`${p.title} spotlight`}
                        className="w-full h-24 rounded-md object-cover bg-black-300"
                      />
                    )}
                    {p.texture && (
                      <video
                        src={p.texture}
                        muted
                        playsInline
                        controls
                        className="w-full h-24 rounded-md object-cover bg-black"
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "experiences" && (
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={saveExperience} className="bg-black-200 border border-black-300 rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">
              {editingExp ? "Edit Experience" : "Add Experience"}
            </h2>
            <input
              required
              placeholder="Company Name"
              value={expForm.name}
              onChange={(e) => setExpForm({ ...expForm, name: e.target.value })}
              className="field-input"
            />
            <input
              required
              placeholder="Role / Position"
              value={expForm.pos}
              onChange={(e) => setExpForm({ ...expForm, pos: e.target.value })}
              className="field-input"
            />
            <input
              required
              placeholder="Duration (e.g. 2024 - 2025)"
              value={expForm.duration}
              onChange={(e) => setExpForm({ ...expForm, duration: e.target.value })}
              className="field-input"
            />
            <textarea
              required
              rows={4}
              placeholder="Description"
              value={expForm.title}
              onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-2 items-center">
              <input
                placeholder="Company Icon URL (Cloudify)"
                value={expForm.icon}
                onChange={(e) => setExpForm({ ...expForm, icon: e.target.value })}
                className="field-input"
              />
              <CloudifyUploadButton
                accept="image/*"
                onUploaded={(url) => setExpForm((x) => ({ ...x, icon: url }))}
              />
            </div>
            <MediaPreview url={expForm.icon} type="image" label="Company Icon Preview" />
            <input
              placeholder="Animation (idle, walk, robot, run)"
              value={expForm.animation}
              onChange={(e) => setExpForm({ ...expForm, animation: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-3">
              <button type="submit" className="field-btn">
                {editingExp ? "Update Experience" : "Create Experience"}
              </button>
              {editingExp && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingExp(null);
                    setExpForm(EMPTY_EXPERIENCE);
                  }}
                  className="px-4 py-2 rounded-md bg-black-300 text-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp._id}
                className="bg-black-200 border border-black-300 rounded-xl p-5 flex flex-col gap-2"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    {exp.icon && (
                      <img
                        src={exp.icon}
                        alt={exp.name}
                        className="w-10 h-10 rounded-lg object-contain bg-black-300 p-1 shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">{exp.name}</h3>
                      <p className="text-xs text-white-500">
                        {exp.pos} ({exp.duration})
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingExp(exp._id);
                        setExpForm({
                          name: exp.name || "",
                          pos: exp.pos || "",
                          duration: exp.duration || "",
                          title: exp.title || "",
                          icon: exp.icon || "",
                          animation: exp.animation || "idle",
                        });
                      }}
                      className="px-3 py-1 rounded bg-black-300 text-xs hover:bg-black-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteItem("/api/admin/experiences", exp._id)}
                      className="px-3 py-1 rounded bg-red-950/60 border border-red-800 text-xs text-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-white-600 line-clamp-2">{exp.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={saveReview} className="bg-black-200 border border-black-300 rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">
              {editingReview ? "Edit Review" : "Add Review"}
            </h2>
            <input
              required
              placeholder="Client Name"
              value={reviewForm.name}
              onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
              className="field-input"
            />
            <input
              required
              placeholder="Position / Company"
              value={reviewForm.position}
              onChange={(e) => setReviewForm({ ...reviewForm, position: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-2 items-center">
              <input
                placeholder="Avatar URL (Cloudify)"
                value={reviewForm.img}
                onChange={(e) => setReviewForm({ ...reviewForm, img: e.target.value })}
                className="field-input"
              />
              <CloudifyUploadButton
                accept="image/*"
                onUploaded={(url) => setReviewForm((r) => ({ ...r, img: url }))}
              />
            </div>
            <MediaPreview url={reviewForm.img} type="image" label="Avatar Preview" />
            <textarea
              required
              rows={4}
              placeholder="Review text"
              value={reviewForm.review}
              onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
              className="field-input"
            />
            <div className="flex gap-3">
              <button type="submit" className="field-btn">
                {editingReview ? "Update Review" : "Create Review"}
              </button>
              {editingReview && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingReview(null);
                    setReviewForm(EMPTY_REVIEW);
                  }}
                  className="px-4 py-2 rounded-md bg-black-300 text-sm"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="bg-black-200 border border-black-300 rounded-xl p-5 flex flex-col gap-2"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    {rev.img && (
                      <img
                        src={rev.img}
                        alt={rev.name}
                        className="w-10 h-10 rounded-full object-cover bg-black-300 shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">{rev.name}</h3>
                      <p className="text-xs text-white-500">{rev.position}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setEditingReview(rev._id);
                        setReviewForm({
                          name: rev.name || "",
                          position: rev.position || "",
                          img: rev.img || "",
                          review: rev.review || "",
                        });
                      }}
                      className="px-3 py-1 rounded bg-black-300 text-xs hover:bg-black-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteItem("/api/admin/reviews", rev._id)}
                      className="px-3 py-1 rounded bg-red-950/60 border border-red-800 text-xs text-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-white-600 line-clamp-2">{rev.review}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "messages" && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="bg-black-200 border border-black-300 rounded-xl p-8 text-center text-white-600">
              No contact messages yet.
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg._id}
                className="bg-black-200 border border-black-300 rounded-xl p-5 flex justify-between items-start gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{msg.name}</span>
                    <span className="text-xs text-white-500">&lt;{msg.email}&gt;</span>
                  </div>
                  <p className="text-sm text-white-600 whitespace-pre-wrap">{msg.message}</p>
                  {msg.createdAt && (
                    <p className="text-xs text-white-500">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => deleteItem("/api/contact", msg._id)}
                  className="px-3 py-1 rounded bg-red-950/60 border border-red-800 text-xs text-red-200 shrink-0"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
