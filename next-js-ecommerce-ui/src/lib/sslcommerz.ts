import axios from 'axios';

export default class SslCommerzPayment {
  store_id: string;
  store_passwd: string;

  constructor(store_id: string, store_passwd: string) {
    this.store_id = store_id;
    this.store_passwd = store_passwd;
  }

  async init(data: Record<string, any>) {
    const sslUrl = "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

    const formData = new URLSearchParams();
    formData.append('store_id', this.store_id);
    formData.append('store_passwd', this.store_passwd);
    formData.append('tran_id', data.tran_id);
    formData.append('currency', data.currency || 'BDT');
    formData.append('total_amount', String(data.total_amount));
    formData.append('product_name', data.product_name);
    formData.append('product_category', data.product_category);
    formData.append('product_profile', data.product_profile);
    formData.append('success_url', data.success_url);
    formData.append('fail_url', data.fail_url);
    formData.append('cancel_url', data.cancel_url);
    formData.append('cus_name', data.cus_name);
    formData.append('cus_email', data.cus_email);
    formData.append('cus_phone', data.cus_phone);
    formData.append('cus_add1', data.cus_add1);
    formData.append('cus_city', data.cus_city || 'Dhaka');
    formData.append('cus_country', data.cus_country || 'Bangladesh');
    formData.append('shipping_method', 'NO');
    formData.append('ship_name', data.ship_name);
    formData.append('ship_add1', data.ship_add1);
    formData.append('ship_city', data.ship_city);
    formData.append('ship_country', data.ship_country);
    formData.append('ship_postcode', data.ship_postcode);
    formData.append('value_a', data.value_a); 

    try {
      const response = await axios.post(sslUrl, formData.toString(), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      return response.data;
    } catch (err: any) {
      console.error('SSLCommerz Error:', err.response?.data || err.message);
      throw err;
    }
  }
}
