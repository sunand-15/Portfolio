fetch("https://api.emailjs.com/api/v1.0/email/send", {
  method: "POST",
  headers: { 
    "Content-Type": "application/json",
    "Origin": "http://localhost:5173",
    "User-Agent": "Mozilla/5.0"
  },
  body: JSON.stringify({
    service_id: "service_d8f784o",
    template_id: "template_bn8atud",
    user_id: "xRyt57aEL6nfe_rkG",
    template_params: {
      name: "Test",
      email: "test@test.com",
      message: "Hello",
    },
  }),
})
  .then((res) => {
    console.log("Status:", res.status);
    return res.text();
  })
  .then((text) => console.log("Response:", text))
  .catch((err) => console.error("Error:", err));
