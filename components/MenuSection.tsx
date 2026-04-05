"use client";
import { useEffect, useState } from "react";
import { supabase, type MenuItem } from "@/lib/supabase";

const CATS = ["all","signature","sides","drinks","desserts"] as const;

export default function MenuSection() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("menu_items").select("*").eq("available",true)
      .order("category").order("created_at")
      .then(({ data }) => { if (data) setItems(data); setLoading(false); });
  }, []);

  const list = filter === "all" ? items : items.filter(i => i.category === filter);

  return (
    <section id="menu" style={{ backgroundColor:"#120c04", padding:"5rem 1.5rem" }}>
      {/* Header */}
      <div style={{ textAlign:"center", maxWidth:560, margin:"0 auto 2.5rem" }}>
        <p style={{ fontSize:"0.68rem", letterSpacing:"0.25em", textTransform:"uppercase", color:"#d4a84b", marginBottom:"0.8rem" }}>What We Serve</p>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,5vw,3rem)", fontWeight:700, color:"#fdf8f3", marginBottom:"0.8rem" }}>The Menu</h2>
        <p style={{ color:"#9e9289", fontSize:"0.9rem", lineHeight:1.7 }}>Everything cooked to order. No heat lamps, no shortcuts.</p>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:"0.5rem", marginBottom:"2.5rem" }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ padding:"0.55rem 1.1rem", backgroundColor: filter===c ? "#c94b0a" : "transparent", border:"1px solid rgba(212,168,75,0.3)", color: filter===c ? "#fff" : "#9e9289", cursor:"pointer", fontSize:"0.78rem", letterSpacing:"0.08em", textTransform:"capitalize", fontFamily:"'DM Sans',sans-serif", borderRadius:2, transition:"all 0.15s" }}>
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <p style={{ textAlign:"center", color:"#9e9289", padding:"3rem" }}>Loading menu...</p>
      ) : list.length === 0 ? (
        <p style={{ textAlign:"center", color:"#9e9289", padding:"3rem" }}>No items here yet.</p>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"1.2rem", maxWidth:1200, margin:"0 auto" }}>
          {list.map(item => (
            <div key={item.id} style={{ backgroundColor:"#1a1007", border:"1px solid rgba(212,168,75,0.12)", borderRadius:6, overflow:"hidden", display:"flex", flexDirection:"column" }}>
              {/* Image box — fixed height always */}
              <div className="menu-card-img" style={{ width:"100%", height:190, backgroundColor:"#231508", flexShrink:0, position:"relative", overflow:"hidden" }}>
                {item.image_url
                  ? <img src={item.image_url} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
                  : <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <span style={{ fontSize:"3rem" }}>🍽️</span>
                    </div>
                }
                {item.tag && (
                  <span style={{ position:"absolute", top:10, right:10, backgroundColor:"#c94b0a", color:"#fff", fontSize:"0.6rem", letterSpacing:"0.1em", textTransform:"uppercase", padding:"0.2rem 0.55rem", borderRadius:2 }}>
                    {item.tag}
                  </span>
                )}
              </div>
              {/* Content */}
              <div className="menu-card-body" style={{ padding:"1.2rem 1.3rem", flex:1, display:"flex", flexDirection:"column" }}>
                <h3 className="menu-card-name" style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.05rem", fontWeight:700, color:"#fdf8f3", margin:"0 0 0.45rem" }}>{item.name}</h3>
                <p className="menu-card-desc" style={{ fontSize:"0.8rem", color:"#9e9289", lineHeight:1.65, flex:1, margin:"0 0 1rem" }}>{item.description}</p>
                <p className="menu-card-price" style={{ fontSize:"1.05rem", fontWeight:600, color:"#d4a84b", margin:0 }}>${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
