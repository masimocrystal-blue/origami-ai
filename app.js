(() => {
  "use strict";
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const photos = all(".sample");
  const modal = one("#viewer");
  const pdf = Object.fromEntries(["ja", "en", "en-letter"].map(lang => {
    const name = "Blossom-01-" + lang + ".pdf";
    const content = document.getElementById("pdf-" + lang);
    let url = one(`[data-pdf="${lang}"]`)?.getAttribute("href") || "diagrams/" + name;
    if (content) {
      const bytes = Uint8Array.from(atob(content.textContent.trim()), c => c.charCodeAt(0));
      url = URL.createObjectURL(new Blob([bytes], {type: "application/pdf"}));
    }
    return [lang, {url, name}];
  }));
  all("[data-pdf]").forEach(link => { link.href=pdf[link.dataset.pdf].url; });
  one(".letter").addEventListener("click",()=>{ one(".guide details").open=true; });
  const entries = (window.origamiEditions || []).filter(item => item.ready && item.href && item.photo);
  entries.forEach(item => {
    const a = document.createElement("a");
    const image = document.createElement("img");
    image.src=item.photo;
    image.loading="lazy";
    image.alt="";
    a.append(image);
    ["ja","en"].forEach(lang=>{
      const title=document.createElement("span");
      title.lang=lang;title.className="t-"+lang;
      title.textContent=item[lang];
      a.append(title);
    });
    one(".edition-list").append(a);
  });
  one("#editions").hidden=!entries.length;
  const labels = all("[data-en]").map(el => [el,el.getAttribute("aria-label"),el.dataset.en]);
  const originalAlt = photos.map(img => img.alt);
  function displayLanguage(language) {
    const en = language === "en";
    root.lang = language;
    document.title = en ? "Blossom — Origami × AI" : "Blossom — ユニット折り紙 | Origami × AI";
    all("[data-lang]").forEach(btn => btn.setAttribute("aria-pressed",String(btn.dataset.lang===language)));
    labels.forEach(([el,jaText,enText]) => el.setAttribute("aria-label",en ? enText : jaText));
    all(".file-link").forEach(a => {
      a.href = pdf[language].url;
      if(a.hasAttribute("download")) a.download = pdf[language].name;
    });
    all(".edition-list a").forEach((a,i)=>{
      const url=new URL(entries[i].href,location.href);
      if(en) url.searchParams.set("lang","en");
      a.href=url.href;
    });
    photos.forEach((img,i) => { img.alt = en ? img.dataset.alt : originalAlt[i]; });
    all(".swatch input").forEach((el,i) => el.setAttribute("aria-label", en ? "Color of band " + (i+1) : "帯" + (i+1) + "の色"));
  }
  all("[data-lang]").forEach(btn => btn.addEventListener("click", () => {
    displayLanguage(btn.dataset.lang);
    const url = new URL(location.href);
    if(root.lang==="en") url.searchParams.set("lang","en");
    else url.searchParams.delete("lang");
    try { history.replaceState(null, "", url); } catch { /* File viewers can restrict local URL changes. */ }
  }));
  all(".picture").forEach(button => button.addEventListener("click", () => {
    const img = button.querySelector("img");
    const large = one("#viewer img");
    large.alt = img.alt;
    large.src = img.currentSrc || img.src;
    modal.showModal();
  }));
  one(".dismiss").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if(e.target===modal) modal.close(); });
  const presets = {
    original:["#1679d1","#8c66d8","#ea393e","#ffcf19","#99d955","#09ab69"],
    christmas:["#11b869","#df1538","#11b869","#df1538","#11b869","#df1538"],
    bloom:["#843654","#bb466d","#e18494","#ffa7b7","#fac4c5","#c87389"],
    sea:["#143777","#205597","#317bbe","#58a5d5","#8aceda","#287c93"],
    leaf:["#285743","#438659","#8caa5f","#c7d06d","#80c085","#368574"],
    ink:["#262628","#393941","#262628","#393941","#262628","#393941"]
  };
  const model=one(".model");
  const inputs=presets.original.map((color,i) => {
    const label=document.createElement("label");
    label.className="swatch";
    const chip=document.createElement("i");
    const input=document.createElement("input");
    input.type="color";
    input.autocomplete="off";
    input.value=color;
    input.addEventListener("input",paint);
    input.addEventListener("change",paint);
    label.append(chip,input,String(i+1));
    one(".swatches").append(label);
    return input;
  });
  function paint(){
    inputs.forEach((input,i)=>{
      model.style.setProperty("--paper"+i,input.value);
      input.previousElementSibling.style.backgroundColor=input.value;
    });
  }
  all("[data-palette]").forEach(btn => btn.addEventListener("click", () => {
    presets[btn.dataset.palette].forEach((color,i) => { inputs[i].value=color; });
    paint();
  }));
  one(".save").addEventListener("click", () => {
    const clone=model.cloneNode(true);
    clone.setAttribute("width",1302);
    clone.setAttribute("height",1281);
    clone.removeAttribute("style");
    clone.querySelectorAll("g[data-paper]").forEach(g => {
      g.firstElementChild.setAttribute("fill",inputs[Number(g.dataset.paper)].value);
    });
    const svg=new XMLSerializer().serializeToString(clone);
    const img=new Image();
    img.onload=()=>{
      const canvas=document.createElement("canvas");
      canvas.width=1536;canvas.height=1680;
      const ctx=canvas.getContext("2d");
      ctx.fillStyle="#faf9f5";ctx.fillRect(0,0,1536,1680);
      ctx.drawImage(img,117,66);
      ctx.textAlign="center";
      inputs.forEach((input,i)=>{
        const x=248+208*i;
        ctx.fillStyle=input.value;ctx.fillRect(x-56,1392,112,72);
        ctx.font="26px monospace";ctx.fillStyle="#293344";
        ctx.fillText((i+1)+" "+input.value.toUpperCase(),x,1511);
      });
      ctx.font="25px sans-serif";
      ctx.fillText(root.lang==="ja" ? "Blossom　/　帯1本につき 15 cm角 × 2枚　/　非公式・非営利のファン作品です。OpenAIの公認を受けたものではありません。" : "Blossom   /   Two 15 cm squares per band   /   Unofficial non-commercial fan work. No OpenAI endorsement.",768,1610,1410);
      const link=document.createElement("a");
      link.download="Blossom-colors.png";
      link.href=canvas.toDataURL("image/png");
      document.body.append(link);link.click();link.remove();
    };
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  });
  paint();
  displayLanguage(new URLSearchParams(location.search).get("lang")==="en" ? "en" : "ja");
})();
