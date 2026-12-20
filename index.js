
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

        console.log("Donasi Saweria:", data);

        return Response.json({
          success: true,
          message: "Donasi diterima"
        });
      } catch (error) {
        return Response.json({
          success: false,
          message: "Data JSON tidak valid"
        }, { status: 400 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};
