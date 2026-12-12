const PRODUCTS = {
  "1": { name: "Śrīmad-Bhāgavatam", price: 6999 },
  "2": { name: "Śrīmad Bhagavad-gītā", price: 299 },
  "3": { name: "Kṛṣṇa: The Supreme Personality of Godhead", price: 299 },
  "4": { name: "Nectar of Instruction", price: 99 },
  "5": { name: "Śrī Caitanya-caritāmṛta", price: 2499 },
  "6": { name: "Easy Journey to Other Planets", price: 79 },
  "7": { name: "Queen Kuntī’s Teachings", price: 99 },
  "8": { name: "Śrī Īśopaniṣad", price: 149 }
};

const DONATIONS = {
  bhagavatam: { name: "Sponsor Śrīmad-Bhāgavatam", amount: 9000 },
  chaitanya: { name: "Sponsor Śrī Caitanya-caritāmṛta", amount: 3000 },
  gita: { name: "Sponsor Bhagavad-gītā", amount: 300 }
};

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers }
  });

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || env.SITE_URL || "").replace(/\/$/, "");
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
  if (allowed && origin === allowed) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

async function sha512(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-512", bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function clean(value, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

function amountString(value) {
  return Number(value).toFixed(2);
}

async function supabase(env, table, options = {}) {
  const url = `${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${table}${options.query ? `?${options.query}` : ""}`;
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: {
      // Supabase sb_secret_* keys belong in apikey only; they are not JWTs.
      "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
      "Content-Type": "application/json",
      "Prefer": options.prefer || "return=representation"
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`Database operation failed (${response.status}): ${body.slice(0, 500)}`);
  return body ? JSON.parse(body) : [];
}

function payuEndpoint(env) {
  return env.PAYU_ENV === "production"
    ? "https://secure.payu.in/_payment"
    : "https://test.payu.in/_payment";
}

async function createOrder(request, env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ error: "The store database is not configured." }, 500);
  }
  if (!env.PAYU_KEY || !env.PAYU_SALT) {
    return json({ error: "Online payment is not configured yet. Please try again later." }, 503);
  }
  if (!env.SITE_URL) return json({ error: "Store website URL is not configured." }, 500);

  const body = await request.json();
  const customerInput = body.customer || {};
  const customer = {
    full_name: clean(customerInput.name, 100),
    email: clean(customerInput.email, 150).toLowerCase(),
    phone: clean(customerInput.phone, 20)
  };
  if (customer.full_name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
      !/^[0-9+\-\s()]{8,20}$/.test(customer.phone)) {
    return json({ error: "Please enter a valid name, email address and phone number." }, 400);
  }

  let items = [];
  let subtotal = 0;
  let productInfo = "";

  if (body.type === "donation") {
    let donation;
    if (body.donationId && DONATIONS[body.donationId]) {
      donation = DONATIONS[body.donationId];
      subtotal = donation.amount;
    } else {
      const amount = Number(body.amount);
      if (!Number.isFinite(amount) || amount < 1 || amount > 1000000) {
        return json({ error: "Please enter a valid contribution amount (₹1 to ₹10,00,000)." }, 400);
      }
      subtotal = Math.round(amount * 100) / 100;
      donation = { name: "Contribution towards spiritual literature distribution", amount: subtotal };
    }
    productInfo = donation.name;
    items = [{ id: `donation-${body.donationId || "custom"}`, name: donation.name, qty: 1, price: subtotal }];
  } else {
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
      return json({ error: "Your shopping bag is empty or invalid." }, 400);
    }
    for (const item of body.items) {
      const id = String(item.id);
      const product = PRODUCTS[id];
      const qty = Number(item.qty);
      if (!product || !Number.isInteger(qty) || qty < 1 || qty > 20) {
        return json({ error: "Your shopping bag contains an invalid item or quantity." }, 400);
      }
      subtotal += product.price * qty;
      items.push({ id, name: product.name, qty, price: product.price });
    }
    productInfo = items.length === 1 ? items[0].name : `The Speaking Books order (${items.length} items)`;
  }

  const orderNumber = `TSB${crypto.randomUUID().replace(/-/g, "").slice(0, 20).toUpperCase()}`;
  const customerRows = await supabase(env, "customers", {
    method: "POST",
    body: customer,
    prefer: "return=representation"
  });
  const customerId = customerRows?.[0]?.id;
  if (!customerId) throw new Error("Could not create customer record.");

  const orderRows = await supabase(env, "orders", {
    method: "POST",
    body: {
      order_number: orderNumber,
      customer_id: customerId,
      customer_name: customer.full_name,
      customer_email: customer.email,
      customer_phone: customer.phone,
      address_line1: clean(customerInput.address, 250),
      address_line2: "",
      city: clean(customerInput.city, 100),
      state: clean(customerInput.state, 100),
      postal_code: clean(customerInput.pincode, 20),
      country: "India",
      subtotal,
      shipping_fee: 0,
      total_amount: subtotal,
      currency: "INR",
      order_status: "pending",
      payment_status: "pending"
    },
    prefer: "return=representation"
  });
  const orderId = orderRows?.[0]?.id;
  if (!orderId) throw new Error("Could not create order record.");

  await supabase(env, "order_items", {
    method: "POST",
    body: items.map(item => ({
      order_id: orderId,
      product_id: String(item.id),
      product_name: item.name,
      quantity: item.qty,
      unit_price: item.price,
      line_total: item.price * item.qty
    }))
  });

  await supabase(env, "payments", {
    method: "POST",
    body: {
      order_id: orderId,
      provider: "payu",
      provider_transaction_id: orderNumber,
      payu_mihpayid: null,
      amount: subtotal,
      currency: "INR",
      payment_status: "pending"
    }
  });

  const amount = amountString(subtotal);
  const fields = {
    key: env.PAYU_KEY,
    txnid: orderNumber,
    amount,
    productinfo: productInfo,
    firstname: customer.full_name,
    email: customer.email,
    phone: customer.phone,
    surl: `${env.WORKER_URL || new URL(request.url).origin}/api/payu/return`,
    furl: `${env.WORKER_URL || new URL(request.url).origin}/api/payu/return`,
    udf1: orderNumber,
    udf2: "",
    udf3: "",
    udf4: "",
    udf5: ""
  };
  const hashString = [
    fields.key, fields.txnid, fields.amount, fields.productinfo,
    fields.firstname, fields.email, fields.udf1, fields.udf2,
    fields.udf3, fields.udf4, fields.udf5, "", "", "", "", "", env.PAYU_SALT
  ].join("|");
  fields.hash = await sha512(hashString);

  return json({ action: payuEndpoint(env), fields, orderId: orderNumber });
}

async function getOrderByNumber(env, orderNumber) {
  const rows = await supabase(env, "orders", {
    query: `order_number=eq.${encodeURIComponent(orderNumber)}&select=id,order_number,total_amount,payment_status,order_status`
  });
  return rows?.[0] || null;
}

async function handlePayUCallback(request, env) {
  const form = await request.formData();
  const data = Object.fromEntries(form.entries());
  const txnid = clean(data.txnid, 50);
  if (!txnid || !data.hash || !data.status) {
    return new Response("Invalid payment response.", { status: 400 });
  }

  const order = await getOrderByNumber(env, txnid);
  if (!order) return new Response("Order not found.", { status: 404 });

  const reverseParts = [
    env.PAYU_SALT,
    data.status || "",
    "", "", "", "", "",
    data.udf5 || "", data.udf4 || "", data.udf3 || "",
    data.udf2 || "", data.udf1 || "",
    data.email || "", data.firstname || "", data.productinfo || "",
    data.amount || "", data.txnid || "", data.key || ""
  ];
  let reverseString = reverseParts.join("|");
  if (data.additional_charges) reverseString = `${data.additional_charges}|${reverseString}`;
  const expectedHash = await sha512(reverseString);
  const amountMatches = amountString(Number(data.amount)) === amountString(Number(order.total_amount));
  const keyMatches = data.key === env.PAYU_KEY;
  const hashValid = safeEqual(expectedHash.toLowerCase(), String(data.hash).toLowerCase());

  if (!hashValid || !amountMatches || !keyMatches) {
    return new Response("Payment response could not be verified.", { status: 400 });
  }

  const callbackSaysSuccess = String(data.status).toLowerCase() === "success";
  if (order.payment_status !== "paid") {
    if (callbackSaysSuccess) {
      // A valid browser callback is not the final source of truth.
      // Confirm the transaction directly with PayU before marking it paid.
      await reconcileWithPayU(env, order);
    } else if (["failure", "failed"].includes(String(data.status).toLowerCase())) {
      await supabase(env, "payments", {
        method: "PATCH",
        query: `order_id=eq.${encodeURIComponent(order.id)}&provider=eq.payu`,
        body: {
          payment_status: "failed",
          payu_mihpayid: clean(data.mihpayid, 80),
          provider_transaction_id: txnid
        },
        prefer: "return=minimal"
      });
      await supabase(env, "orders", {
        method: "PATCH",
        query: `id=eq.${encodeURIComponent(order.id)}`,
        body: { payment_status: "failed" },
        prefer: "return=minimal"
      });
    }
  }

  const site = (env.SITE_URL || "").replace(/\/$/, "");
  const redirect = `${site}/?payment=return&order_id=${encodeURIComponent(txnid)}`;
  return Response.redirect(redirect, 303);
}


async function reconcileWithPayU(env, order) {
  if (!env.PAYU_KEY || !env.PAYU_SALT || !order?.order_number) return order;
  const command = "verify_payment";
  const var1 = order.order_number;
  const hash = await sha512(`${env.PAYU_KEY}|${command}|${var1}|${env.PAYU_SALT}`);
  const endpoint = env.PAYU_ENV === "production"
    ? "https://info.payu.in/merchant/postservice.php?form=2"
    : "https://test.payu.in/merchant/postservice.php?form=2";
  const form = new URLSearchParams({ key: env.PAYU_KEY, command, var1, hash });
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form
  });
  if (!response.ok) return order;
  const result = await response.json();
  const detail = result?.transaction_details?.[var1];
  if (!detail) return order;
  const providerStatus = String(detail.status || "").toLowerCase();
  const verifiedAmount = Number(detail.amount);
  const amountMatches = Number.isFinite(verifiedAmount) &&
    amountString(verifiedAmount) === amountString(Number(order.total_amount));
  if (providerStatus === "success" && amountMatches) {
    await supabase(env, "payments", {
      method: "PATCH",
      query: `order_id=eq.${encodeURIComponent(order.id)}&provider=eq.payu`,
      body: {
        payment_status: "success",
        payu_mihpayid: clean(detail.mihpayid, 80),
        provider_transaction_id: var1
      },
      prefer: "return=minimal"
    });
    await supabase(env, "orders", {
      method: "PATCH",
      query: `id=eq.${encodeURIComponent(order.id)}`,
      body: { payment_status: "paid", order_status: "confirmed" },
      prefer: "return=minimal"
    });
    return { ...order, payment_status: "paid", order_status: "confirmed" };
  }
  if (["failure", "failed"].includes(providerStatus)) {
    await supabase(env, "payments", {
      method: "PATCH",
      query: `order_id=eq.${encodeURIComponent(order.id)}&provider=eq.payu`,
      body: { payment_status: "failed" },
      prefer: "return=minimal"
    });
    await supabase(env, "orders", {
      method: "PATCH",
      query: `id=eq.${encodeURIComponent(order.id)}`,
      body: { payment_status: "failed" },
      prefer: "return=minimal"
    });
    return { ...order, payment_status: "failed" };
  }
  return order;
}

async function orderStatus(request, env) {
  const orderNumber = clean(new URL(request.url).searchParams.get("order_id"), 50);
  if (!orderNumber) return json({ error: "Missing order ID." }, 400);
  let order = await getOrderByNumber(env, orderNumber);
  if (!order) return json({ error: "Order not found." }, 404);
  if (order.payment_status === "pending") {
    try { order = await reconcileWithPayU(env, order); }
    catch (error) { console.error("PayU reconciliation error:", error?.message || error); }
  }
  return json({
    order: {
      order_number: order.order_number,
      payment_status: order.payment_status,
      order_status: order.order_status
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (request.method === "POST" && url.pathname === "/api/create-order") {
        const response = await createOrder(request, env);
        const headers = new Headers(response.headers);
        Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
        return new Response(response.body, { status: response.status, headers });
      }

      if (request.method === "POST" && url.pathname === "/api/payu/return") {
        return await handlePayUCallback(request, env);
      }

      if (request.method === "GET" && url.pathname === "/api/order-status") {
        const response = await orderStatus(request, env);
        const headers = new Headers(response.headers);
        Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
        return new Response(response.body, { status: response.status, headers });
      }

      if (request.method === "GET" && url.pathname === "/health") {
        return json({ ok: true, service: "The Speaking Books API" }, 200, cors);
      }

      return json({ error: "Not found." }, 404, cors);
    } catch (error) {
      console.error("Worker error:", error?.message || error);
      return json({ error: "Something went wrong while processing your request. Please contact the store." }, 500, cors);
    }
  }
};
