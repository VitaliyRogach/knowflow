import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const botId = request.nextUrl.searchParams.get("bot");
  const color = request.nextUrl.searchParams.get("color") ?? "#6366f1";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!botId) {
    return new NextResponse("// Missing bot parameter", {
      headers: { "Content-Type": "application/javascript" },
    });
  }

  const script = `
(function() {
  if (window.KnowFlowWidget) return;
  window.KnowFlowWidget = true;

  var botId = "${botId}";
  var accentColor = "${color}";
  var appUrl = "${appUrl}";

  var button = document.createElement("button");
  button.id = "knowflow-launcher";
  button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>';
  button.style.cssText = "position:fixed;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;box-shadow:0 4px 24px rgba(0,0,0,0.15);z-index:999999;display:flex;align-items:center;justify-content:center;transition:transform 0.2s;background:" + accentColor;
  button.onmouseover = function() { button.style.transform = "scale(1.05)"; };
  button.onmouseout = function() { button.style.transform = "scale(1)"; };

  var container = document.createElement("div");
  container.id = "knowflow-container";
  container.style.cssText = "position:fixed;bottom:96px;right:24px;width:380px;height:560px;max-height:calc(100vh - 120px);border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.15);z-index:999999;display:none;border:1px solid #e2e8f0";

  var iframe = document.createElement("iframe");
  iframe.src = appUrl + "/embed/" + botId;
  iframe.style.cssText = "width:100%;height:100%;border:none";
  iframe.title = "KnowFlow Chat";

  container.appendChild(iframe);
  document.body.appendChild(container);
  document.body.appendChild(button);

  var open = false;
  button.onclick = function() {
    open = !open;
    container.style.display = open ? "block" : "none";
  };
})();
`.trim();

  return new NextResponse(script, {
    headers: {
      "Content-Type": "application/javascript",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
