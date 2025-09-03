// src/app/api/checkout/fail/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const html = `
      <html>
        <head>
          <title>Payment Failed</title>
          <style>
            body { font-family: sans-serif; padding: 2rem; text-align: center; background-color: #f8d7da; }
            .container { background: white; padding: 2rem; border-radius: 10px; display: inline-block; }
            h1 { color: #dc3545; margin-bottom: 20px; display: flex; flex-direction: column; align-items: center; gap: 10px; }
            svg { width: 50px; height: 50px; fill: #dc3545; }
            button {
              margin-top: 20px;
              padding: 10px 20px;
              font-size: 16px;
              background-color: #dc3545;
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }
            button:hover { background-color: #c82333; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <!-- Red circle background -->
  <circle cx="256" cy="256" r="256" fill="#dc3545"/>
  <!-- White cross -->
  <path fill="#ffffff" d="M352.97 159.03c9.37-9.37 9.37-24.56 0-33.94s-24.56-9.37-33.94 0L256 188.06 193.94 126.06c-9.37-9.37-24.56-9.37-33.94 0s-9.37 24.56 0 33.94L222.06 256l-62.06 60.06c-9.37 9.37-9.37 24.56 0 33.94s24.56 9.37 33.94 0L256 323.94l62.06 50.06c9.37 9.37 24.56 9.37 33.94 0s9.37-24.56 0-33.94L289.94 256l63.03-60.97z"/>
</svg>
              Payment Failed
            </h1>
            <button onclick="window.location.href='/'">Back to Homepage</button>
          </div>
        </body>
      </html>
    `;

    return new Response(html, {
      headers: { "Content-Type": "text/html" },
    });
  } catch (err) {
    console.error("Failed Route Error:", err);
    const fallbackHtml = `
      <html>
        <head><title>Payment Failed</title></head>
        <body style="font-family:sans-serif; padding:2rem; text-align:center;">
          <h1>Transaction Failed</h1>
          <button onclick="window.location.href='/'">Back to Homepage</button>
        </body>
      </html>
    `;
    return new Response(fallbackHtml, {
      headers: { "Content-Type": "text/html" },
      status: 200,
    });
  }
}
