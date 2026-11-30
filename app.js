// ข้อมูลตัวอย่าง: แก้ไขชื่อเมนู ราคา และ LINE URL ได้จากส่วนนี้
const LINE_OA_ID = "@yourlineid"; // เปลี่ยนเป็น LINE OA ID จริงของร้าน เช่น @abc123
const LINE_URL = `https://line.me/R/oaMessage/${encodeURIComponent(LINE_OA_ID)}/`;
const dish = document.getElementById("dish");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
function price(){ return Number(dish.selectedOptions[0].dataset.price || 0); }
function updateTotal(){ const qty = Math.max(1, Math.min(20, Number(quantity.value) || 1)); quantity.value = qty; total.textContent = "฿" + (price() * qty).toLocaleString("th-TH"); }
function selected(name){ return document.querySelector(`input[name="${name}"]:checked`)?.value || ""; }
function bindChoices(id){ document.querySelectorAll(`#${id} .choice`).forEach(label=>{ label.addEventListener("click",()=>{ document.querySelectorAll(`#${id} .choice`).forEach(x=>x.classList.remove("active")); label.classList.add("active"); label.querySelector("input").checked = true; }); }); }
bindChoices("noodleChoices"); bindChoices("spiceChoices");
dish.addEventListener("change",updateTotal); quantity.addEventListener("input",updateTotal);
document.getElementById("minus").addEventListener("click",()=>{quantity.value=Math.max(1,Number(quantity.value)-1);updateTotal();});
document.getElementById("plus").addEventListener("click",()=>{quantity.value=Math.min(20,Number(quantity.value)+1);updateTotal();});
document.getElementById("lineOrder").addEventListener("click",()=>{ const qty=Number(quantity.value); const amount=price()*qty; const message=["สวัสดีครับ/ค่ะ ขอสั่งอาหารจากร้านก๋วยเตี๋ยวเส้นเด็ด",`เมนู: ${dish.value}`,`เส้น: ${selected("noodle")}`,`ความเผ็ด: ${selected("spice")}`,`จำนวน: ${qty} ชาม`,`ยอดรวมโดยประมาณ: ฿${amount.toLocaleString("th-TH")}`,"ชื่อผู้สั่ง: ","รับอาหารแบบ: (หน้าร้าน/จัดส่ง)","หมายเหตุ: "].join("\n"); const url=LINE_URL+"?text="+encodeURIComponent(message); window.open(url,"_blank","noopener,noreferrer"); });
const toggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear(); updateTotal();
