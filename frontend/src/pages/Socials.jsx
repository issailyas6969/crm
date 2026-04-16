import { useState } from "react";

// ── FAKE DATA ──────────────────────────────────────────
const clients = [
  {
    username: "Tom",
    full_name: "Tommy",
    followers: 1200,
    following: 300,
    profile_pic: "https://i.pravatar.cc/150?img=3",
    posts: [
      { image: "https://picsum.photos/300?1", likes: 120, comments: 10 },
      { image: "https://picsum.photos/300?2", likes: 90, comments: 5 },
      { image: "https://picsum.photos/300?3", likes: 150, comments: 20 },
    ],
  },
  {
    username: "LifeWithSarah",
    full_name: "Sarah",
    followers: 8500,
    following: 200,
    profile_pic: "https://i.pravatar.cc/150?img=5",
    posts: [
      { image: "https://picsum.photos/300?4", likes: 500, comments: 40 },
      { image: "https://picsum.photos/300?5", likes: 620, comments: 55 },
      { image: "https://picsum.photos/300?6", likes: 700, comments: 60 },
    ],
  },
  {
    username: "travelwithme",
    full_name: "MAX",
    followers: 15200,
    following: 500,
    profile_pic: "https://i.pravatar.cc/150?img=8",
    posts: [
      { image: "https://picsum.photos/300?7", likes: 1200, comments: 80 },
      { image: "https://picsum.photos/300?8", likes: 980, comments: 70 },
      { image: "https://picsum.photos/300?9", likes: 1500, comments: 120 },
    ],
  },
];

// ── HELPERS ───────────────────────────────────────────
const fmt = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n;
};

const pct = (a, b) => ((a / b) * 100).toFixed(2) + "%";

// ── STAT CARD ─────────────────────────────────────────
function StatCard({ label, value }) {
  return (
    <div style={{
      background: "#1a1d23",
      border: "1px solid #2a2d35",
      borderRadius: 10,
      padding: 16
    }}>
      <div style={{ fontSize: 12, color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

// ── POST CARD ─────────────────────────────────────────
function PostCard({ post, followers }) {
  const eng = pct(post.likes + post.comments, followers);

  return (
    <div style={{
      border: "1px solid #2a2d35",
      borderRadius: 10,
      overflow: "hidden",
      background: "#1a1d23"
    }}>
      <img
        src={post.image}
        alt=""
        style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover" }}
      />
      <div style={{ padding: 10, fontSize: 12 }}>
        ❤ {fmt(post.likes)} &nbsp; 💬 {fmt(post.comments)}
        <div style={{ color: "#e1306c" }}>{eng} eng</div>
      </div>
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────
export default function Socials() {
  const [selected, setSelected] = useState(clients[0]);

  const followers = selected.followers;
  const totalLikes = selected.posts.reduce((s, p) => s + p.likes, 0);
  const totalComments = selected.posts.reduce((s, p) => s + p.comments, 0);

  const avgEng =
    ((totalLikes + totalComments) / selected.posts.length / followers * 100).toFixed(2) + "%";

  return (
    <div style={{
      padding: 30,
      background: "#0f1117",
      color: "#fff",
      minHeight: "100vh"
    }}>
      <h2>📸 Social Analytics (Demo)</h2>

      {/* CLIENT SELECT */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {clients.map(c => (
          <button
            key={c.username}
            onClick={() => setSelected(c)}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              border: "1px solid #2a2d35",
              background: selected.username === c.username ? "#e1306c" : "#1a1d23",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            @{c.username}
          </button>
        ))}
      </div>

      {/* PROFILE */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <img
          src={selected.profile_pic}
          alt=""
          style={{ width: 60, height: 60, borderRadius: "50%" }}
        />
        <h3>
          {selected.full_name}{" "}
          <span style={{ color: "#e1306c" }}>@{selected.username}</span>
        </h3>
      </div>

      {/* STATS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 10,
        marginBottom: 20
      }}>
        <StatCard label="Followers" value={fmt(followers)} />
        <StatCard label="Following" value={fmt(selected.following)} />
        <StatCard label="Posts" value={selected.posts.length} />
        <StatCard label="Avg Engagement" value={avgEng} />
      </div>

      {/* POSTS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))",
        gap: 10
      }}>
        {selected.posts.map((p, i) => (
          <PostCard key={i} post={p} followers={followers} />
        ))}
      </div>
    </div>
  );
}