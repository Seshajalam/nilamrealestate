const phone = "916379064475";
const configuredNumber = process.env.NEXT_PUBLIC_SALES_WHATSAPP;

export const contact = {
  phone,
  displayPhone: "+91 6379064475",
  whatsapp: /^[1-9]\d{6,14}$/.test(configuredNumber || "") ? configuredNumber : phone,
  email: "seshajalam007@gmail.com",
};
