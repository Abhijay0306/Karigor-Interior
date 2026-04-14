"use server";

export async function submitContact(formData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    description: formData.get('description'),
  };

  console.log("New Enquiry Received:", data);

  // Here you would integrate with sendgrid, mailchimp, or database
  return { success: true, message: "Thank you for your enquiry. Our team will be in touch shortly." };
}
