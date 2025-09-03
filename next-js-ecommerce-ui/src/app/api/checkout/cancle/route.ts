// src/app/api/checkout/cancel/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // Read POST body safely
    let data: Record<string, string> = {};
    const text = await req.text().catch(() => "");

    if (text) {
      const params = new URLSearchParams(text);
      params.forEach((value, key) => {
        data[key] = value;
      });
    }

    console.log("Cancel Payload:", data);

    // Optional: get tran_id or amount if sent
    const tranId = data.tran_id || "N/A";
    const amount = data.amount || data.total_amount || "N/A";

    // HTML page
    const html = `
      <html>
        <head>
          <title>Payment Cancelled</title>
          <style>
            body { font-family: sans-serif; padding: 2rem; text-align: center; background-color: #fff3cd; }
            .container { background: white; padding: 2rem 3rem; border-radius: 12px; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
            h1 { color: #856404; display: flex; flex-direction: column; align-items: center; gap: 15px; font-size: 24px; margin-bottom: 20px; }
            svg { width: 60px; height: 60px; fill: #856404; }
            button { margin-top: 20px; padding: 12px 25px; font-size: 16px; background-color: #856404; color: white; border: none; border-radius: 5px; cursor: pointer; transition: background-color 0.2s ease; }
            button:hover { background-color: #704f24; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <circle cx="256" cy="256" r="256" fill="#ffc107"/>
                <path fill="#ffffff" d="M352.97 159.03c9.37-9.37 9.37-24.56 0-33.94s-24.56-9.37-33.94 0L256 188.06 193.94 126.06c-9.37-9.37-24.56-9.37-33.94 0s-9.37 24.56 0 33.94L222.06 256l-62.06 60.06c-9.37 9.37-9.37 24.56 0 33.94s24.56 9.37 33.94 0L256 323.94l62.06 50.06c9.37 9.37 24.56 9.37 33.94 0s9.37-24.56 0-33.94L289.94 256l63.03-60.97z"/>
              </svg>
              Payment Cancelled
            </h1>
            <p><strong>Transaction ID:</strong> ${tranId}</p>
            <p><strong>Amount:</strong> ${amount}</p>
            <button onclick="window.location.href='/'">Back to Homepage</button>
          </div>
        </body>
      </html>
    `;

    return new Response(html, { headers: { "Content-Type": "text/html" } });

  } catch (err) {
    console.error("Cancel Route Error:", err);

    return new Response(`
      <html>
        <head><title>Payment Cancelled</title></head>
        <body style="font-family:sans-serif; padding:2rem; text-align:center;">
          <h1>Payment Cancelled</h1>
          <button onclick="window.location.href='/'">Back to Homepage</button>
        </body>
      </html>
    `, { headers: { "Content-Type": "text/html" } });
  }
}
