import { createFileRoute } from "@tanstack/react-router";

function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function asCleanString(val: unknown): string {
  if (typeof val === "string") return val.trim();
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean).join(", ");
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return "";
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const contentType = request.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            return jsonResponse({ ok: false, error: "Invalid request format." }, 400);
          }

          let body: Record<string, unknown>;
          try {
            body = (await request.json()) as Record<string, unknown>;
          } catch {
            return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
          }

          const { getClientIp, verifyBotSubmission } = await import("@/lib/bot-protection.server");
          const botCheck = verifyBotSubmission(request, body);
          if (!botCheck.ok) {
            const headers =
              botCheck.status === 429 ? { "retry-after": "60" } : undefined;
            return jsonResponse(
              { ok: false, error: botCheck.error || "Request blocked." },
              botCheck.status,
              headers,
            );
          }

          const formSource = asCleanString(body.formSource) || "Website Form";
          const name = asCleanString(body.name);
          const email = asCleanString(body.email);
          const phone = asCleanString(body.phone);

          const reservedKeys = new Set([
            "formSource",
            "name",
            "email",
            "phone",
            "website",
            "_gotcha",
            "company_url",
            "botToken",
            "botAnswer",
          ]);

          const fieldLabels: Record<string, string> = {
            service: "Service Needed",
            services: "Service(s) of Interest",
            message: "Project Scope / Message",
            description: "Project Description",
            additionalDetails: "Additional Details",
            cityZip: "Service Area (City & Zip)",
            propertyAddress: "Property Address",
            cityStateZip: "City, State, ZIP",
            propertyType: "Property Type",
            preferredContact: "Preferred Contact Method",
            contactMethod: "Preferred Contact Method",
            surfaces: "Surface Materials",
            approxSize: "Approximate Area Size",
            timeline: "Target Timeline",
            hearAbout: "How Did You Hear About Us?",
            bestTime: "Best Time to Reach",
          };

          const extraFields = Object.entries(body)
            .filter(([key]) => !reservedKeys.has(key))
            .map(([key, val]) => ({
              label: fieldLabels[key] || key,
              value: asCleanString(val),
            }))
            .filter((item) => item.value.length > 0);

          const { sendContactEmail } = await import("@/lib/mailer.server");
          await sendContactEmail({
            formSource,
            name,
            email,
            phone,
            fields: extraFields,
            submittedFromIp: getClientIp(request),
          });

          return jsonResponse({ ok: true, message: "Your request has been sent successfully." }, 200);
        } catch (err) {
          console.error("Contact API submission error:", err);
          return jsonResponse(
            {
              ok: false,
              error:
                "We couldn't send your message right now. Please call (704) 516-9509 directly or try again shortly.",
            },
            500,
          );
        }
      },
    },
  },
});
