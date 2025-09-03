import axios from "axios";

interface ComGateInitPayload {
  amount: number;   
  tran_id: string;  
}

interface ComGateResponse {
  id: string;
  url: string;
  [key: string]: any;
}

export async function initComgatePayment(payload: ComGateInitPayload): Promise<ComGateResponse> {
  const comgateUrl = "https://payments.comgate.cz/v1.0/create";

  try {
   const params = new URLSearchParams({
  merchant: 'G2048812',
  secret: 'Eh2AUVOjEkKKvhhhKMp5mvcwxk26Ovqf',
  test: "true" ,
  price: Math.round(payload.amount).toString(), 
  curr: "CZK",
  label: "Order Payment",
  refId: payload.tran_id,
  method: "ALL",
  prepareOnly: "true",
});


    const response = await axios.post(comgateUrl, params.toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    
    if (typeof response.data === "string") {
      const parsed = Object.fromEntries(new URLSearchParams(response.data));
      return parsed as ComGateResponse;
    }

    return response.data as ComGateResponse;
  } catch (err: any) {
    console.error("ComGate init error:", {
      status: err.response?.status,
      data: err.response?.data,
      message: err.message,
    });
    throw new Error("ComGate payment initialization failed");
  }
}
