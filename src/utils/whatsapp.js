// WhatsApp Message Generators

export const generateCustomerMessage = (order) => {
  const { item, size, quantity, customerDetails, price } = order;
  const addressString = `${customerDetails.address}, ${customerDetails.landmark}, Pincode: ${customerDetails.pincode}`;
  
  const text = `Hi Walkera! I want to order ${item.name}.
My details:
Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Address: ${addressString}
Size: UK ${size}
Qty: ${quantity}
Total: ₹${price * quantity}`;

  return encodeURIComponent(text);
};

export const generateDealerMessage = (order) => {
  const { item, size, quantity, customerDetails } = order;
  const addressString = `${customerDetails.address}, ${customerDetails.landmark}, Pincode: ${customerDetails.pincode}`;
  
  const text = `*WALKERA LOGISTICS ORDER*
*Item:* ${item.name}
*Size:* UK ${size}
*Qty:* ${quantity}
---
*Ship To:*
${customerDetails.name}
${customerDetails.phone}
${addressString}`;

  return encodeURIComponent(text);
};

export const openWhatsApp = (phone, encodedMessage) => {
  const cleanPhone = phone.replace(/\D/g, '');
  window.open(`https://wa.me/${cleanPhone}?text=${encodedMessage}`, '_blank');
};
