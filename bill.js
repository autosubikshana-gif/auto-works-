// Bill design + PDF download, shared by admin.html (create / assign) and home.html (customer view).
import { esc, formatDate } from "./firebase.js";

export const SHOP = {
  name: "SUBIKSHANA",
  sub: "WORKS",
  address: ["Puthantharuvai Road,", "Thisaiyanvilai"],
  phones: ["9025084953", "7639396869"],
  footerPhone: "9025084953",
  year: "2027"
};

export function money(n) {
  return "₹ " + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function billTotal(bill) {
  return (bill?.items || []).reduce((sum, i) => sum + Number(i.price || 0), 0);
}

// e.g. SW-261215-482
export function newBillNo() {
  const d = new Date();
  const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  return `SW-${ymd}-${Math.floor(100 + Math.random() * 900)}`;
}

const STYLE = `
<style>
.swb{width:794px;min-height:1100px;background:#fff;color:#1a1a1a;font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column;box-sizing:border-box;text-align:left}
.swb *{box-sizing:border-box;margin:0;padding:0}
.swb-top{background:#111;color:#fff;padding:30px 44px;display:flex;justify-content:space-between;align-items:center;gap:20px}
.swb-brand{display:flex;align-items:center;gap:16px}
.swb-logo{width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid #ffc400;background:#ffc400;flex-shrink:0}
.swb-logo-fb{display:none;align-items:center;justify-content:center;color:#111;font-weight:800;font-size:24px}
.swb-brand h1{font-size:27px;letter-spacing:2px;line-height:1.1}
.swb-brand small{display:block;color:#ffc400;letter-spacing:5px;font-size:11px;font-weight:700;margin-top:5px}
.swb-addr{text-align:right;font-size:13px;line-height:1.75;color:#ddd}
.swb-addr .ph{color:#ffc400;font-weight:700;letter-spacing:.5px}
.swb-stripe{height:6px;background:#ffc400}
.swb-body{padding:34px 44px 20px;flex:1}
.swb-title{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:26px}
.swb-title h2{font-size:30px;letter-spacing:4px}
.swb-title p{font-size:12px;color:#999;letter-spacing:1px;margin-top:4px}
.swb-meta{text-align:right;font-size:13px;line-height:1.85;color:#666}
.swb-meta b{color:#111}
.swb-info{display:flex;gap:16px;margin-bottom:30px}
.swb-box{flex:1;background:#f7f7f8;border-radius:12px;padding:16px 18px;border-left:4px solid #ffc400}
.swb-box span{display:block;font-size:10px;letter-spacing:2px;color:#999;font-weight:700;margin-bottom:8px}
.swb-box p{font-size:13px;line-height:1.75;color:#555}
.swb-box p b{color:#111}
.swb-head{display:flex;justify-content:space-between;font-size:11px;letter-spacing:2px;color:#999;font-weight:700;padding:0 20px 10px}
.swb-item{display:flex;justify-content:space-between;align-items:center;gap:16px;border:1px solid #ececec;border-radius:12px;padding:14px 20px;margin-bottom:10px;page-break-inside:avoid;break-inside:avoid}
.swb-name{display:flex;align-items:center;gap:13px;font-size:15px;font-weight:600}
.swb-num{width:28px;height:28px;border-radius:50%;background:#fff5cb;color:#6b4f00;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.swb-price{font-size:15px;font-weight:700;white-space:nowrap}
.swb-empty{border:1px dashed #ddd;border-radius:12px;padding:22px;text-align:center;color:#aaa;font-size:13px}
.swb-total{margin:20px 0 0 auto;width:330px;background:#111;color:#fff;border-radius:12px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;page-break-inside:avoid}
.swb-total span{font-size:12px;letter-spacing:2px;color:#ffc400;font-weight:700}
.swb-total b{font-size:24px}
.swb-thanks{margin-top:40px;text-align:center;font-size:14px;color:#555}
.swb-thanks small{display:block;color:#aaa;font-size:11px;margin-top:4px}
.swb-foot{border-top:1px solid #eee;padding:15px 44px;text-align:center;font-size:10.5px;color:#999;letter-spacing:.3px}
.swb-foot b{color:#111}
</style>`;

export function billHTML(customer, service, bill) {
  const items = bill?.items || [];
  const rows = items.length
    ? items.map((it, i) => `
      <div class="swb-item">
        <div class="swb-name"><span class="swb-num">${i + 1}</span>${esc(it.name)}</div>
        <div class="swb-price">${money(it.price)}</div>
      </div>`).join("")
    : `<div class="swb-empty">No items added yet.</div>`;

  return `${STYLE}
  <div class="swb">
    <div class="swb-top">
      <div class="swb-brand">
        <img class="swb-logo" src="logo.jpeg" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="swb-logo swb-logo-fb">SW</div>
        <div>
          <h1>${SHOP.name}</h1>
          <small>${SHOP.sub}</small>
        </div>
      </div>
      <div class="swb-addr">
        ${SHOP.address.map(esc).join("<br>")}<br>
        <span class="ph">Ph: ${SHOP.phones.join(" / ")}</span>
      </div>
    </div>
    <div class="swb-stripe"></div>

    <div class="swb-body">
      <div class="swb-title">
        <div>
          <h2>INVOICE</h2>
          <p>VEHICLE SERVICE BILL</p>
        </div>
        <div class="swb-meta">
          Bill No: <b>${esc(bill?.no || "-")}</b><br>
          Date: <b>${esc(formatDate(bill?.date || service?.date))}</b>
        </div>
      </div>

      <div class="swb-info">
        <div class="swb-box">
          <span>BILL TO</span>
          <p><b>${esc(customer?.name)}</b><br>
          ${customer?.phone ? "Phone: " + esc(customer.phone) + "<br>" : ""}
          Vehicle: <b>${esc(customer?.vehicleNo)}</b><br>
          ${esc(customer?.vehicleName || "")}</p>
        </div>
        <div class="swb-box">
          <span>SERVICE</span>
          <p><b>${esc(service?.title)}</b><br>
          ${esc(service?.details || "")}${service?.details ? "<br>" : ""}
          Service date: <b>${esc(formatDate(service?.date))}</b></p>
        </div>
      </div>

      <div class="swb-head"><span>SERVICE / PRODUCT</span><span>RATE</span></div>
      ${rows}

      <div class="swb-total"><span>TOTAL</span><b>${money(billTotal(bill))}</b></div>

      <div class="swb-thanks">Thank you for choosing Subikshana Works!
        <small>This is a computer generated bill.</small>
      </div>
    </div>

    <div class="swb-foot">© ${SHOP.year} <b>SUBIKSHANA WORKS</b>. All Rights Reserved. &nbsp;·&nbsp; Ph: ${SHOP.footerPhone}</div>
  </div>`;
}

// Shrink the 794px-wide bill so it fits inside a popup on any screen.
export function fitPreview(wrap, inner) {
  const avail = wrap.clientWidth - 24;
  inner.style.zoom = Math.min(1, avail / 794);
}

/* ---------- PDF download ---------- */
let loader = null;
function loadPdfLib() {
  if (window.html2pdf) return Promise.resolve();
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      s.onload = resolve;
      s.onerror = () => { loader = null; reject(new Error("Couldn't load the PDF tool. Check your internet connection.")); };
      document.head.appendChild(s);
    });
  }
  return loader;
}

export async function downloadBill(customer, service, bill) {
  await loadPdfLib();

  // Render the bill off-screen at full size, then turn it into an A4 PDF.
  const holder = document.createElement("div");
  holder.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;background:#fff;";
  holder.innerHTML = billHTML(customer, service, bill);
  document.body.appendChild(holder);

  try {
    await Promise.all([...holder.querySelectorAll("img")].map(img =>
      img.complete ? null : new Promise(r => { img.onload = r; img.addEventListener("error", r); })));

    const file = `Bill-${bill?.no || "SW"}-${(customer?.vehicleNo || "").replace(/\s+/g, "")}.pdf`;
    await window.html2pdf().set({
      margin: 0,
      filename: file,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, windowWidth: 794, backgroundColor: "#ffffff" },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: [".swb-item", ".swb-total"] }
    }).from(holder.querySelector(".swb")).save();
  } finally {
    holder.remove();
  }
}
