import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { InquirySchema, BookingSchema, MpesaPaymentSchema } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

// Get all services
app.get("/api/services", async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      "SELECT * FROM services WHERE is_active = 1 ORDER BY category, price"
    ).all();
    
    return c.json(results);
  } catch (error) {
    return c.json({ error: "Failed to fetch services" }, 500);
  }
});

// Submit inquiry
app.post("/api/inquiries", zValidator("json", InquirySchema), async (c) => {
  try {
    const { name, email, message, inquiry_type } = c.req.valid("json");
    
    const result = await c.env.DB.prepare(
      "INSERT INTO inquiries (name, email, message, inquiry_type) VALUES (?, ?, ?, ?)"
    ).bind(name, email, message, inquiry_type).run();
    
    if (result.success) {
      return c.json({ message: "Inquiry submitted successfully" }, 201);
    } else {
      return c.json({ error: "Failed to submit inquiry" }, 500);
    }
  } catch (error) {
    return c.json({ error: "Failed to submit inquiry" }, 500);
  }
});

// Create booking
app.post("/api/bookings", zValidator("json", BookingSchema), async (c) => {
  try {
    const { service_id, client_name, client_email, client_phone, amount } = c.req.valid("json");
    
    const result = await c.env.DB.prepare(
      "INSERT INTO bookings (service_id, client_name, client_email, client_phone, amount) VALUES (?, ?, ?, ?, ?)"
    ).bind(service_id, client_name, client_email, client_phone, amount).run();
    
    if (result.success) {
      return c.json({ booking_id: result.meta.last_row_id, message: "Booking created successfully" }, 201);
    } else {
      return c.json({ error: "Failed to create booking" }, 500);
    }
  } catch (error) {
    return c.json({ error: "Failed to create booking" }, 500);
  }
});

// Process M-Pesa payment (simplified simulation)
app.post("/api/payments/mpesa", zValidator("json", MpesaPaymentSchema), async (c) => {
  try {
    const { phone_number, amount, booking_id } = c.req.valid("json");
    
    // In a real implementation, you would integrate with M-Pesa API here
    // For now, we'll simulate a successful payment
    // Note: phone_number and amount would be used in actual M-Pesa integration
    console.log(`Processing M-Pesa payment for ${phone_number}, amount: ${amount}`);
    
    const transaction_id = `MP${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
    
    const result = await c.env.DB.prepare(
      "UPDATE bookings SET payment_status = 'completed', mpesa_transaction_id = ? WHERE id = ?"
    ).bind(transaction_id, booking_id).run();
    
    if (result.success) {
      return c.json({ 
        transaction_id, 
        message: "Payment processed successfully",
        status: "completed"
      }, 200);
    } else {
      return c.json({ error: "Failed to process payment" }, 500);
    }
  } catch (error) {
    return c.json({ error: "Failed to process payment" }, 500);
  }
});

export default app;
