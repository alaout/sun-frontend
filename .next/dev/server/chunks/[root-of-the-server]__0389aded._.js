module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/optimize/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
async function POST(request) {
    try {
        const contentType = request.headers.get("content-type") || "";
        console.log("[v0] Request content-type:", contentType);
        if (contentType.includes("text/html")) {
            const htmlContent = await request.text();
            const filename = request.headers.get("x-filename") || "uploaded.html";
            const filesize = request.headers.get("x-filesize") || htmlContent.length.toString();
            console.log("[v0] Processing HTML file:", filename);
            console.log("[v0] File size:", filesize, "bytes");
            // Simulate processing
            await new Promise((resolve)=>setTimeout(resolve, 1500));
            const analytics = generateAnalytics(filename, htmlContent);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                message: `Successfully analyzed HTML file: ${filename}`,
                analytics,
                data: {
                    filename,
                    size: Number.parseInt(filesize),
                    suggestions: [
                        "Add semantic HTML5 tags for better AI understanding",
                        "Include structured data markup",
                        "Optimize meta descriptions for search context"
                    ]
                }
            });
        } else if (contentType.includes("application/json")) {
            const body = await request.json();
            const url = body.url;
            if (!url) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "No URL provided in request body"
                }, {
                    status: 400
                });
            }
            console.log("[v0] Processing URL:", url);
            // Simulate processing
            await new Promise((resolve)=>setTimeout(resolve, 1500));
            const analytics = generateAnalytics(url, null);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                message: `Successfully analyzed URL: ${url}`,
                analytics,
                data: {
                    url,
                    suggestions: [
                        "Improve heading hierarchy for better context",
                        "Add FAQ schema markup",
                        "Enhance semantic content structure"
                    ]
                }
            });
        } else {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Unsupported content type. Expected application/json or text/html"
            }, {
                status: 400
            });
        }
    } catch (error) {
        console.error("[v0] Error processing request:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to process request",
            details: error instanceof Error ? error.message : "Unknown error"
        }, {
            status: 500
        });
    }
}
function generateAnalytics(title, content) {
    // In a real implementation, this would use AI to analyze the content
    // For now, we'll generate realistic mock data
    const baseScore = 65 + Math.random() * 20;
    return {
        score: Math.round(baseScore),
        title,
        metrics: {
            semanticClarity: Math.round(baseScore + (Math.random() * 10 - 5)),
            structureQuality: Math.round(baseScore + (Math.random() * 10 - 5)),
            contentRelevance: Math.round(baseScore + (Math.random() * 10 - 5)),
            aiReadability: Math.round(baseScore + (Math.random() * 10 - 5))
        },
        issues: [
            {
                id: "heading-hierarchy",
                severity: "high",
                description: "Improve heading hierarchy",
                suggestion: "Use proper H1-H6 tags in sequential order to help AI models understand content structure"
            },
            {
                id: "meta-description",
                severity: "medium",
                description: "Enhance meta descriptions",
                suggestion: "Add descriptive meta tags that clearly explain page content for better AI context understanding"
            },
            {
                id: "semantic-markup",
                severity: "medium",
                description: "Add semantic HTML5 elements",
                suggestion: "Use <article>, <section>, <nav> tags to provide clear content boundaries for AI parsing"
            },
            {
                id: "structured-data",
                severity: "low",
                description: "Include structured data",
                suggestion: "Add JSON-LD or schema.org markup to help AI models extract key information accurately"
            }
        ]
    };
} // import { NextRequest, NextResponse } from "next/server";
 // export async function POST(request: NextRequest) {
 //   const contentType = request.headers.get("content-type") || "";
 //   const body =
 //     contentType.includes("application/json")
 //       ? await request.json()
 //       : await request.text();
 //   const input =
 //     typeof body === "string" ? body : body.url || JSON.stringify(body);
 //   const backend = "http://localhost:8000/analyze";
 //   const res = await fetch(backend, {
 //     method: "POST",
 //     headers: { "Content-Type": "application/json" },
 //     body: JSON.stringify({ input }),
 //   });
 //   return NextResponse.json(await res.json());
 // }
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0389aded._.js.map