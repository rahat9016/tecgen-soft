// Old API: the blog admin and the public /blog pages still read and write here.
export const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://192.168.0.202:8000/happy-hospital/api/v1";

export const getBaseUrl = (): string => {
  return baseURL;
};

// API gateway: login, signup, tokens, profile and permissions for the TecGen admin panel.
export const gatewayURL = `${(
  process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:8000"
).replace(/\/+$/, "")}/api/v1`;

// External apps (separate deployments)
export const appointmentURL =
  process.env.NEXT_PUBLIC_APPOINTMENT_URL || "http://192.168.0.21:4067/";

export const reportURL =
  process.env.NEXT_PUBLIC_REPORT_URL || "http://192.168.0.21:4068/";
