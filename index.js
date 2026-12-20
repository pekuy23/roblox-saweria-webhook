
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Roblox Saweria Webhook Aktif!", {
        headers: { "Content-Type": "text/plain" }
      });
    }

    if (request.method === "POST" && url.pathname === "/saweria") {
      try {
        const data = await request.json();

        const id = crypto.randomUUID();

        await env.SAWERIA_DONATIONS.put(
          id,
          JSON.stringify(data),
          { expirationTtl: 86400 }
        );

        return Response.json({
          success: true,
          message: "Donasi diterima"
        });
      } catch (error) {
        return Response.json({
          success: false,
          message: "Gagal menyimpan donasi"
        }, { status: 400 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};
