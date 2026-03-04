import { useState } from "react";

export default function Exercise9() {
  const [tab, setTab] = useState("home");

  return (
    <>
      <div>
        <div className="flex gap-2">
            <button onClick={() => setTab("home")} className={tab === "home" ? "bg-emerald-400" : "bg-emerald-800"}>Home</button>
            <button onClick={() => setTab("about")} className={tab === "about" ? "bg-emerald-400" : "bg-emerald-800"}>About</button>
            <button onClick={() => setTab("contact")} className={tab === "contact" ? "bg-emerald-400" : "bg-emerald-800"}>Contact</button>
        </div>
        <div>
            {tab === "home" && <p>This is Home content</p>}
            {tab === "about" && <p>This is About content</p>}
            {tab === "contact" && <p>This is Contact content</p>}
        </div>
      </div>
    </>
  );
}
