"use client";
import { useState } from "react";

export function InfoStrip() {
  return (
    <div style={{ backgroundColor:"#c94b0a", padding:"0.85rem 2rem", display:"flex", alignItems:"center", justifyContent:"center", gap:"2rem", flexWrap:"wrap" }}>
      {["🔥 Open Daily 11am – 10pm","📍 123 Grill Lane, Melbourne","⭐ Best Chicken 2023 & 2024","📞 (03) 9123 4567"].map((t,i) => (
        <span key={i} style={{ fontSize:"0.72rem", letterSpacing:"0.12em", textTransform:"uppercase", fontWeight:500, color:"white", whiteSpace:"nowrap" }}>{t}</span>
      ))}
    </div>
  );
}

export function Specials() {
  return (
    <section id="specials" style={{ backgroundColor:"#1a1208", padding:"6rem 2rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <p style={{ fontSize:"0.68rem", letterSpacing:"0.25em", textTransform:"uppercase", color:"#d4a84b", textAlign:"center", marginBottom:"0.5rem" }}>This Week</p>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700, color:"#fdf8f3", textAlign:"center", marginBottom:"3rem" }}>Chef's Specials</h2>
        <div className="specials-grid">
          {[
            { e:"🍗", t:"The Full Bird", d:"Our signature whole charcoal chicken, brined for 12 hours in our secret herb mix, then slow-roasted over hardwood coals until the skin is dark, crackled, and impossibly crisp. Served with roasted garlic, seasonal greens, and house-made gravy.", p:"$42", n:"feeds 2" },
            { e:"🌽", t:"Charred Corn Elote", d:"Fire-roasted corn, cotija cheese, our smoky chili butter. A side worth ordering twice.", p:"$9", n:"" },
          ].map(s => (
            <div key={s.t} style={{ backgroundColor:"#1a1007", padding:"2.5rem", borderLeft:"3px solid #c94b0a" }}>
              <div style={{ fontSize:"2.5rem", marginBottom:"1rem" }}>{s.e}</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.6rem", fontWeight:700, color:"#fdf8f3", marginBottom:"0.8rem" }}>{s.t}</h3>
              <p style={{ color:"#9e9289", fontSize:"0.88rem", lineHeight:1.8, marginBottom:"1.5rem" }}>{s.d}</p>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.8rem", fontWeight:700, color:"#e8702a" }}>
                {s.p} {s.n && <span style={{ fontSize:"0.82rem", color:"#9e9289", fontFamily:"'DM Sans',sans-serif", fontWeight:300, marginLeft:"0.4rem" }}>{s.n}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const r = [
    { t:"The best charcoal chicken I've ever had. The skin is unreal — dark, crispy, smoky. I drive 40 minutes just to come here.", a:"Sarah K., Melbourne" },
    { t:"Went for lunch on a whim, stayed for two hours. Everything from the chicken to the sides is executed with real care.", a:"James T., Fitzroy" },
    { t:"My family's favourite Sunday spot. The kids love the junior meals, we love the wine list. Perfect every single time.", a:"Mei L., Richmond" },
  ];
  return (
    <section style={{ backgroundColor:"#0d0804", padding:"6rem 2rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <p style={{ fontSize:"0.68rem", letterSpacing:"0.25em", textTransform:"uppercase", color:"#d4a84b", textAlign:"center", marginBottom:"0.5rem" }}>What People Say</p>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,4vw,3rem)", fontWeight:700, color:"#fdf8f3", textAlign:"center", marginBottom:"3rem" }}>Loved by Locals</h2>
        <div className="reviews-grid">
          {r.map(x => (
            <div key={x.a} style={{ backgroundColor:"#15100a", padding:"2.5rem" }}>
              <div style={{ color:"#d4a84b", marginBottom:"1.2rem" }}>★★★★★</div>
              <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:"italic", fontSize:"0.98rem", color:"#f5efe6", lineHeight:1.8, marginBottom:"1.5rem" }}>"{x.t}"</p>
              <p style={{ fontSize:"0.78rem", letterSpacing:"0.08em", textTransform:"uppercase", color:"#9e9289" }}>— {x.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reservation() {
  const [f, setF] = useState({ name:"", date:"", guests:"" });
  const [done, setDone] = useState(false);

  return (
    <section id="reserve" style={{ backgroundColor:"#c94b0a", padding:"6rem 2rem", textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", fontFamily:"'Playfair Display',serif", fontSize:"clamp(4rem,18vw,16rem)", fontWeight:900, color:"rgba(255,255,255,0.04)", whiteSpace:"nowrap", pointerEvents:"none", userSelect:"none" }}>RESERVE</div>
      <div style={{ position:"relative" }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,5vw,4rem)", fontWeight:900, color:"white", marginBottom:"1rem" }}>Reserve Your Table</h2>
        <p style={{ fontSize:"1rem", color:"rgba(255,255,255,0.75)", marginBottom:"2.5rem" }}>Call us, walk in, or book below — we'll have a fire ready.</p>
        {done ? (
          <div style={{ backgroundColor:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)", borderRadius:4, padding:"2rem 3rem", display:"inline-block", color:"white" }}>
            <div style={{ fontSize:"2rem", marginBottom:"0.5rem" }}>🔥</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.3rem", marginBottom:"0.3rem" }}>See you soon, {f.name}!</div>
            <div style={{ opacity:0.8, fontSize:"0.9rem" }}>Booking for {f.date} · {f.guests} guest{Number(f.guests)>1?"s":""}</div>
          </div>
        ) : (
          <>
            <div className="res-form">
              <input className="res-input" type="text" placeholder="Your name" value={f.name} onChange={e => setF({...f,name:e.target.value})} />
              <input className="res-input" type="date" value={f.date} onChange={e => setF({...f,date:e.target.value})} />
              <input className="res-input" type="number" placeholder="Guests" min="1" max="20" value={f.guests} onChange={e => setF({...f,guests:e.target.value})} style={{ maxWidth:110 }} />
              <button onClick={() => { if(!f.name||!f.date||!f.guests){alert("Please fill in all fields.");return;} setDone(true); }} style={{ padding:"1rem 1.8rem", backgroundColor:"#1a1208", color:"#d4a84b", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:"0.85rem", fontWeight:500, letterSpacing:"0.08em", textTransform:"uppercase", whiteSpace:"nowrap" }}>
                Book Now
              </button>
            </div>
            <p style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.55)", marginTop:"1.2rem", position:"relative" }}>Or call: <strong style={{ color:"white" }}>(03) 9123 4567</strong></p>
          </>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ backgroundColor:"#0a0602", padding:"4rem 2rem 2rem", borderTop:"1px solid rgba(212,168,75,0.1)" }}>
      <div className="footer-grid">
        <div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.3rem", fontWeight:700, color:"#d4a84b", marginBottom:"1rem" }}>Charcoal <span style={{ color:"#e8702a" }}>Chicken</span></div>
          <p style={{ color:"#9e9289", fontSize:"0.85rem", lineHeight:1.8 }}>Real fire. Real flavour. A restaurant built on patience and the belief that great food never needs shortcuts.</p>
        </div>
        {[
          { title:"Navigate", items:["Our Story","Menu","Specials","Catering","Gift Cards"] },
          { title:"Hours", items:["Mon – Fri: 11am – 10pm","Sat: 10am – 11pm","Sun: 10am – 9pm"] },
          { title:"Find Us", items:["123 Grill Lane","Melbourne VIC 3000","(03) 9123 4567","hello@charcoalchicken.com.au"] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ fontSize:"0.68rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#d4a84b", marginBottom:"1.2rem" }}>{col.title}</h4>
            <ul style={{ listStyle:"none" }}>
              {col.items.map(i => <li key={i} style={{ color:"#9e9289", fontSize:"0.85rem", marginBottom:"0.6rem" }}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth:1200, margin:"0 auto", paddingTop:"2rem", borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:"0.5rem", fontSize:"0.75rem", color:"#9e9289" }}>
        <span>© {new Date().getFullYear()} Charcoal Chicken. All rights reserved.</span>
        <span>Built with Next.js + Supabase</span>
      </div>
    </footer>
  );
}
