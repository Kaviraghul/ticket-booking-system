export const services = {
  users: process.env.USER_SERVICE_URL || "http://localhost:4001",
  events: process.env.EVENTS_SERVICE_URL || "http://localhost:4002",
  bookings: process.env.BOOKING_SERVICE_URL || "http://localhost:4003",
  payments: process.env.PAYMENT_SERVICE_URL || "http://localhost:4004",
};
