function bloatedOrderHandler(req) {
  if (req.user) {
    if (req.user.role === "admin" || req.user.role === "customer") {
      if (req.body && req.body.item && req.body.amount > 0) {
        if (req.body.paymentMethod === "UPI" || req.body.paymentMethod === "CARD") {
          console.log("[OLD] Order placed for:", req.body.item);
          return { status: 200, message: "Order successful" };
        } else {
          return { status: 400, message: "Invalid payment method" };
        }
      } else {
        return { status: 400, message: "Invalid order details" };
      }
    } else {
      return { status: 403, message: "Unauthorized role" };
    }
  } else {
    return { status: 401, message: "User not logged in" };
  }
}

function checkAuth(user) {
  if (!user) throw { status: 401, message: "User not logged in" };
  const allowedRoles = ["admin", "customer"];
  if (!allowedRoles.includes(user.role)) {
    throw { status: 403, message: "Unauthorized role" };
  }
}

function validateOrder(body) {
  if (!body || !body.item || body.amount <= 0) {
    throw { status: 400, message: "Invalid order details" };
  }
  const validPayments = ["UPI", "CARD"];
  if (!validPayments.includes(body.paymentMethod)) {
    throw { status: 400, message: "Invalid payment method" };
  }
}

class OrderService {
  static createOrder(user, orderData) {
    return {
      orderId: "ORD-" + Math.floor(Math.random() * 1000),
      customer: user.name,
      item: orderData.item,
      amount: orderData.amount,
      status: "Confirmed"
    };
  }
}

function createOrderController(req) {
  try {
    checkAuth(req.user);
    validateOrder(req.body);
    const receipt = OrderService.createOrder(req.user, req.body);
    console.log("[REFACTORED] Order placed:", receipt);
    return { status: 200, data: receipt };
  } catch (error) {
    console.log("[ERROR]:", error.message);
    return { status: error.status || 500, message: error.message };
  }
}


const sampleRequest = {
  user: { name: "Amit", role: "customer" },
  body: { item: "Laptop Stand", amount: 1200, paymentMethod: "UPI" }
};

createOrderController(sampleRequest);