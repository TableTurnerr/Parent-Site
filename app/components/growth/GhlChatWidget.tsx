// GoHighLevel chat widget from the main TABLETURNERR LLC sub-account (location TQpA2KPSswMnnHHaUdyx).
// This is the "A2P Compliance Chat Widget Marketing" widget: it is the SMS opt-in mechanism for TableTurnerr's own
// A2P 10DLC registration, so it must load on the public brand URL (every marketing page). Keep the snippet exactly
// as GHL generates it, and change consent copy only inside GHL (Sites > Chat Widget), never here.
// The site CSP in next.config.ts allows the widgets.leadconnectorhq.com / *.leadconnectorhq.com origins it needs.
import Script from "next/script";

export const GHL_CHAT_WIDGET_ID = "6b183ed7fa528182611e6af3";

export default function GhlChatWidget() {
  return (
    <Script
      id="ghl-chat-widget"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id={GHL_CHAT_WIDGET_ID}
      strategy="afterInteractive"
    />
  );
}
