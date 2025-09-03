export default function paymentInitDataProcess(items: any[], total: number, customer?: any) {
  return {
    total_amount: total,
    currency: 'BDT',
    tran_id: 'REF' + Date.now() + Math.floor(Math.random() * 1000), // unique
    product_name: items.slice(0, 3).map(i => i.name).join(', ') + (items.length > 3 ? ', ...' : ''),
    product_category: 'General',
    product_profile: 'general',
    cus_name: customer?.name || 'Customer Name',
    cus_email: customer?.email || 'customer@example.com',
    cus_add1: customer?.address || 'Dhaka',
    cus_phone: customer?.phone || '01700000000',
    ship_name: customer?.shipName || customer?.name || 'Customer Name',
    ship_add1: customer?.shipAddress || customer?.address || 'Dhaka',
    ship_city: customer?.shipCity || 'Dhaka',
    ship_country: customer?.shipCountry || 'Bangladesh',
    ship_postcode: customer?.shipPostcode || '1207',
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout/success`,
    fail_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout/fail`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/checkout/cancel`,
    value_a: JSON.stringify({ items, customer }),
  };
}
