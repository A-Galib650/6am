import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    console.log("Raw POST body:", raw); // Full incoming data

    const params = new URLSearchParams(raw);
    const data: Record<string, string> = {};
    params.forEach((value, key) => {
      data[key] = value;
    });

    console.log("Success Payload:", data);

    // Default customer info
    let customerInfo = { name: "N/A", phone: "N/A", items: [] as any[] };

    if (data.value_a) {
      try {
        let rawValueA = decodeURIComponent(data.value_a);
        console.log("Decoded value_a:", rawValueA);

        // Fix common JSON issues: single quotes → double quotes
        rawValueA = rawValueA.replace(/'/g, '"');

        const parsed = JSON.parse(rawValueA);

        if (Array.isArray(parsed) && parsed[0]) {
          customerInfo.name = parsed[0].customer?.name || "N/A";
          customerInfo.phone = parsed[0].customer?.phone || "N/A";

          if (Array.isArray(parsed[0].items) && parsed[0].items.length) {
            customerInfo.items = parsed[0].items.map((item: any) => ({
              name: item.name || "Unnamed Product",
              price: Number(item.price) || 0,
              quantity: Number(item.quantity) || 1,
            }));
          }
        }
      } catch (err) {
        console.warn("Failed to parse value_a JSON:", err);
        console.log("Raw value_a:", data.value_a);
      }
    }

    // Fallback if items are missing
    if (!customerInfo.items.length) {
      const amountNum = Number(data.amount || data.total_amount || 0);
      customerInfo.items = [{ name: "Unknown Product", price: amountNum, quantity: 1 }];
    }

    const amount = data.amount || data.total_amount || "N/A";
    const tranId = data.tran_id || "N/A";
    const status = "Successful";
    const method = data.bank_tran_id ? "SSLCommerz Gateway" : "N/A";

    const rawDate = new Date();
    const date = `${String(rawDate.getDate()).padStart(2, "0")}/${String(
      rawDate.getMonth() + 1
    ).padStart(2, "0")}/${rawDate.getFullYear()}`;
    const time = rawDate.toLocaleTimeString();

    const products = customerInfo.items;
    const grandTotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const html = `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Payment Successful</title>
          <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
          <style>
            body { font-family: sans-serif; padding: 2rem; text-align: center; background-color: #f0f9f5; }
            .container { background: white; padding: 2rem; border-radius: 10px; display: inline-block; width: 90%; max-width: 700px; }
            h1 { color: #28a745; margin-bottom: 1rem; }
            p { font-size: 16px; margin: 6px 0; }
            .thankyou { display: none; font-size: 24px; font-weight: bold; margin-top: 20px; color: #28a745; animation: fadeIn 1s ease-in-out; }
            @keyframes fadeIn { 0% { opacity: 0; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
            button { margin-top: 20px; padding: 10px 20px; font-size: 16px; border: none; border-radius: 5px; cursor: pointer; }
            .btn-download { background-color: #0066cc; color:white; margin-right:10px; }
            .btn-download:hover { background-color: #004d99; }
            #backBtn { background-color: #28a745; color:white; }
            #backBtn:hover { background-color: #218838; }
            table { width:100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border:1px solid #ddd; padding:8px; text-align: center; }
            th { background:#f5f5f5; }
            .grand-total { font-weight:bold; background:#e9f7ef; }
            svg { width: 40px; height: 40px; fill: #28a745; }
          </style>
        </head>
        <body>
          <div class="container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <path d="M256 0C114.62 0 0 114.62 0 256s114.62 256 256 256 256-114.62 256-256S397.38 0 256 0zm123.31 189.31l-140.6 140.6c-4.7 4.7-12.3 4.7-17 0l-70.3-70.3c-4.7-4.7-4.7-12.3 0-17l22.6-22.6c4.7-4.7 12.3-4.7 17 0l53.1 53.1 105.3-105.3c4.7-4.7 12.3-4.7 17 0l22.6 22.6c4.7 4.7 4.7 12.3 0 17z"/>
            </svg>
            <h1>Payment Successful</h1>
            <p><strong>Transaction ID:</strong> ${tranId}</p>
            <p><strong>Payment Amount (Taka):</strong> ${amount}</p>
            <p><strong>Status:</strong> ${status}</p>
            <p><strong>Payment Method:</strong> ${method}</p>
            <p><strong>Customer Name:</strong> ${customerInfo.name}</p>
            <p><strong>Customer Phone:</strong> ${customerInfo.phone}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>

            <h2>Purchased Products</h2>
            <table>
              <thead>
                <tr><th>Product</th><th>Price</th><th>Qty</th><th>Total</th></tr>
              </thead>
              <tbody>
                ${products.map(p => `<tr>
                  <td>${p.name}</td>
                  <td>${p.price}</td>
                  <td>${p.quantity}</td>
                  <td>${p.price * p.quantity}</td>
                </tr>`).join("")}
                <tr class="grand-total"><td colspan="3">Grand Total</td><td>${grandTotal}</td></tr>
              </tbody>
            </table>

            <div class="thankyou" id="thankyou">Thank you for shopping with us!</div>
            <div style="margin-top:20px;">
              <button id="downloadBtn" class="btn-download">📄 Download Voucher PDF</button>
              <button id="backBtn">Back to Homepage</button>
            </div>
          </div>

          <script>
            const { jsPDF } = window.jspdf;
            const downloadBtn = document.getElementById('downloadBtn');
            const backBtn = document.getElementById('backBtn');
            const thankYou = document.getElementById('thankyou');

            const products = ${JSON.stringify(products)};
            const grandTotal = ${grandTotal};
            const tranId = "${tranId}";
            const amount = "${amount}";
            const status = "${status}";
            const method = "${method}";
            const customerName = "${customerInfo.name}";
            const customerPhone = "${customerInfo.phone}";
            const date = "${date}";
            const time = "${time}";

            downloadBtn.addEventListener('click', () => {
              const doc = new jsPDF();
              doc.setFontSize(20);
              doc.setTextColor(40, 150, 70);
              doc.text("Payment Voucher", 105, 20, null, null, "center");
              doc.setLineWidth(0.5);
              doc.line(20, 25, 190, 25);

              doc.setFontSize(12);
              doc.setTextColor(0,0,0);
              doc.text("Transaction ID: " + tranId, 20, 35);
              doc.text("Amount (Taka): " + amount, 20, 42);
              doc.text("Status: " + status, 20, 49);
              doc.text("Payment Method: " + method, 20, 56);
              doc.text("Customer Name: " + customerName, 20, 63);
              doc.text("Customer Phone: " + customerPhone, 20, 70);
              doc.text("Date: " + date, 20, 77);
              doc.text("Time: " + time, 20, 84);

              let y = 95;
              doc.text("Purchased Products:", 20, y);
              y += 6;
              products.forEach(p => {
                doc.text(\`\${p.name} - Price: \${p.price} x \${p.quantity} = \${p.price * p.quantity}\`, 20, y);
                y += 6;
              });
              doc.text("Grand Total: " + grandTotal, 20, y + 6);

              doc.save("voucher.pdf");
              thankYou.style.display = "block";
            });

            backBtn.addEventListener('click', () => {
              window.location.href = "/";
            });
          </script>
        </body>
      </html>
    `;

    return new Response(html, { headers: { "Content-Type": "text/html" } });
  } catch (err) {
    console.error("Error in POST handler:", err);
    return new Response("Internal Server Error", { status: 500 });
  }
}
