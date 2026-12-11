const demoChildren = [
 {id:"A-024",name:"Anak A",initials:"AA",area:"Blang Bintang",updated:"26 Nov 2026",risk:"Tinggi",indicator:"Kesulitan tidur",age:"10 tahun",note:"Contoh data tiruan untuk demonstrasi."},
 {id:"A-031",name:"Anak B",initials:"AB",area:"Lambaro",updated:"25 Nov 2026",risk:"Sedang",indicator:"Kesulitan belajar",age:"9 tahun",note:"Contoh data tiruan untuk demonstrasi."},
 {id:"A-018",name:"Anak C",initials:"AC",area:"Darul Imarah",updated:"24 Nov 2026",risk:"Tinggi",indicator:"Takut suara keras",age:"11 tahun",note:"Contoh data tiruan untuk demonstrasi."},
 {id:"A-042",name:"Anak D",initials:"AD",area:"Ingin Jaya",updated:"23 Nov 2026",risk:"Rendah",indicator:"Pemantauan rutin",age:"8 tahun",note:"Contoh data tiruan untuk demonstrasi."},
 {id:"A-055",name:"Anak E",initials:"AE",area:"Krueng Barona Jaya",updated:"22 Nov 2026",risk:"Sedang",indicator:"Menarik diri",age:"10 tahun",note:"Contoh data tiruan untuk demonstrasi."},
 {id:"A-063",name:"Anak F",initials:"AF",area:"Suka Makmur",updated:"21 Nov 2026",risk:"Rendah",indicator:"Pemantauan rutin",age:"12 tahun",note:"Contoh data tiruan untuk demonstrasi."}
];
let children = JSON.parse(localStorage.getItem("siagaChildren") || "null") || demoChildren;
let reports = JSON.parse(localStorage.getItem("siagaReports") || "[]");
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function save(){localStorage.setItem("siagaChildren",JSON.stringify(children));localStorage.setItem("siagaReports",JSON.stringify(reports));}
function riskClass(r){return r==="Tinggi"?"high":r==="Sedang"?"medium":"low";}
function badge(r){return `<span class="pill ${riskClass(r)}">● ${r}</span>`;}
function renderChildren(){
 const q=($("#childSearch")?.value||"").toLowerCase(), f=$("#riskFilter")?.value||"all";
 const list=children.filter(c=>(c.name.toLowerCase().includes(q)||c.id.toLowerCase().includes(q)||c.area.toLowerCase().includes(q))&&(f==="all"||c.risk===f));
 $("#childrenRows").innerHTML=list.map(c=>`<tr><td><div class="person-cell"><div class="avatar">${c.initials}</div><b>${c.name}</b></div></td><td>${c.id}</td><td>${c.area}</td><td>${c.updated}</td><td>${badge(c.risk)}</td><td><button class="text-btn detail-btn" data-id="${c.id}">Detail →</button></td></tr>`).join("")||'<tr><td colspan="6">Tidak ada data yang cocok.</td></tr>';
 $("#attentionRows").innerHTML=children.filter(c=>c.risk!=="Rendah").slice(0,3).map(c=>`<tr><td><div class="person-cell"><div class="avatar">${c.initials}</div><b>${c.name}</b></div></td><td>${c.area}</td><td>${c.indicator}</td><td>${badge(c.risk)}</td><td><button class="text-btn detail-btn" data-id="${c.id}">→</button></td></tr>`).join("");
 $("#statChildren").textContent=children.length+122;
 $("#statReview").textContent=children.filter(c=>c.risk==="Tinggi").length+9;
 $("#statActive").textContent=children.filter(c=>c.risk!=="Rendah").length+29;
 $("#reportChild").innerHTML='<option value="">Pilih kode anak</option>'+children.map(c=>`<option value="${c.id}">${c.id} · ${c.name}</option>`).join("");
}
function showPage(name){
 $$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));
 $$(".nav-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 const label=$(`.nav-link[data-page="${name}"]`)?.textContent.trim()||"Dashboard";
 $("#pageCrumb").textContent=label.replace("Demo","").trim();
 $("#sidebar").classList.remove("open");
 window.scrollTo({top:0,behavior:"smooth"});
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function openModal(content){$("#modalContent").innerHTML=content;$("#modalBackdrop").classList.add("show");}
function closeModal(){$("#modalBackdrop").classList.remove("show");}
function detail(id){const c=children.find(x=>x.id===id);if(!c)return;openModal(`<div class="eyebrow">PROFIL DATA</div><h2>${c.name}</h2><p>Informasi identitas disamarkan. Data ini hanya contoh tampilan prototipe.</p><div class="detail-list"><div><small>Kode anak</small><b>${c.id}</b></div><div><small>Usia</small><b>${c.age}</b></div><div><small>Wilayah</small><b>${c.area}</b></div><div><small>Prioritas awal</small><b>${c.risk}</b></div><div><small>Indikator pengamatan</small><b>${c.indicator}</b></div><div><small>Pembaruan terakhir</small><b>${c.updated}</b></div></div><p><b>Catatan:</b> ${c.note} Kategori prioritas bukan diagnosis dan harus ditinjau konselor.</p><div class="modal-actions"><button class="outline-btn" id="closeDetail">Tutup</button></div>`);$("#closeDetail").onclick=closeModal;}
$$(".nav-link[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#modalClose").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.addEventListener("click",e=>{const d=e.target.closest(".detail-btn");if(d)detail(d.dataset.id)});
$("#childSearch").addEventListener("input",renderChildren);
$("#riskFilter").addEventListener("change",renderChildren);
$("#reportForm").addEventListener("submit",e=>{e.preventDefault();const indicators=[...$$('input[name="indicator"]:checked')].map(x=>x.value);if(!indicators.length){toast("Pilih minimal satu indikator pengamatan.");return;}reports.push({child:$("#reportChild").value,role:e.target.querySelector("select:nth-of-type(2)").value,place:e.target.querySelector('input[placeholder*="Posko"]').value,indicators,notes:$("#reportNotes").value,date:new Date().toLocaleDateString("id-ID")});save();e.target.reset();toast("Laporan berhasil dicatat.");});
$("#addChildBtn").addEventListener("click",()=>{openModal(`<div class="eyebrow">DATA BARU</div><h2>Tambah data anak</h2><p>Gunakan data fiktif untuk demonstrasi. Jangan masukkan data pribadi anak sungguhan.</p><form id="newChild"><label>Kode anak<input name="id" required placeholder="Contoh: A-070"></label><label>Nama samaran<input name="name" required placeholder="Contoh: Anak G"></label><label>Wilayah<input name="area" required placeholder="Nama wilayah"></label><label>Prioritas awal<select name="risk"><option>Rendah</option><option>Sedang</option><option>Tinggi</option></select></label><label>Indikator pengamatan<input name="indicator" placeholder="Contoh: kesulitan tidur"></label><div class="modal-actions"><button type="button" class="outline-btn" id="cancelNew">Batal</button><button class="primary-btn">Simpan data demo</button></div></form>`);$("#cancelNew").onclick=closeModal;$("#newChild").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target),name=fd.get("name");if(children.some(c=>c.id===fd.get("id"))){toast("Kode anak sudah digunakan.");return;}children.push({id:fd.get("id"),name,initials:name.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase(),area:fd.get("area"),updated:"26 Nov 2026",risk:fd.get("risk"),indicator:fd.get("indicator")||"Belum dicatat",age:"—",note:"Data demo baru."});save();renderChildren();closeModal();toast("Data demo ditambahkan.");};});
$("#addPlanBtn").addEventListener("click",()=>{openModal(`<div class="eyebrow">RENCANA PENDAMPINGAN</div><h2>Tambah rencana demo</h2><p>Contoh pencatatan rencana. Rekomendasi dan keputusan tetap dibuat oleh konselor.</p><form id="newPlan"><label>Kode anak<select name="child">${children.map(c=>`<option value="${c.id}">${c.id}</option>`).join("")}</select></label><label>Fokus pendampingan<input name="focus" required placeholder="Contoh: koordinasi keluarga"></label><label>Koordinasi dengan<input name="coordination" required placeholder="Contoh: keluarga dan guru"></label><label>Tanggal tindak lanjut<input name="date" type="date" required></label><div class="modal-actions"><button type="button" class="outline-btn" id="cancelPlan">Batal</button><button class="primary-btn">Simpan demo</button></div></form>`);$("#cancelPlan").onclick=closeModal;$("#newPlan").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const tr=document.createElement("tr");tr.innerHTML=`<td><b>${f.get("select")}</b></td><td>${f.get("focus")}</td><td>${f.get("coordination")}</td><td>${f.get("date")}</td><td><span class="pill medium">Terjadwal</span></td>`;$("#planRows").append(tr);closeModal();toast("Rencana demo ditambahkan.");};});
$("#resetDemo").addEventListener("click",()=>{if(confirm("Reset seluruh data demo ke data awal?")){localStorage.removeItem("siagaChildren");localStorage.removeItem("siagaReports");children=demoChildren;reports=[];renderChildren();toast("Data demo berhasil direset.");}});
const topics={recognize:["Mengenali perubahan perilaku anak","Amati perubahan yang berlangsung dibandingkan kebiasaan anak sebelumnya. Perhatikan empat area: ketakutan terhadap hujan, gempa, atau suara keras; kesulitan tidur; kesulitan belajar dan berkonsentrasi; serta penarikan diri dari lingkungan sosial. Catat waktu, konteks, dan frekuensinya secara netral. Hindari menyimpulkan atau memberi diagnosis."],safe:["Menciptakan rasa aman","Bangun rutinitas harian yang sederhana dan dapat diprediksi. Dengarkan anak tanpa memaksa mereka bercerita. Berikan pilihan sederhana sesuai usia, jaga kedekatan dengan orang dewasa tepercaya, dan dukung anak kembali melakukan aktivitas yang terasa nyaman baginya. Hormati budaya, kondisi keluarga, dan kebutuhan masing-masing anak."],help:["Kapan perlu menghubungi konselor?","Sampaikan pengamatan kepada konselor jika perubahan perilaku menetap, semakin mengganggu aktivitas sehari-hari, atau membuat keluarga dan pendamping khawatir. Konselor akan meninjau informasi dan menentukan tindak lanjut yang sesuai. Jika ada kebutuhan keselamatan yang mendesak, hubungi layanan profesional atau perlindungan setempat."]};
$$(".read-more").forEach(b=>b.addEventListener("click",()=>{const t=topics[b.dataset.topic];openModal(`<div class="eyebrow">EDUKASI PSIKOSOSIAL</div><h2>${t[0]}</h2><p>${t[1]}</p><div class="modal-actions"><button class="primary-btn" id="readClose">Mengerti</button></div>`);$("#readClose").onclick=closeModal;}));
renderChildren();
