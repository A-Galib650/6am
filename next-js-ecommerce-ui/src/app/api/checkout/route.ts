import { NextResponse } from "next/server";
import SslCommerzPayment from "@/lib/sslcommerz";
import paymentInitDataProcess from "@/lib/payment-init-data-process";
import { initComgatePayment } from "@/lib/comgate";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      gateway = "sslcommerz",
      items,
      subtotal,
      discountAmount,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      shipName,
      shipAddress,
      shipCity,
      shipPostcode,
    } = body;

    
    const calcTax = subtotal * 0.05;
    const calcShipping = 10;
    const finalGrandTotal = subtotal + calcTax + calcShipping - (discountAmount || 0);

    // ---------------- SSLCommerz ----------------
    if (gateway === "sslcommerz") {
      const payload: any = paymentInitDataProcess(items || [], finalGrandTotal);

      payload.product_profile = "general";
      payload.product_name = "Shopping Cart Items";

      payload.cus_name = customerName;
      payload.cus_email = customerEmail;
      payload.cus_phone = customerPhone;
      payload.cus_add1 = customerAddress;
      payload.cus_city = customerCity;

      payload.ship_name = shipName;
      payload.ship_add1 = shipAddress;
      payload.ship_city = shipCity;
      payload.ship_postcode = shipPostcode || "";

      payload.value_a = JSON.stringify(items);
      payload.value_b = customerName;
      payload.value_c = customerPhone;
      payload.value_d = discountAmount?.toString() || "0";

      const sslcz = new SslCommerzPayment(
        process.env.SSLC_STORE_ID!,
        process.env.SSLC_STORE_PASS!
      );

      const response = await sslcz.init(payload);

      if (response?.GatewayPageURL) {
        return NextResponse.json({ paymentUrl: response.GatewayPageURL });
      } else {
        return NextResponse.json(
          { error: "SSLCommerz init failed", details: response },
          { status: 500 }
        );
      }
    }

    // ---------------- ComGate ----------------
    if (gateway === "comgate") {
      const tranId = `ORDER_${Date.now()}`;

      const comgateResp = await initComgatePayment({
        amount: finalGrandTotal,
        tran_id: tranId,
      });

      if (comgateResp?.url) {
        return NextResponse.json({ paymentUrl: comgateResp.url });
      } else {
        return NextResponse.json(
          { error: "ComGate init failed", details: comgateResp },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: "Unsupported gateway" },
      { status: 400 }
    );
  } catch (error: any) {
    console.error("Checkout API Error:", error);
    return NextResponse.json(
      { error: "Something went wrong", details: error.message },
      { status: 500 }
    );
  }
}
