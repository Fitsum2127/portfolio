import { useEffect, useRef, useState } from "react";
import api, { imgUrl } from "../../api";
import { applySiteMeta } from "../../siteMeta";
import { ConfirmDialog } from "../../components/admin/feedback";
const groups = [
  {
    title: "Hero",
    fields: [
      ["hero_first", "First name"],
      ["hero_last", "Last name"],
      ["hero_intro", "Intro text", "textarea"],
    ],
  },
  {
    title: "Contact info (shown in the footer)",
    fields: [
      ["phone", "Phone number (+251...)"],
      ["email", "Email"],
      ["address", "Address / City"],
      ["telegram", "Telegram link (https://t.me/username)"],
      ["whatsapp", "WhatsApp link (https://wa.me/2519xxxxxxxx)"],
      ["linkedin", "LinkedIn link"],
      ["github", "GitHub link"],
    ],
  },
];

// crop any image into a circle (PNG with transparent corners)
function toCirclePng(file, size = 256) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const ctx = c.getContext("2d");
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not read image"))), "image/png");
    };
    img.onerror = () => reject(new Error("Could not read image"));
    img.src = url;
  });
}

export default function Settings() {
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [iconMsg, setIconMsg] = useState("");
  const iconInput = useRef(null);
    const [confirmIcon, setConfirmIcon] = useState(false);

  useEffect(() => {
    api.get("/api/admin/settings").then((r) => setS(r.data));
  }, []);

  if (!s) return <p>Loading...</p>;

  const save = async (e) => {
    e.preventDefault();
    await api.put("/api/admin/settings", s);
        applySiteMeta(s);
    setMsg("Saved.");
    setTimeout(() => setMsg(""), 2500);
  };

  const uploadHero = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("image", file);
    setUploading(true);
    try {
      const r = await api.post("/api/admin/settings/hero-image", fd);
      setS({ ...s, hero_image: r.data.hero_image });
    } finally {
      setUploading(false);
    }
  };

  const uploadIcon = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIconMsg("Uploading...");
    try {
      const blob = await toCirclePng(file);
      const fd = new FormData();
      fd.append("image", blob, "favicon.png");
      const r = await api.post("/api/admin/settings/favicon", fd);
      setS({ ...s, favicon: r.data.favicon });
            applySiteMeta({ ...s, favicon: r.data.favicon });
      setIconMsg("Icon saved.");
    } catch {
      setIconMsg("Upload failed. Try another image.");
    } finally {
      if (iconInput.current) iconInput.current.value = "";
      setTimeout(() => setIconMsg(""), 3000);
    }
  };

  const removeIcon = async () => {
    await api.delete("/api/admin/settings/favicon");
    setS({ ...s, favicon: "" });
    applySiteMeta({ ...s, favicon: "" });
    setConfirmIcon(false);
    setIconMsg("Icon deleted successfully.");
    setTimeout(() => setIconMsg(""), 3000);
  };

  const input =
    "w-full bg-white/10 border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary transition";

  return (
    <form onSubmit={save} className="max-w-2xl space-y-8">
      <h1 className="font-display text-3xl font-bold">Settings</h1>

      {/* Site icon + title */}
      <div className="glass p-6 space-y-5">
        <h2 className="font-semibold">Site icon and title (browser tab and search results)</h2>

        <div className="flex flex-wrap items-center gap-5">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-white/10 border border-white/20 flex items-center justify-center text-white/40 text-xs text-center">
            {s.favicon ? <img src={imgUrl(s.favicon)} alt="" className="w-full h-full object-cover" /> : "No icon"}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-3">
              <label className="px-4 py-2 rounded-lg bg-primary text-bg text-sm font-semibold cursor-pointer hover:opacity-90">
                {s.favicon ? "Change icon" : "Add icon"}
                <input ref={iconInput} type="file" accept="image/*" onChange={uploadIcon} className="hidden" />
              </label>
              {s.favicon && (
                <button type="button" onClick={() => setConfirmIcon(true)} className="px-4 py-2 rounded-lg bg-hot/20 text-hot text-sm">
                  Delete icon
                </button>
              )}
            </div>
            <p className="text-white/50 text-xs">Any image works. It is cropped into a circle automatically.</p>
            {iconMsg && <p className="text-accent text-xs">{iconMsg}</p>}
          </div>
        </div>

        <label className="block text-sm text-white/70">
          Site title
          <input
            className={input + " mt-1"}
            value={s.site_title || ""}
            onChange={(e) => setS({ ...s, site_title: e.target.value })}
            placeholder="Fitsum Erbaye | Portfolio"
          />
        </label>

        {/* mini browser tab preview */}
        <div>
          <p className="text-xs text-white/50 mb-2">Preview</p>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-t-lg px-3 py-2 max-w-full">
            <span className="w-4 h-4 rounded-full overflow-hidden bg-white/20 shrink-0">
              {s.favicon && <img src={imgUrl(s.favicon)} alt="" className="w-full h-full object-cover" />}
            </span>
            <span className="text-xs truncate">{s.site_title || "Fitsum Erbaye | Portfolio"}</span>
          </div>
        </div>
      </div>

      {/* Hero image */}
      <div className="glass p-6">
        <h2 className="font-semibold mb-4">Hero image</h2>
        <div className="flex items-center gap-5">
          <div className="w-28 h-28 rounded-full overflow-hidden bg-white/10 border border-white/20">
            {s.hero_image && <img src={imgUrl(s.hero_image)} alt="" className="w-full h-full object-cover" />}
          </div>
          <label className="text-sm text-white/70">
            {uploading ? "Uploading..." : "Choose a new photo (saved right away)"}
            <input type="file" accept="image/*" onChange={uploadHero} className="block mt-2 text-sm" />
          </label>
        </div>
      </div>

      {groups.map((g) => (
        <div key={g.title} className="glass p-6 space-y-4">
          <h2 className="font-semibold">{g.title}</h2>
          {g.fields.map(([key, label, type]) => (
            <label key={key} className="block text-sm text-white/70">
              {label}
              {type === "textarea" ? (
                <textarea rows="3" className={input + " mt-1"} value={s[key] || ""} onChange={(e) => setS({ ...s, [key]: e.target.value })} />
              ) : (
                <input className={input + " mt-1"} value={s[key] || ""} onChange={(e) => setS({ ...s, [key]: e.target.value })} />
              )}
            </label>
          ))}
        </div>
      ))}

      <div className="flex items-center gap-4">
        <button className="px-6 py-2.5 rounded-lg bg-primary text-bg font-semibold">Save settings</button>
        {msg && <span className="text-accent text-sm">{msg}</span>}
      </div>

            <ConfirmDialog
        open={confirmIcon}
        title="Delete the site icon?"
        text="The browser tab will go back to the default icon."
        onConfirm={removeIcon}
        onCancel={() => setConfirmIcon(false)}
      />
    </form>
  );
}