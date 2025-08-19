(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/ai/flows/data:559918 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40741b581145368cd83726c37795a3ce61d0e90e18":"getJiraAssignees"},"src/ai/flows/get-jira-assignees.ts",""] */ __turbopack_context__.s({
    "getJiraAssignees": (()=>getJiraAssignees)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getJiraAssignees = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40741b581145368cd83726c37795a3ce61d0e90e18", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getJiraAssignees"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vZ2V0LWppcmEtYXNzaWduZWVzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlxuJ3VzZSBzZXJ2ZXInO1xuXG4vKipcbiAqIEBmaWxlT3ZlcnZpZXcgQSBmbG93IHRvIGZldGNoIGFsbCB1bmlxdWUgYXNzaWduZWVzIGZyb20gYSBKaXJhIHByb2plY3QuXG4gKlxuICogLSBnZXRKaXJhQXNzaWduZWVzIC0gRmV0Y2hlcyBhbmQgcmV0dXJucyBhIGxpc3Qgb2YgdW5pcXVlIGFzc2lnbmVlcy5cbiAqIC0gR2V0SmlyYUFzc2lnbmVlc0lucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBmdW5jdGlvbi5cbiAqIC0gR2V0SmlyYUFzc2lnbmVlc091dHB1dCAtIFRoZSByZXR1cm4gdHlwZSBmb3IgdGhlIGZ1bmN0aW9uLlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgeyBzZWFyY2hKaXJhIH0gZnJvbSAnQC9saWIvYWN0aW9ucyc7XG5pbXBvcnQgdHlwZSB7IEppcmFBc3NpZ25lZSB9IGZyb20gJ0AvbGliL3R5cGVzJztcblxuLy8gU2NoZW1hc1xuY29uc3QgR2V0SmlyYUFzc2lnbmVlc0lucHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBqaXJhUHJvamVjdEtleTogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSBKaXJhIHByb2plY3Qga2V5IHRvIGZldGNoIHVzZXJzIGZyb20gKGUuZy4sICdQSE9FTklYJykuXCIpLFxuICBqaXJhVXJsOiB6LnN0cmluZygpLFxuICBqaXJhRW1haWw6IHouc3RyaW5nKCksXG4gIGppcmFBcGlUb2tlbjogei5zdHJpbmcoKSxcbn0pO1xuZXhwb3J0IHR5cGUgR2V0SmlyYUFzc2lnbmVlc0lucHV0ID0gei5pbmZlcjx0eXBlb2YgR2V0SmlyYUFzc2lnbmVlc0lucHV0U2NoZW1hPjtcblxuY29uc3QgR2V0SmlyYUFzc2lnbmVlc091dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgYXNzaWduZWVzOiB6LmFycmF5KHoub2JqZWN0KHtcbiAgICBhY2NvdW50SWQ6IHouc3RyaW5nKCksXG4gICAgZGlzcGxheU5hbWU6IHouc3RyaW5nKCksXG4gICAgYXZhdGFyVXJsczogei5yZWNvcmQoei5zdHJpbmcoKSksXG4gIH0pKS5kZXNjcmliZSgnQSBsaXN0IG9mIHVuaXF1ZSBhc3NpZ25lZXMgaW4gdGhlIHByb2plY3QuJyksXG4gIGVycm9yOiB6LnN0cmluZygpLm9wdGlvbmFsKCksXG59KTtcbmV4cG9ydCB0eXBlIEdldEppcmFBc3NpZ25lZXNPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBHZXRKaXJhQXNzaWduZWVzT3V0cHV0U2NoZW1hPjtcblxuXG5jb25zdCBnZXRKaXJhQXNzaWduZWVzRmxvdyA9IGFpLmRlZmluZUZsb3coXG4gIHtcbiAgICBuYW1lOiAnZ2V0SmlyYUFzc2lnbmVlc0Zsb3cnLFxuICAgIGlucHV0U2NoZW1hOiBHZXRKaXJhQXNzaWduZWVzSW5wdXRTY2hlbWEsXG4gICAgb3V0cHV0U2NoZW1hOiBHZXRKaXJhQXNzaWduZWVzT3V0cHV0U2NoZW1hLFxuICB9LFxuICBhc3luYyAoeyBqaXJhUHJvamVjdEtleSwgamlyYVVybCwgamlyYUVtYWlsLCBqaXJhQXBpVG9rZW4gfSkgPT4ge1xuICAgIFxuICAgIGlmICghamlyYVVybCB8fCAhamlyYUVtYWlsIHx8ICFqaXJhQXBpVG9rZW4gfHwgIWppcmFQcm9qZWN0S2V5KSB7XG4gICAgICAgIHJldHVybiB7IGFzc2lnbmVlczogW10sIGVycm9yOiAnSmlyYSBjb25maWd1cmF0aW9uIGlzIG1pc3NpbmcuJyB9O1xuICAgIH1cblxuICAgIGNvbnN0IHNlYXJjaFJlc3VsdCA9IGF3YWl0IHNlYXJjaEppcmEoe1xuICAgICAganFsOiBgcHJvamVjdCA9IFwiJHtqaXJhUHJvamVjdEtleX1cIiBBTkQgYXNzaWduZWUgaXMgbm90IEVNUFRZYCxcbiAgICAgIGppcmFVcmwsXG4gICAgICBqaXJhRW1haWwsXG4gICAgICBqaXJhQXBpVG9rZW4sXG4gICAgfSk7XG4gICAgXG4gICAgaWYgKCdlcnJvcicgaW4gc2VhcmNoUmVzdWx0KSB7XG4gICAgICByZXR1cm4geyBhc3NpZ25lZXM6IFtdLCBlcnJvcjogc2VhcmNoUmVzdWx0LmVycm9yIH07XG4gICAgfVxuICAgIFxuICAgIGNvbnN0IGFzc2lnbmVlTWFwID0gbmV3IE1hcDxzdHJpbmcsIEppcmFBc3NpZ25lZT4oKTtcbiAgICBzZWFyY2hSZXN1bHQuZm9yRWFjaChpc3N1ZSA9PiB7XG4gICAgICBpZiAoaXNzdWUuYXNzaWduZWUgJiYgaXNzdWUuYXNzaWduZWUuYWNjb3VudElkKSB7XG4gICAgICAgIGFzc2lnbmVlTWFwLnNldChpc3N1ZS5hc3NpZ25lZS5hY2NvdW50SWQsIGlzc3VlLmFzc2lnbmVlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBcbiAgICBjb25zdCB1bmlxdWVBc3NpZ25lZXMgPSBBcnJheS5mcm9tKGFzc2lnbmVlTWFwLnZhbHVlcygpKTtcbiAgICBcbiAgICByZXR1cm4geyBhc3NpZ25lZXM6IHVuaXF1ZUFzc2lnbmVlcyB9O1xuICB9XG4pO1xuXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRKaXJhQXNzaWduZWVzKGlucHV0OiBHZXRKaXJhQXNzaWduZWVzSW5wdXQpOiBQcm9taXNlPEdldEppcmFBc3NpZ25lZXNPdXRwdXQ+IHtcbiAgcmV0dXJuIGdldEppcmFBc3NpZ25lZXNGbG93KGlucHV0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiNFNBeUVzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:2e3da6 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40ef4c33d27a3efed516b38256ff74e19e58ebda32":"runStandupFlow"},"src/ai/flows/start-standup-flow.ts",""] */ __turbopack_context__.s({
    "runStandupFlow": (()=>runStandupFlow)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var runStandupFlow = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40ef4c33d27a3efed516b38256ff74e19e58ebda32", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "runStandupFlow"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc3RhcnQtc3RhbmR1cC1mbG93LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlxuJ3VzZSBzZXJ2ZXInO1xuXG4vKipcbiAqIEBmaWxlT3ZlcnZpZXcgQW4gQUkgZmxvdyB0byBzdGFydCBhIGRhaWx5IHN0YW5kdXAgbWVldGluZy5cbiAqXG4gKiAtIHJ1blN0YW5kdXBGbG93IC0gRmV0Y2hlcyB0ZWFtIG1lbWJlcnMgZnJvbSBKaXJhIGFuZCBnZW5lcmF0ZXMgYSB3ZWxjb21lIG1lc3NhZ2UuXG4gKiAtIFN0YXJ0U3RhbmR1cElucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBmbG93LlxuICogLSBTdGFydFN0YW5kdXBPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBmbG93LlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgeyBzZWFyY2hKaXJhIH0gZnJvbSAnQC9saWIvYWN0aW9ucyc7XG5pbXBvcnQgeyB0ZXh0VG9TcGVlY2ggfSBmcm9tICcuL3RleHQtdG8tc3BlZWNoJztcbmltcG9ydCB7IGdvb2dsZUFJIH0gZnJvbSAnQGdlbmtpdC1haS9nb29nbGVhaSc7XG5cbi8vIFNjaGVtYXNcbmNvbnN0IFN0YXJ0U3RhbmR1cElucHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBqaXJhUHJvamVjdEtleTogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSBKaXJhIHByb2plY3Qga2V5IHRvIGZldGNoIHVzZXJzIGZyb20gKGUuZy4sICdQSE9FTklYJykuXCIpLFxuICBqaXJhVXJsOiB6LnN0cmluZygpLFxuICBqaXJhRW1haWw6IHouc3RyaW5nKCksXG4gIGppcmFBcGlUb2tlbjogei5zdHJpbmcoKSxcbn0pO1xuZXhwb3J0IHR5cGUgU3RhcnRTdGFuZHVwSW5wdXQgPSB6LmluZmVyPHR5cGVvZiBTdGFydFN0YW5kdXBJbnB1dFNjaGVtYT47XG5cbmNvbnN0IFN0YXJ0U3RhbmR1cE91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgcGFydGljaXBhbnRzOiB6LmFycmF5KHouc3RyaW5nKCkpLmRlc2NyaWJlKCdBIGxpc3Qgb2YgcGFydGljaXBhbnQgbmFtZXMgZmV0Y2hlZCBmcm9tIEppcmEuJyksXG4gIHdlbGNvbWVBdWRpbzogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSB3ZWxjb21lIGF1ZGlvIGFzIGEgZGF0YSBVUkkuXCIpLFxufSk7XG5leHBvcnQgdHlwZSBTdGFydFN0YW5kdXBPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBTdGFydFN0YW5kdXBPdXRwdXRTY2hlbWE+O1xuXG5cbi8vIFRvb2wgdG8gZ2V0IHVzZXJzIGZyb20gYSBKaXJhIHByb2plY3RcbmNvbnN0IGdldEppcmFVc2Vyc1Rvb2wgPSBhaS5kZWZpbmVUb29sKFxuICB7XG4gICAgbmFtZTogJ2dldEppcmFVc2VycycsXG4gICAgZGVzY3JpcHRpb246ICdHZXRzIGEgdW5pcXVlIGxpc3Qgb2YgdXNlcnMgYXNzaWduZWQgdG8gaXNzdWVzIGluIGEgc3BlY2lmaWMgSmlyYSBwcm9qZWN0LicsXG4gICAgaW5wdXRTY2hlbWE6IHoub2JqZWN0KHtcbiAgICAgIGpxbDogei5zdHJpbmcoKSxcbiAgICAgIGppcmFVcmw6IHouc3RyaW5nKCksXG4gICAgICBqaXJhRW1haWw6IHouc3RyaW5nKCksXG4gICAgICBqaXJhQXBpVG9rZW46IHouc3RyaW5nKCksXG4gICAgfSksXG4gICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICB1c2Vyczogei5hcnJheSh6LnN0cmluZygpKSxcbiAgICB9KSxcbiAgfSxcbiAgYXN5bmMgKHsganFsLCBqaXJhVXJsLCBqaXJhRW1haWwsIGppcmFBcGlUb2tlbiB9KSA9PiB7XG4gICAgY29uc3Qgc2VhcmNoUmVzdWx0ID0gYXdhaXQgc2VhcmNoSmlyYSh7IGpxbCwgamlyYVVybCwgamlyYUVtYWlsLCBqaXJhQXBpVG9rZW4gfSk7XG4gICAgXG4gICAgaWYgKCdlcnJvcicgaW4gc2VhcmNoUmVzdWx0KSB7XG4gICAgICAvLyBSZXR1cm4gYW4gZW1wdHkgbGlzdCBpZiB0aGVyZSdzIGFuIGVycm9yLCB0aGUgZmxvdyBjYW4gaGFuZGxlIGl0XG4gICAgICByZXR1cm4geyB1c2VyczogW10gfTtcbiAgICB9XG4gICAgXG4gICAgY29uc3QgdXNlclNldCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIHNlYXJjaFJlc3VsdC5mb3JFYWNoKGlzc3VlID0+IHtcbiAgICAgIC8vIFRoZSBhc3NpZ25lZSBmaWVsZCBpcyBhbiBvYmplY3Qgd2l0aCBhIGRpc3BsYXlOYW1lIHByb3BlcnR5XG4gICAgICBpZiAoaXNzdWUuYXNzaWduZWUgJiYgaXNzdWUuYXNzaWduZWUuZGlzcGxheU5hbWUpIHtcbiAgICAgICAgdXNlclNldC5hZGQoaXNzdWUuYXNzaWduZWUuZGlzcGxheU5hbWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIFxuICAgIHJldHVybiB7IHVzZXJzOiBBcnJheS5mcm9tKHVzZXJTZXQpIH07XG4gIH1cbik7XG5cblxuLy8gTWFpbiBmbG93XG5jb25zdCBzdGFuZHVwQ29uZHVjdG9yRmxvdyA9IGFpLmRlZmluZUZsb3coXG4gIHtcbiAgICBuYW1lOiAnc3RhbmR1cENvbmR1Y3RvckZsb3cnLFxuICAgIGlucHV0U2NoZW1hOiBTdGFydFN0YW5kdXBJbnB1dFNjaGVtYSxcbiAgICBvdXRwdXRTY2hlbWE6IFN0YXJ0U3RhbmR1cE91dHB1dFNjaGVtYSxcbiAgfSxcbiAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgLy8gU3RlcCAxOiBHZXQgbGlzdCBvZiB1c2VycyBmcm9tIEppcmFcbiAgICBjb25zdCB7IHVzZXJzIH0gPSBhd2FpdCBnZXRKaXJhVXNlcnNUb29sKHtcbiAgICAgIGpxbDogYHByb2plY3QgPSBcIiR7aW5wdXQuamlyYVByb2plY3RLZXl9XCIgQU5EIGFzc2lnbmVlIGlzIG5vdCBFTVBUWSBPUkRFUiBCWSB1cGRhdGVkIERFU0NgLFxuICAgICAgLi4uaW5wdXQsXG4gICAgfSk7XG4gICAgXG4gICAgbGV0IHBhcnRpY2lwYW50cyA9IHVzZXJzO1xuICAgIGlmIChwYXJ0aWNpcGFudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAvLyBGYWxsYmFjayB0byBkdW1teSB1c2VycyBpZiBKaXJhIHNlYXJjaCBmYWlscyBvciByZXR1cm5zIG5vIG9uZVxuICAgICAgcGFydGljaXBhbnRzID0gWydSaXRpaycsICdKYW5lJ107XG4gICAgfVxuXG5cbiAgICAvLyBTdGVwIDI6IEdlbmVyYXRlIGEgd2VsY29tZSBtZXNzYWdlIHdpdGggdGhlIGZpcnN0IHVzZXIncyBuYW1lXG4gICAgY29uc3QgZmlyc3RVc2VyID0gcGFydGljaXBhbnRzWzBdO1xuICAgIGxldCB3ZWxjb21lVGV4dCA9IGBIZWxsbyB0ZWFtLCBsZXQncyBzdGFydCB0aGUgc3RhbmR1cC4gS2lja2luZyBvZmYgd2l0aCAke2ZpcnN0VXNlcn0uIFdoYXQgZGlkIHlvdSBkbyB5ZXN0ZXJkYXksIHdoYXQgYXJlIHlvdSBkb2luZyB0b2RheSwgYW5kIGFyZSB0aGVyZSBhbnkgYmxvY2tlcnM/YDtcblxuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHByb21wdCA9IGBZb3UgYXJlIGFuIGVmZmljaWVudCBzdGFuZHVwIG1lZXRpbmcgZmFjaWxpdGF0b3IuIFxuICAgICAgICBZb3VyIHRvbmUgaXMgZnJpZW5kbHkgYnV0IGRpcmVjdC5cbiAgICAgICAgU3RhcnQgdGhlIG1lZXRpbmcgYnkgd2VsY29taW5nIHRoZSB0ZWFtIGFuZCB0aGVuIHByb21wdCB0aGUgZmlyc3QgcGVyc29uIGZvciB0aGVpciB1cGRhdGUuXG4gICAgICAgIFRoZSBwcm9tcHQgc2hvdWxkIGFzayB3aGF0IHRoZXkgZGlkLCB3aGF0IHRoZXkgcGxhbiB0byBkbyBuZXh0LCBhbmQgaWYgdGhleSBoYXZlIGJsb2NrZXJzLlxuICAgICAgICBcbiAgICAgICAgVGhlIGZpcnN0IHBlcnNvbiB0byBnaXZlIGFuIHVwZGF0ZSBpcyB7e2ZpcnN0VXNlcn19LmA7XG5cbiAgICAgICAgY29uc3QgeyB0ZXh0OiBnZW5lcmF0ZWRUZXh0IH0gPSBhd2FpdCBhaS5nZW5lcmF0ZSh7XG4gICAgICAgICAgICBwcm9tcHQ6IHByb21wdCxcbiAgICAgICAgICAgIG1vZGVsOiBnb29nbGVBSS5tb2RlbChcImdlbWluaS0xLjUtZmxhc2hcIiksXG4gICAgICAgICAgICBjb250ZXh0OiB7XG4gICAgICAgICAgICAgICAgZmlyc3RVc2VyLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNvbmZpZzogeyB0ZW1wZXJhdHVyZTogMC41IH0sXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChnZW5lcmF0ZWRUZXh0KSB7XG4gICAgICAgICAgICB3ZWxjb21lVGV4dCA9IGdlbmVyYXRlZFRleHQ7XG4gICAgICAgIH1cblxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiQUkgd2VsY29tZSBtZXNzYWdlIGdlbmVyYXRpb24gZmFpbGVkLiBVc2luZyBmYWxsYmFjay5cIiwgZSk7XG4gICAgICAgIC8vIFdlIGFscmVhZHkgaGF2ZSBhIGZhbGxiYWNrIGB3ZWxjb21lVGV4dGAgZGVmaW5lZCwgc28gd2UganVzdCBsb2cgdGhlIGVycm9yIGFuZCBjb250aW51ZS5cbiAgICB9XG4gICAgXG5cbiAgICAvLyBTdGVwIDM6IENvbnZlcnQgdGhlIHdlbGNvbWUgbWVzc2FnZSB0byBzcGVlY2hcbiAgICBsZXQgd2VsY29tZUF1ZGlvID0gJyc7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgdHRzUmVzdWx0ID0gYXdhaXQgdGV4dFRvU3BlZWNoKHdlbGNvbWVUZXh0KTtcbiAgICAgICAgaWYgKHR0c1Jlc3VsdC5hdWRpbyAmJiAhdHRzUmVzdWx0LmVycm9yKSB7XG4gICAgICAgICAgICB3ZWxjb21lQXVkaW8gPSB0dHNSZXN1bHQuYXVkaW87XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgY29uc29sZS53YXJuKFwiVGV4dC10by1zcGVlY2ggY29udmVyc2lvbiBmYWlsZWQuXCIsIHR0c1Jlc3VsdC5lcnJvcik7XG4gICAgICAgIH1cbiAgICB9IGNhdGNoKGUpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiVGV4dC10by1zcGVlY2ggZmxvdyBmYWlsZWQuIFByb2NlZWRpbmcgd2l0aG91dCBhdWRpby5cIiwgZSk7XG4gICAgfVxuICAgIFxuXG4gICAgLy8gU3RlcCA0OiBSZXR1cm4gdGhlIHBhcnRpY2lwYW50cyBhbmQgdGhlIHdlbGNvbWUgYXVkaW9cbiAgICByZXR1cm4ge1xuICAgICAgcGFydGljaXBhbnRzOiBwYXJ0aWNpcGFudHMsXG4gICAgICB3ZWxjb21lQXVkaW86IHdlbGNvbWVBdWRpbyxcbiAgICB9O1xuICB9XG4pO1xuXG5cbi8vIEV4cG9ydGVkIGZ1bmN0aW9uIHRvIGJlIGNhbGxlZCBmcm9tIHRoZSBjbGllbnRcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5TdGFuZHVwRmxvdyhpbnB1dDogU3RhcnRTdGFuZHVwSW5wdXQpOiBQcm9taXNlPFN0YXJ0U3RhbmR1cE91dHB1dD4ge1xuICByZXR1cm4gc3RhbmR1cENvbmR1Y3RvckZsb3coaW5wdXQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiIwU0FpSnNCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:acef12 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40a3980f33a4dfac60f5dd9ef5217430bb00abc458":"textToSpeech"},"src/ai/flows/text-to-speech.ts",""] */ __turbopack_context__.s({
    "textToSpeech": (()=>textToSpeech)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var textToSpeech = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40a3980f33a4dfac60f5dd9ef5217430bb00abc458", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "textToSpeech"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdGV4dC10by1zcGVlY2gudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXG4ndXNlIHNlcnZlcic7XG5cbi8qKlxuICogQGZpbGVPdmVydmlldyBBIGZsb3cgdG8gY29udmVydCB0ZXh0IHRvIHNwZWVjaC5cbiAqXG4gKiAtIHRleHRUb1NwZWVjaCAtIEEgZnVuY3Rpb24gdGhhdCB0YWtlcyB0ZXh0IGFuZCBjb252ZXJ0cyBpdCB0byBhdWRpby5cbiAqIC0gVGV4dFRvU3BlZWNoSW5wdXQgLSBUaGUgaW5wdXQgdHlwZSBmb3IgdGhlIHRleHRUb1NwZWVjaCBmdW5jdGlvbi5cbiAqIC0gVGV4dFRvU3BlZWNoT3V0cHV0IC0gVGhlIHJldHVybiB0eXBlIGZvciB0aGUgdGV4dFRvU3BlZWNoIGZ1bmN0aW9uLlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgd2F2IGZyb20gJ3dhdic7XG5pbXBvcnQgeyBnb29nbGVBSSB9IGZyb20gJ0BnZW5raXQtYWkvZ29vZ2xlYWknO1xuXG4vLyBJbnB1dCBhbmQgT3V0cHV0IFNjaGVtYXNcbmNvbnN0IFRleHRUb1NwZWVjaElucHV0U2NoZW1hID0gei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSB0ZXh0IHRvIGJlIGNvbnZlcnRlZCB0byBzcGVlY2guIEZvciBtdWx0aXBsZSBzcGVha2VycywgdXNlIHRoZSBmb3JtYXQgJ1NwZWFrZXIxOiBtZXNzYWdlLiBTcGVha2VyMjogbWVzc2FnZS4nXCIpO1xuZXhwb3J0IHR5cGUgVGV4dFRvU3BlZWNoSW5wdXQgPSB6LmluZmVyPHR5cGVvZiBUZXh0VG9TcGVlY2hJbnB1dFNjaGVtYT47XG5cbmNvbnN0IFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgYXVkaW86IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJUaGUgYXVkaW8gcmVzcG9uc2UgYXMgYSBkYXRhIFVSSSAoZS5nLiwgJ2RhdGE6YXVkaW8vd2F2O2Jhc2U2NCwuLi4nKS5cIiksXG4gIGVycm9yOiB6LnN0cmluZygpLm9wdGlvbmFsKCkuZGVzY3JpYmUoJ0FuIGVycm9yIG1lc3NhZ2UgaWYgYXVkaW8gZ2VuZXJhdGlvbiBmYWlsZWQuJyksXG59KTtcbmV4cG9ydCB0eXBlIFRleHRUb1NwZWVjaE91dHB1dCA9IHouaW5mZXI8dHlwZW9mIFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYT47XG5cbi8vIEhlbHBlciB0byBjb252ZXJ0IHJhdyBQQ00gYXVkaW8gYnVmZmVyIHRvIGEgQmFzZTY0IGVuY29kZWQgV0FWIGZpbGVcbmFzeW5jIGZ1bmN0aW9uIHRvV2F2KFxuICBwY21EYXRhOiBCdWZmZXIsXG4gIGNoYW5uZWxzID0gMSxcbiAgcmF0ZSA9IDI0MDAwLFxuICBzYW1wbGVXaWR0aCA9IDJcbik6IFByb21pc2U8c3RyaW5nPiB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgY29uc3Qgd3JpdGVyID0gbmV3IHdhdi5Xcml0ZXIoe1xuICAgICAgY2hhbm5lbHMsXG4gICAgICBzYW1wbGVSYXRlOiByYXRlLFxuICAgICAgYml0RGVwdGg6IHNhbXBsZVdpZHRoICogOCxcbiAgICB9KTtcblxuICAgIGNvbnN0IGJ1ZnM6IGFueVtdID0gW107XG4gICAgd3JpdGVyLm9uKCdlcnJvcicsIHJlamVjdCk7XG4gICAgd3JpdGVyLm9uKCdkYXRhJywgKGQpID0+IHtcbiAgICAgIGJ1ZnMucHVzaChkKTtcbiAgICB9KTtcbiAgICB3cml0ZXIub24oJ2VuZCcsICgpID0+IHtcbiAgICAgIHJlc29sdmUoQnVmZmVyLmNvbmNhdChidWZzKS50b1N0cmluZygnYmFzZTY0JykpO1xuICAgIH0pO1xuXG4gICAgd3JpdGVyLndyaXRlKHBjbURhdGEpO1xuICAgIHdyaXRlci5lbmQoKTtcbiAgfSk7XG59XG5cbi8vIE1haW4gVGV4dC10by1TcGVlY2ggRmxvd1xuY29uc3QgdGV4dFRvU3BlZWNoRmxvdyA9IGFpLmRlZmluZUZsb3coXG4gIHtcbiAgICBuYW1lOiAndGV4dFRvU3BlZWNoRmxvdycsXG4gICAgaW5wdXRTY2hlbWE6IFRleHRUb1NwZWVjaElucHV0U2NoZW1hLFxuICAgIG91dHB1dFNjaGVtYTogVGV4dFRvU3BlZWNoT3V0cHV0U2NoZW1hLFxuICB9LFxuICBhc3luYyAodGV4dCkgPT4ge1xuICAgIGlmICghdGV4dCkge1xuICAgICAgcmV0dXJuIHsgYXVkaW86ICcnLCBlcnJvcjogJ05vIHRleHQgd2FzIHByb3ZpZGVkIGZvciBzcGVlY2ggY29udmVyc2lvbi4nIH07XG4gICAgfVxuICAgIFxuICAgIC8vIENoZWNrIGlmIHRoZSBwcm9tcHQgaXMgZm9yIG11bHRpcGxlIHNwZWFrZXJzXG4gICAgY29uc3QgaXNNdWx0aVNwZWFrZXIgPSB0ZXh0LmluY2x1ZGVzKCdTcGVha2VyMTonKSB8fCB0ZXh0LmluY2x1ZGVzKCdTcGVha2VyMjonKTtcbiAgICBcbiAgICBjb25zdCBzcGVlY2hDb25maWc6IGFueSA9IHtcbiAgICAgIHJlc3BvbnNlTW9kYWxpdGllczogWydBVURJTyddLFxuICAgIH07XG5cbiAgICBpZiAoaXNNdWx0aVNwZWFrZXIpIHtcbiAgICAgICAgc3BlZWNoQ29uZmlnLnNwZWVjaENvbmZpZyA9IHtcbiAgICAgICAgICAgICBtdWx0aVNwZWFrZXJWb2ljZUNvbmZpZzoge1xuICAgICAgICAgICAgICAgIHNwZWFrZXJWb2ljZUNvbmZpZ3M6IFtcbiAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgc3BlYWtlcjogJ1NwZWFrZXIxJyxcbiAgICAgICAgICAgICAgICAgICAgdm9pY2VDb25maWc6IHtcbiAgICAgICAgICAgICAgICAgICAgICBwcmVidWlsdFZvaWNlQ29uZmlnOiB7IHZvaWNlTmFtZTogJ0FsZ2VuaWInIH0sIC8vIEFzc2lzdGFudCB2b2ljZVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgc3BlYWtlcjogJ1NwZWFrZXIyJyxcbiAgICAgICAgICAgICAgICAgICAgdm9pY2VDb25maWc6IHtcbiAgICAgICAgICAgICAgICAgICAgICBwcmVidWlsdFZvaWNlQ29uZmlnOiB7IHZvaWNlTmFtZTogJ0FjaGVybmFyJyB9LCAvLyBBIGRpZmZlcmVudCB2b2ljZSBmb3IgdmFyaWF0aW9uXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgICAgc3BlZWNoQ29uZmlnLnNwZWVjaENvbmZpZyA9IHtcbiAgICAgICAgICAgIHZvaWNlQ29uZmlnOiB7XG4gICAgICAgICAgICAgICAgcHJlYnVpbHRWb2ljZUNvbmZpZzogeyB2b2ljZU5hbWU6ICdBbGdlbmliJyB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICAgIC8vIENvbnZlcnQgdGhlIGdlbmVyYXRlZCB0ZXh0IHJlc3BvbnNlIHRvIHNwZWVjaC5cbiAgICAgICAgY29uc3QgeyBtZWRpYSB9ID0gYXdhaXQgYWkuZ2VuZXJhdGUoe1xuICAgICAgICAgIG1vZGVsOiBnb29nbGVBSS5tb2RlbCgnZ2VtaW5pLTIuNS1mbGFzaC1wcmV2aWV3LXR0cycpLFxuICAgICAgICAgIGNvbmZpZzogc3BlZWNoQ29uZmlnLFxuICAgICAgICAgIHByb21wdDogdGV4dCxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKCFtZWRpYSB8fCAhbWVkaWEudXJsKSB7XG4gICAgICAgICAgIHJldHVybiB7IGF1ZGlvOiAnJywgZXJyb3I6ICdObyBhdWRpbyBtZWRpYSB3YXMgcmV0dXJuZWQgZnJvbSB0aGUgVFRTIG1vZGVsLid9O1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgYXVkaW9CdWZmZXIgPSBCdWZmZXIuZnJvbShcbiAgICAgICAgICBtZWRpYS51cmwuc3Vic3RyaW5nKG1lZGlhLnVybC5pbmRleE9mKCcsJykgKyAxKSxcbiAgICAgICAgICAnYmFzZTY0J1xuICAgICAgICApO1xuICAgICAgICBjb25zdCB3YXZCYXNlNjQgPSBhd2FpdCB0b1dhdihhdWRpb0J1ZmZlcik7XG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBhdWRpbzogYGRhdGE6YXVkaW8vd2F2O2Jhc2U2NCwke3dhdkJhc2U2NH1gLFxuICAgICAgICB9O1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc3QgZXJyb3IgPSBlIGluc3RhbmNlb2YgRXJyb3IgPyBlLm1lc3NhZ2UgOiAnQW4gdW5rbm93biBlcnJvciBvY2N1cnJlZC4nO1xuICAgICAgICBjb25zb2xlLmVycm9yKGBUVFMgR2VuZXJhdGlvbiBGYWlsZWQ6ICR7ZXJyb3J9YCk7XG4gICAgICAgIHJldHVybiB7IGF1ZGlvOiAnJywgZXJyb3I6IGBUVFMgR2VuZXJhdGlvbiBGYWlsZWQ6ICR7ZXJyb3J9YCB9O1xuICAgIH1cbiAgfVxuKTtcblxuXG4vLyBFeHBvcnRlZCBtYWluIGZ1bmN0aW9uXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdGV4dFRvU3BlZWNoKGlucHV0OiBUZXh0VG9TcGVlY2hJbnB1dCk6IFByb21pc2U8VGV4dFRvU3BlZWNoT3V0cHV0PiB7XG4gIHJldHVybiB0ZXh0VG9TcGVlY2hGbG93KGlucHV0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoib1NBbUlzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/button.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Button": (()=>Button),
    "buttonVariants": (()=>buttonVariants)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/button.tsx",
        lineNumber: 46,
        columnNumber: 7
    }, this);
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/card.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Card": (()=>Card),
    "CardContent": (()=>CardContent),
    "CardDescription": (()=>CardDescription),
    "CardFooter": (()=>CardFooter),
    "CardHeader": (()=>CardHeader),
    "CardTitle": (()=>CardTitle)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Card = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-lg border bg-card text-card-foreground shadow-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 10,
        columnNumber: 3
    }, this));
_c1 = Card;
Card.displayName = "Card";
const CardHeader = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 p-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 25,
        columnNumber: 3
    }, this));
_c3 = CardHeader;
CardHeader.displayName = "CardHeader";
const CardTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-2xl font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 37,
        columnNumber: 3
    }, this));
_c5 = CardTitle;
CardTitle.displayName = "CardTitle";
const CardDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 52,
        columnNumber: 3
    }, this));
_c7 = CardDescription;
CardDescription.displayName = "CardDescription";
const CardContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 64,
        columnNumber: 3
    }, this));
_c9 = CardContent;
CardContent.displayName = "CardContent";
const CardFooter = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 72,
        columnNumber: 3
    }, this));
_c11 = CardFooter;
CardFooter.displayName = "CardFooter";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "Card$React.forwardRef");
__turbopack_context__.k.register(_c1, "Card");
__turbopack_context__.k.register(_c2, "CardHeader$React.forwardRef");
__turbopack_context__.k.register(_c3, "CardHeader");
__turbopack_context__.k.register(_c4, "CardTitle$React.forwardRef");
__turbopack_context__.k.register(_c5, "CardTitle");
__turbopack_context__.k.register(_c6, "CardDescription$React.forwardRef");
__turbopack_context__.k.register(_c7, "CardDescription");
__turbopack_context__.k.register(_c8, "CardContent$React.forwardRef");
__turbopack_context__.k.register(_c9, "CardContent");
__turbopack_context__.k.register(_c10, "CardFooter$React.forwardRef");
__turbopack_context__.k.register(_c11, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "ScrollArea": (()=>ScrollArea),
    "ScrollBar": (()=>ScrollBar)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-scroll-area/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const ScrollArea = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative overflow-hidden", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
                className: "h-full w-full rounded-[inherit]",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 17,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScrollBar, {}, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 20,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Corner"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 21,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/scroll-area.tsx",
        lineNumber: 12,
        columnNumber: 3
    }, this));
_c1 = ScrollArea;
ScrollArea.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ScrollBar = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, orientation = "vertical", ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaScrollbar"], {
        ref: ref,
        orientation: orientation,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex touch-none select-none transition-colors", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]", className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaThumb"], {
            className: "relative flex-1 rounded-full bg-border"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/scroll-area.tsx",
            lineNumber: 43,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/scroll-area.tsx",
        lineNumber: 30,
        columnNumber: 3
    }, this));
_c2 = ScrollBar;
ScrollBar.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaScrollbar"].displayName;
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ScrollArea$React.forwardRef");
__turbopack_context__.k.register(_c1, "ScrollArea");
__turbopack_context__.k.register(_c2, "ScrollBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Skeleton": (()=>Skeleton)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
function Skeleton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("animate-pulse rounded-md bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/skeleton.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Skeleton;
;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/hooks/use-local-storage.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "useLocalStorage": (()=>useLocalStorage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function useLocalStorage(key, initialValue) {
    _s();
    const [storedValue, setStoredValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useLocalStorage.useState": ()=>{
            if ("TURBOPACK compile-time falsy", 0) {
                "TURBOPACK unreachable";
            }
            try {
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : initialValue;
            } catch (error) {
                console.log(error);
                return initialValue;
            }
        }
    }["useLocalStorage.useState"]);
    const setValue = (value)=>{
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if ("TURBOPACK compile-time truthy", 1) {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.log(error);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLocalStorage.useEffect": ()=>{
            const handleStorageChange = {
                "useLocalStorage.useEffect.handleStorageChange": (e)=>{
                    if (e.key === key && e.newValue) {
                        setStoredValue(JSON.parse(e.newValue));
                    }
                }
            }["useLocalStorage.useEffect.handleStorageChange"];
            window.addEventListener('storage', handleStorageChange);
            return ({
                "useLocalStorage.useEffect": ()=>{
                    window.removeEventListener('storage', handleStorageChange);
                }
            })["useLocalStorage.useEffect"];
        }
    }["useLocalStorage.useEffect"], [
        key
    ]);
    return [
        storedValue,
        setValue
    ];
}
_s(useLocalStorage, "MT14Km4aXfnX+sNI4N3SDGv5ZOI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/countdown-circle.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "CountdownCircle": (()=>CountdownCircle)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
'use client';
;
function CountdownCircle({ timeLeft, totalTime }) {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const progress = timeLeft / totalTime;
    const strokeDashoffset = circumference * (1 - progress);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-12 w-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "absolute top-0 left-0 h-full w-full",
                viewBox: "0 0 44 44",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "text-muted",
                        stroke: "currentColor",
                        strokeWidth: "4",
                        fill: "transparent",
                        r: radius,
                        cx: "22",
                        cy: "22"
                    }, void 0, false, {
                        fileName: "[project]/src/components/countdown-circle.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        className: "text-primary transition-all duration-1000 ease-linear",
                        stroke: "currentColor",
                        strokeWidth: "4",
                        strokeDasharray: circumference,
                        strokeDashoffset: strokeDashoffset,
                        strokeLinecap: "round",
                        fill: "transparent",
                        r: radius,
                        cx: "22",
                        cy: "22",
                        transform: "rotate(-90 22 22)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/countdown-circle.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/countdown-circle.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-0 flex h-full w-full items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm font-semibold",
                    children: timeLeft
                }, void 0, false, {
                    fileName: "[project]/src/components/countdown-circle.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/countdown-circle.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/countdown-circle.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = CountdownCircle;
var _c;
__turbopack_context__.k.register(_c, "CountdownCircle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:59fd49 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40a25c5c3c2ef39d13aa8349f7b3e7500e4c84b3a7":"processStandupUpdate"},"src/ai/flows/process-standup-update.ts",""] */ __turbopack_context__.s({
    "processStandupUpdate": (()=>processStandupUpdate)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var processStandupUpdate = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40a25c5c3c2ef39d13aa8349f7b3e7500e4c84b3a7", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "processStandupUpdate"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcHJvY2Vzcy1zdGFuZHVwLXVwZGF0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbid1c2Ugc2VydmVyJztcblxuLyoqXG4gKiBAZmlsZU92ZXJ2aWV3IEFuIEFJIGZsb3cgdG8gcHJvY2VzcyBhIHVzZXIncyBkYWlseSBzdGFuZHVwIHVwZGF0ZS5cbiAqXG4gKiAtIHByb2Nlc3NTdGFuZHVwVXBkYXRlIC0gRXh0cmFjdHMgc3RydWN0dXJlZCB1cGRhdGVzIGFuZCBibG9ja2VycyBmcm9tIGEgdHJhbnNjcmlwdC5cbiAqIC0gUHJvY2Vzc1N0YW5kdXBVcGRhdGVJbnB1dCAtIFRoZSBpbnB1dCB0eXBlIGZvciB0aGUgZmxvdy5cbiAqIC0gUHJvY2Vzc1N0YW5kdXBVcGRhdGVPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBmbG93LlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5cbi8vIFNjaGVtYXNcbmNvbnN0IFByb2Nlc3NTdGFuZHVwVXBkYXRlSW5wdXRTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIHBhcnRpY2lwYW50TmFtZTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIG5hbWUgb2YgdGhlIHBlcnNvbiBnaXZpbmcgdGhlIHVwZGF0ZS4nKSxcbiAgdXBkYXRlVGV4dDogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSB1c2VyJ3Mgc3Bva2VuIHN0YW5kdXAgdXBkYXRlLlwiKSxcbn0pO1xuZXhwb3J0IHR5cGUgUHJvY2Vzc1N0YW5kdXBVcGRhdGVJbnB1dCA9IHouaW5mZXI8dHlwZW9mIFByb2Nlc3NTdGFuZHVwVXBkYXRlSW5wdXRTY2hlbWE+O1xuXG5jb25zdCBQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgcGFydGljaXBhbnROYW1lOiB6LnN0cmluZygpLFxuICB1cGRhdGU6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJBIHN1bW1hcnkgb2Ygd2hhdCB0aGUgdXNlciB3b3JrZWQgb24gYW5kIHBsYW5zIHRvIHdvcmsgb24uXCIpLFxuICBibG9ja2VyOiB6LnN0cmluZygpLmRlc2NyaWJlKFwiQW55IGJsb2NrZXJzIHRoZSB1c2VyIG1lbnRpb25lZC4gU2hvdWxkIGJlICdOb25lJyBpZiBubyBibG9ja2VycyBhcmUgbWVudGlvbmVkLlwiKSxcbiAgbWVudGlvbmVkS2V5czogei5hcnJheSh6LnN0cmluZygpKS5vcHRpb25hbCgpLmRlc2NyaWJlKCdBIGxpc3Qgb2YgYW55IEppcmEgaXNzdWUga2V5cyAoZS5nLiwgXCJQUk9KLTEyM1wiKSBtZW50aW9uZWQgaW4gdGhlIHRyYW5zY3JpcHQuJyksXG4gIHRyYW5zY3JpcHRpb246IHouc3RyaW5nKCksIC8vIEtlZXAgdGhlIG9yaWdpbmFsIHRyYW5zY3JpcHRcbn0pO1xuZXhwb3J0IHR5cGUgUHJvY2Vzc1N0YW5kdXBVcGRhdGVPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dFNjaGVtYT47XG5cblxuY29uc3Qgc3RhbmR1cFN1bW1hcnlQcm9tcHQgPSBhaS5kZWZpbmVQcm9tcHQoe1xuICAgIG5hbWU6ICdzdGFuZHVwU3VtbWFyeVByb21wdCcsXG4gICAgaW5wdXQ6IHsgc2NoZW1hOiB6Lm9iamVjdCh7IHVwZGF0ZVRleHQ6IHouc3RyaW5nKCkgfSkgfSxcbiAgICBvdXRwdXQ6IHsgc2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgIHVwZGF0ZTogei5zdHJpbmcoKSxcbiAgICAgICAgYmxvY2tlcjogei5zdHJpbmcoKSxcbiAgICAgICAgbWVudGlvbmVkS2V5czogei5hcnJheSh6LnN0cmluZygpKS5vcHRpb25hbCgpLFxuICAgIH0pfSxcbiAgICBwcm9tcHQ6IGBZb3UgYXJlIGFuIGV4cGVydCBhdCBzdW1tYXJpemluZyBkYWlseSBzdGFuZHVwIG1lZXRpbmdzLlxuICAgIEFuYWx5emUgdGhlIGZvbGxvd2luZyB0cmFuc2NyaXB0IGZyb20gYSB0ZWFtIG1lbWJlci5cblxuICAgIFRyYW5zY3JpcHQ6XG4gICAgXCJ7e3t1cGRhdGVUZXh0fX19XCJcblxuICAgICoqWW91ciBUYXNrOioqXG4gICAgMS4gIENyZWF0ZSBhIGNvbmNpc2Ugc3VtbWFyeSBvZiB0aGVpciB1cGRhdGUgKHdoYXQgdGhleSBkaWQsIHdoYXQgdGhleSBhcmUgZG9pbmcpLlxuICAgIDIuICBJZGVudGlmeSBhbnkgYmxvY2tlcnMgb3IgaW1wZWRpbWVudHMgdGhleSBtZW50aW9uZWQuIElmIHRoZXkgZG9uJ3QgbWVudGlvbiBhbnksIGV4cGxpY2l0bHkgc3RhdGUgJ05vbmUnLlxuICAgIDMuICBFeHRyYWN0IGFueSBKaXJhIGlzc3VlIGtleXMgbWVudGlvbmVkIGluIHRoZSB0ZXh0LiBBIEppcmEga2V5IGlzIHR5cGljYWxseSBvbmUgb3IgbW9yZSB1cHBlcmNhc2UgbGV0dGVycywgYSBoeXBoZW4sIGFuZCBhIG51bWJlciAoZS5nLiwgUEhPRU5JWC0xMjMsIFJJVC01LCBKSVJBLTk5OSkuIFJldHVybiB0aGVzZSBhcyBhIGxpc3Qgb2Ygc3RyaW5ncy4gSWYgbm9uZSBhcmUgZm91bmQsIHJldHVybiBhbiBlbXB0eSBsaXN0IG9yIG9taXQgdGhlIGZpZWxkLlxuICAgIGAsXG59KTtcblxuXG5jb25zdCBwcm9jZXNzU3RhbmR1cFVwZGF0ZUZsb3cgPSBhaS5kZWZpbmVGbG93KFxuICB7XG4gICAgbmFtZTogJ3Byb2Nlc3NTdGFuZHVwVXBkYXRlRmxvdycsXG4gICAgaW5wdXRTY2hlbWE6IFByb2Nlc3NTdGFuZHVwVXBkYXRlSW5wdXRTY2hlbWEsXG4gICAgb3V0cHV0U2NoZW1hOiBQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dFNjaGVtYSxcbiAgfSxcbiAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgXG4gICAgLy8gU3RlcCAxOiBDYWxsIHRoZSBBSSB0byBnZXQgYSBzdHJ1Y3R1cmVkIHN1bW1hcnlcbiAgICB0cnkge1xuICAgICAgICBjb25zdCB7IG91dHB1dCB9ID0gYXdhaXQgc3RhbmR1cFN1bW1hcnlQcm9tcHQoeyB1cGRhdGVUZXh0OiBpbnB1dC51cGRhdGVUZXh0IH0pO1xuICAgICAgICBcbiAgICAgICAgaWYgKCFvdXRwdXQpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkFJIGRpZCBub3QgcmV0dXJuIGEgdmFsaWQgc3VtbWFyeS5cIik7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcGFydGljaXBhbnROYW1lOiBpbnB1dC5wYXJ0aWNpcGFudE5hbWUsXG4gICAgICAgICAgICB1cGRhdGU6IG91dHB1dC51cGRhdGUsXG4gICAgICAgICAgICBibG9ja2VyOiBvdXRwdXQuYmxvY2tlcixcbiAgICAgICAgICAgIG1lbnRpb25lZEtleXM6IG91dHB1dC5tZW50aW9uZWRLZXlzLFxuICAgICAgICAgICAgdHJhbnNjcmlwdGlvbjogaW5wdXQudXBkYXRlVGV4dCxcbiAgICAgICAgfTtcblxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gZSBpbnN0YW5jZW9mIEVycm9yID8gZS5tZXNzYWdlIDogJ0FuIHVua25vd24gZXJyb3Igb2NjdXJyZWQuJztcbiAgICAgICAgY29uc29sZS5lcnJvcihcIlN0YW5kdXAgcHJvY2Vzc2luZyBlcnJvcjpcIiwgZXJyb3JNZXNzYWdlKTtcbiAgICAgICAgXG4gICAgICAgIC8vIFJldHVybiBhIHN0cnVjdHVyZWQgZXJyb3IgcmVzcG9uc2UgaW5zdGVhZCBvZiBjcmFzaGluZ1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcGFydGljaXBhbnROYW1lOiBpbnB1dC5wYXJ0aWNpcGFudE5hbWUsXG4gICAgICAgICAgICB1cGRhdGU6IGAoQUkgc3VtbWFyeSBmYWlsZWQ6ICR7ZXJyb3JNZXNzYWdlfSlgLFxuICAgICAgICAgICAgYmxvY2tlcjogJ1Vua25vd24nLFxuICAgICAgICAgICAgdHJhbnNjcmlwdGlvbjogaW5wdXQudXBkYXRlVGV4dCxcbiAgICAgICAgfTtcbiAgICB9XG4gIH1cbik7XG5cblxuLy8gRXhwb3J0ZWQgZnVuY3Rpb24gdG8gYmUgY2FsbGVkIGZyb20gdGhlIGNsaWVudFxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHByb2Nlc3NTdGFuZHVwVXBkYXRlKGlucHV0OiBQcm9jZXNzU3RhbmR1cFVwZGF0ZUlucHV0KTogUHJvbWlzZTxQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dD4ge1xuICByZXR1cm4gcHJvY2Vzc1N0YW5kdXBVcGRhdGVGbG93KGlucHV0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoib1RBOEZzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/badge.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Badge": (()=>Badge),
    "badgeVariants": (()=>badgeVariants)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const badgeVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
            outline: "text-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function Badge({ className, variant, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(badgeVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/badge.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = Badge;
;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:e71c0a [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40fb7a6f89d15be2f5ab186f90abd24dc3cc979d98":"addStandupUpdateToSheet"},"src/ai/flows/add-standup-update-to-sheet.ts",""] */ __turbopack_context__.s({
    "addStandupUpdateToSheet": (()=>addStandupUpdateToSheet)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var addStandupUpdateToSheet = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40fb7a6f89d15be2f5ab186f90abd24dc3cc979d98", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "addStandupUpdateToSheet"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWRkLXN0YW5kdXAtdXBkYXRlLXRvLXNoZWV0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlxuJ3VzZSBzZXJ2ZXInO1xuXG4vKipcbiAqIEBmaWxlT3ZlcnZpZXcgQSBmbG93IHRvIHNlbmQgYSBzdHJ1Y3R1cmVkIHN0YW5kdXAgdXBkYXRlIHRvIGEgR29vZ2xlIFNoZWV0IHZpYSBhIEdvb2dsZSBBcHBzIFNjcmlwdCB3ZWJob29rLlxuICogXG4gKiAtIGFkZFN0YW5kdXBVcGRhdGVUb1NoZWV0IC0gSGFuZGxlcyBzZW5kaW5nIHRoZSBkYXRhLlxuICogLSBBZGRTdGFuZHVwVXBkYXRlVG9TaGVldElucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBmdW5jdGlvbi5cbiAqIC0gQWRkU3RhbmR1cFVwZGF0ZVRvU2hlZXRPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBmdW5jdGlvbi5cbiAqL1xuXG5pbXBvcnQgeyBhaSB9IGZyb20gJ0AvYWkvZ2Vua2l0JztcbmltcG9ydCB7IHogfSBmcm9tICd6b2QnO1xuaW1wb3J0IGNyZWRlbnRpYWxzIGZyb20gJ0AvbGliL2dvb2dsZS1hcHBzLXNjcmlwdC1jcmVkZW50aWFscy5qc29uJztcblxuLy8gU2NoZW1hc1xuY29uc3QgQWRkU3RhbmR1cFVwZGF0ZVRvU2hlZXRJbnB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgbmFtZTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIG5hbWUgb2YgdGhlIHBhcnRpY2lwYW50LicpLFxuICB1cGRhdGU6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBzdW1tYXJ5IG9mIHRoZWlyIHVwZGF0ZS4nKSxcbiAgYmxvY2tlcjogei5zdHJpbmcoKS5kZXNjcmliZShcIkFueSBibG9ja2VycyB0aGV5IG1lbnRpb25lZC4gU2hvdWxkIGJlICdOb25lJyBpZiBubyBibG9ja2VycyBhcmUgbWVudGlvbmVkLlwiKSxcbiAgbWVudGlvbmVkS2V5czogei5hcnJheSh6LnN0cmluZygpKS5vcHRpb25hbCgpLmRlc2NyaWJlKCdBIGxpc3Qgb2YgYW55IEppcmEgaXNzdWUga2V5cyAoZS5nLiwgXCJQUk9KLTEyM1wiKSBtZW50aW9uZWQgaW4gdGhlIHRyYW5zY3JpcHQuJyksXG59KTtcbmV4cG9ydCB0eXBlIEFkZFN0YW5kdXBVcGRhdGVUb1NoZWV0SW5wdXQgPSB6LmluZmVyPHR5cGVvZiBBZGRTdGFuZHVwVXBkYXRlVG9TaGVldElucHV0U2NoZW1hPjtcblxuY29uc3QgQWRkU3RhbmR1cFVwZGF0ZVRvU2hlZXRPdXRwdXRTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIHN1Y2Nlc3M6IHouYm9vbGVhbigpLFxuICBtZXNzYWdlOiB6LnN0cmluZygpLFxufSk7XG5leHBvcnQgdHlwZSBBZGRTdGFuZHVwVXBkYXRlVG9TaGVldE91dHB1dCA9IHouaW5mZXI8dHlwZW9mIEFkZFN0YW5kdXBVcGRhdGVUb1NoZWV0T3V0cHV0U2NoZW1hPjtcblxuXG5jb25zdCBhZGRTdGFuZHVwVXBkYXRlVG9TaGVldEZsb3cgPSBhaS5kZWZpbmVGbG93KFxuICB7XG4gICAgbmFtZTogJ2FkZFN0YW5kdXBVcGRhdGVUb1NoZWV0RmxvdycsXG4gICAgaW5wdXRTY2hlbWE6IEFkZFN0YW5kdXBVcGRhdGVUb1NoZWV0SW5wdXRTY2hlbWEsXG4gICAgb3V0cHV0U2NoZW1hOiBBZGRTdGFuZHVwVXBkYXRlVG9TaGVldE91dHB1dFNjaGVtYSxcbiAgfSxcbiAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgY29uc3QgeyBBUFBTX1NDUklQVF9VUkwgfSA9IGNyZWRlbnRpYWxzO1xuICAgIGlmICghQVBQU19TQ1JJUFRfVVJMKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBzdWNjZXNzOiBmYWxzZSxcbiAgICAgICAgbWVzc2FnZTogJ0dvb2dsZSBBcHBzIFNjcmlwdCBVUkwgaXMgbm90IGNvbmZpZ3VyZWQgb24gdGhlIHNlcnZlci4nLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0cnkge1xuICAgICAgLy8gVGhlIEdvb2dsZSBBcHBzIFNjcmlwdCBleHBlY3RzIGEgUE9TVCByZXF1ZXN0IHdpdGggYSBzcGVjaWZpYyBwYXlsb2FkIHN0cnVjdHVyZS5cbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQVBQU19TQ1JJUFRfVVJMLCB7XG4gICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgIGRhdGU6IG5ldyBEYXRlKCkudG9Mb2NhbGVEYXRlU3RyaW5nKCdlbi1DQScpLCAvLyBZWVlZLU1NLUREIGZvcm1hdFxuICAgICAgICAgIG5hbWU6IGlucHV0Lm5hbWUsXG4gICAgICAgICAgdXBkYXRlOiBpbnB1dC51cGRhdGUsXG4gICAgICAgICAgYmxvY2tlcjogaW5wdXQuYmxvY2tlcixcbiAgICAgICAgICBtZW50aW9uZWRLZXlzOiBpbnB1dC5tZW50aW9uZWRLZXlzID8gaW5wdXQubWVudGlvbmVkS2V5cy5qb2luKCcsICcpIDogJycsXG4gICAgICAgIH0pLFxuICAgICAgICByZWRpcmVjdDogJ2ZvbGxvdycsIFxuICAgICAgfSk7XG5cbiAgICAgIGlmIChyZXNwb25zZS5vaykge1xuICAgICAgICAvLyBBIHN1Y2Nlc3NmdWwgd2ViaG9vayBjYWxsIG1pZ2h0IHJldHVybiBhIHNpbXBsZSAyMDAgT0sgd2l0aCBub24tSlNPTiB0ZXh0LlxuICAgICAgICAvLyBXZSB3aWxsIHRyZWF0IGFueSBzdWNjZXNzZnVsICgyeHgpIHJlc3BvbnNlIGFzIGEgc3VjY2Vzcy5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHN1Y2Nlc3M6IHRydWUsXG4gICAgICAgICAgICBtZXNzYWdlOiBgU3VjY2Vzc2Z1bGx5IGFkZGVkIHVwZGF0ZSBmb3IgJHtpbnB1dC5uYW1lfSB0byB0aGUgR29vZ2xlIFNoZWV0LmAsXG4gICAgICAgIH07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCByZXNwb25zZS50ZXh0KCk7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc3VjY2VzczogZmFsc2UsXG4gICAgICAgICAgbWVzc2FnZTogYEZhaWxlZCB0byBzZW5kIGRhdGEgdG8gR29vZ2xlIFNoZWV0LiBTdGF0dXM6ICR7cmVzcG9uc2Uuc3RhdHVzfS4gRGV0YWlsczogJHtlcnJvclRleHR9YCxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zdCBlcnJvciA9IGUgaW5zdGFuY2VvZiBFcnJvciA/IGUubWVzc2FnZSA6ICdBbiB1bmtub3duIGVycm9yIG9jY3VycmVkLic7XG4gICAgICBjb25zb2xlLmVycm9yKFwiRXJyb3Igc2VuZGluZyB0byBHb29nbGUgU2hlZXQ6XCIsIGUpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3VjY2VzczogZmFsc2UsXG4gICAgICAgIG1lc3NhZ2U6IGBBbiBleGNlcHRpb24gb2NjdXJyZWQ6ICR7ZXJyb3J9YCxcbiAgICAgIH07XG4gICAgfVxuICB9XG4pO1xuXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhZGRTdGFuZHVwVXBkYXRlVG9TaGVldChpbnB1dDogQWRkU3RhbmR1cFVwZGF0ZVRvU2hlZXRJbnB1dCk6IFByb21pc2U8QWRkU3RhbmR1cFVwZGF0ZVRvU2hlZXRPdXRwdXQ+IHtcbiAgcmV0dXJuIGFkZFN0YW5kdXBVcGRhdGVUb1NoZWV0RmxvdyhpbnB1dCk7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjRUQXlGc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Textarea": (()=>Textarea)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Textarea = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', className),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/textarea.tsx",
        lineNumber: 8,
        columnNumber: 7
    }, this);
});
_c1 = Textarea;
Textarea.displayName = 'Textarea';
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Textarea$React.forwardRef");
__turbopack_context__.k.register(_c1, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/label.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Label": (()=>Label)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-label/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const labelVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
const Label = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(labelVariants(), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/label.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, this));
_c1 = Label;
Label.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Label$React.forwardRef");
__turbopack_context__.k.register(_c1, "Label");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/input.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Input": (()=>Input)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Input = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, type, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/input.tsx",
        lineNumber: 8,
        columnNumber: 7
    }, this);
});
_c1 = Input;
Input.displayName = "Input";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Input$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:8351d8 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"00f22d31375188dd9e26039928ad84cecfcd7cb8ab":"getStandupSummary"},"src/ai/flows/get-standup-summary.ts",""] */ __turbopack_context__.s({
    "getStandupSummary": (()=>getStandupSummary)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var getStandupSummary = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("00f22d31375188dd9e26039928ad84cecfcd7cb8ab", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "getStandupSummary"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vZ2V0LXN0YW5kdXAtc3VtbWFyeS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbid1c2Ugc2VydmVyJztcblxuLyoqXG4gKiBAZmlsZU92ZXJ2aWV3IEEgZmxvdyB0byBmZXRjaCBhbGwgc3RhbmR1cCB1cGRhdGVzIGZyb20gYSBHb29nbGUgU2hlZXQgdmlhIGEgR29vZ2xlIEFwcHMgU2NyaXB0IHdlYmhvb2suXG4gKiBcbiAqIC0gZ2V0U3RhbmR1cFN1bW1hcnkgLSBIYW5kbGVzIGZldGNoaW5nIHRoZSBkYXRhLlxuICogLSBHZXRTdGFuZHVwU3VtbWFyeU91dHB1dCAtIFRoZSByZXR1cm4gdHlwZSBmb3IgdGhlIGZ1bmN0aW9uLlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgY3JlZGVudGlhbHMgZnJvbSAnQC9saWIvZ29vZ2xlLWFwcHMtc2NyaXB0LWNyZWRlbnRpYWxzLmpzb24nO1xuXG4vLyBTY2hlbWFzXG5jb25zdCBTdGFuZHVwRW50cnlTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGRhdGU6IHouc3RyaW5nKCksXG4gIG5hbWU6IHouc3RyaW5nKCksXG4gIHVwZGF0ZTogei5zdHJpbmcoKSxcbiAgYmxvY2tlcjogei5zdHJpbmcoKSxcbiAgbWVudGlvbmVkS2V5czogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxufSk7XG5leHBvcnQgdHlwZSBTdGFuZHVwRW50cnkgPSB6LmluZmVyPHR5cGVvZiBTdGFuZHVwRW50cnlTY2hlbWE+O1xuXG5jb25zdCBHZXRTdGFuZHVwU3VtbWFyeU91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgc3VtbWFyeTogei5hcnJheShTdGFuZHVwRW50cnlTY2hlbWEpLFxuICBlcnJvcjogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxufSk7XG5leHBvcnQgdHlwZSBHZXRTdGFuZHVwU3VtbWFyeU91dHB1dCA9IHouaW5mZXI8dHlwZW9mIEdldFN0YW5kdXBTdW1tYXJ5T3V0cHV0U2NoZW1hPjtcblxuY29uc3QgZ2V0U3RhbmR1cFN1bW1hcnlGbG93ID0gYWkuZGVmaW5lRmxvdyhcbiAge1xuICAgIG5hbWU6ICdnZXRTdGFuZHVwU3VtbWFyeUZsb3cnLFxuICAgIG91dHB1dFNjaGVtYTogR2V0U3RhbmR1cFN1bW1hcnlPdXRwdXRTY2hlbWEsXG4gIH0sXG4gIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCB7IEFQUFNfU0NSSVBUX1VSTCB9ID0gY3JlZGVudGlhbHM7XG4gICAgaWYgKCFBUFBTX1NDUklQVF9VUkwpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHN1bW1hcnk6IFtdLFxuICAgICAgICBlcnJvcjogJ0dvb2dsZSBBcHBzIFNjcmlwdCBVUkwgaXMgbm90IGNvbmZpZ3VyZWQgb24gdGhlIHNlcnZlci4nLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0cnkge1xuICAgICAgLy8gVGhlIEdvb2dsZSBBcHBzIFNjcmlwdCBHRVQgcmVxdWVzdCBzaG91bGQgcmV0dXJuIGFsbCB0aGUgZGF0YS5cbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goQVBQU19TQ1JJUFRfVVJMLCB7XG4gICAgICAgIG1ldGhvZDogJ0dFVCcsXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxuICAgICAgICB9LFxuICAgICAgICByZWRpcmVjdDogJ2ZvbGxvdycsXG4gICAgICB9KTtcblxuICAgICAgaWYgKHJlc3BvbnNlLm9rKSB7XG4gICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXNwb25zZS5qc29uKCk7XG4gICAgICAgIC8vIEFzc3VtaW5nIHRoZSBBcHBzIFNjcmlwdCByZXR1cm5zIGFuIGFycmF5IG9mIG9iamVjdHMgbWF0Y2hpbmcgU3RhbmR1cEVudHJ5U2NoZW1hXG4gICAgICAgIHJldHVybiB7IHN1bW1hcnk6IGRhdGEgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGVycm9yVGV4dCA9IGF3YWl0IHJlc3BvbnNlLnRleHQoKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBzdW1tYXJ5OiBbXSxcbiAgICAgICAgICBlcnJvcjogYEZhaWxlZCB0byBmZXRjaCBkYXRhIGZyb20gR29vZ2xlIFNoZWV0LiBTdGF0dXM6ICR7cmVzcG9uc2Uuc3RhdHVzfS4gRGV0YWlsczogJHtlcnJvclRleHR9YCxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBjb25zdCBlcnJvciA9IGUgaW5zdGFuY2VvZiBFcnJvciA/IGUubWVzc2FnZSA6ICdBbiB1bmtub3duIGVycm9yIG9jY3VycmVkLic7XG4gICAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgZmV0Y2hpbmcgZnJvbSBHb29nbGUgU2hlZXQ6XCIsIGUpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3VtbWFyeTogW10sXG4gICAgICAgIGVycm9yOiBgQW4gZXhjZXB0aW9uIG9jY3VycmVkOiAke2Vycm9yfWAsXG4gICAgICB9O1xuICAgIH1cbiAgfVxuKTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldFN0YW5kdXBTdW1tYXJ5KCk6IFByb21pc2U8R2V0U3RhbmR1cFN1bW1hcnlPdXRwdXQ+IHtcbiAgcmV0dXJuIGdldFN0YW5kdXBTdW1tYXJ5RmxvdygpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI4U0E0RXNCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/table.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Table": (()=>Table),
    "TableBody": (()=>TableBody),
    "TableCaption": (()=>TableCaption),
    "TableCell": (()=>TableCell),
    "TableFooter": (()=>TableFooter),
    "TableHead": (()=>TableHead),
    "TableHeader": (()=>TableHeader),
    "TableRow": (()=>TableRow)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Table = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full overflow-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            ref: ref,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-full caption-bottom text-sm", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/table.tsx",
            lineNumber: 10,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 9,
        columnNumber: 3
    }, this));
_c1 = Table;
Table.displayName = "Table";
const TableHeader = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("[&_tr]:border-b", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, this));
_c3 = TableHeader;
TableHeader.displayName = "TableHeader";
const TableBody = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("[&_tr:last-child]:border-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 31,
        columnNumber: 3
    }, this));
_c5 = TableBody;
TableBody.displayName = "TableBody";
const TableFooter = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tfoot", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 43,
        columnNumber: 3
    }, this));
_c7 = TableFooter;
TableFooter.displayName = "TableFooter";
const TableRow = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 58,
        columnNumber: 3
    }, this));
_c9 = TableRow;
TableRow.displayName = "TableRow";
const TableHead = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 73,
        columnNumber: 3
    }, this));
_c11 = TableHead;
TableHead.displayName = "TableHead";
const TableCell = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c12 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-4 align-middle [&:has([role=checkbox])]:pr-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 88,
        columnNumber: 3
    }, this));
_c13 = TableCell;
TableCell.displayName = "TableCell";
const TableCaption = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c14 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("mt-4 text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 100,
        columnNumber: 3
    }, this));
_c15 = TableCaption;
TableCaption.displayName = "TableCaption";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15;
__turbopack_context__.k.register(_c, "Table$React.forwardRef");
__turbopack_context__.k.register(_c1, "Table");
__turbopack_context__.k.register(_c2, "TableHeader$React.forwardRef");
__turbopack_context__.k.register(_c3, "TableHeader");
__turbopack_context__.k.register(_c4, "TableBody$React.forwardRef");
__turbopack_context__.k.register(_c5, "TableBody");
__turbopack_context__.k.register(_c6, "TableFooter$React.forwardRef");
__turbopack_context__.k.register(_c7, "TableFooter");
__turbopack_context__.k.register(_c8, "TableRow$React.forwardRef");
__turbopack_context__.k.register(_c9, "TableRow");
__turbopack_context__.k.register(_c10, "TableHead$React.forwardRef");
__turbopack_context__.k.register(_c11, "TableHead");
__turbopack_context__.k.register(_c12, "TableCell$React.forwardRef");
__turbopack_context__.k.register(_c13, "TableCell");
__turbopack_context__.k.register(_c14, "TableCaption$React.forwardRef");
__turbopack_context__.k.register(_c15, "TableCaption");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/standup-summary.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "StandupSummary": (()=>StandupSummary)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/table.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$collapse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListCollapse$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/list-collapse.js [app-client] (ecmascript) <export default as ListCollapse>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ticket$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ticket.js [app-client] (ecmascript) <export default as Ticket>");
'use client';
;
;
;
;
;
;
;
function StandupSummary({ data, isLoading, jiraUrl }) {
    const renderContent = ()=>{
        if (isLoading) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: Array.from({
                    length: 5
                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center space-x-4 p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                className: "h-4 w-24"
                            }, void 0, false, {
                                fileName: "[project]/src/components/standup-summary.tsx",
                                lineNumber: 26,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                className: "h-4 w-32"
                            }, void 0, false, {
                                fileName: "[project]/src/components/standup-summary.tsx",
                                lineNumber: 27,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                className: "h-4 w-full"
                            }, void 0, false, {
                                fileName: "[project]/src/components/standup-summary.tsx",
                                lineNumber: 28,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                className: "h-4 w-24"
                            }, void 0, false, {
                                fileName: "[project]/src/components/standup-summary.tsx",
                                lineNumber: 29,
                                columnNumber: 15
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 25,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/standup-summary.tsx",
                lineNumber: 23,
                columnNumber: 9
            }, this);
        }
        if (data.length === 0) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center justify-center text-center h-48",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$list$2d$collapse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ListCollapse$3e$__["ListCollapse"], {
                        className: "h-12 w-12 text-muted-foreground"
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-sm text-muted-foreground",
                        children: "No standup entries found in the spreadsheet."
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/standup-summary.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this);
        }
        // Sort data by date, most recent first
        const sortedData = [
            ...data
        ].sort((a, b)=>new Date(b.date).getTime() - new Date(a.date).getTime());
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
            className: "h-[400px]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHeader"], {
                        className: "sticky top-0 bg-muted",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                    className: "w-[120px]",
                                    children: "Date"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/standup-summary.tsx",
                                    lineNumber: 53,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                    className: "w-[150px]",
                                    children: "Name"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/standup-summary.tsx",
                                    lineNumber: 54,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                    children: "Update"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/standup-summary.tsx",
                                    lineNumber: 55,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                    className: "w-[150px]",
                                    children: "Blocker"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/standup-summary.tsx",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                    className: "w-[150px]",
                                    children: "Jira Tickets"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/standup-summary.tsx",
                                    lineNumber: 57,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/standup-summary.tsx",
                            lineNumber: 52,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableBody"], {
                        children: sortedData.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        className: "font-medium",
                                        children: new Date(entry.date).toLocaleDateString()
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/standup-summary.tsx",
                                        lineNumber: 63,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        children: entry.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/standup-summary.tsx",
                                        lineNumber: 64,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        children: entry.update
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/standup-summary.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        children: entry.blocker.toLowerCase() === 'none' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "secondary",
                                            children: "None"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/standup-summary.tsx",
                                            lineNumber: 68,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "destructive",
                                            className: "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/standup-summary.tsx",
                                                    lineNumber: 71,
                                                    columnNumber: 23
                                                }, this),
                                                entry.blocker
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/standup-summary.tsx",
                                            lineNumber: 70,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/standup-summary.tsx",
                                        lineNumber: 66,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        children: entry.mentionedKeys ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-1",
                                            children: entry.mentionedKeys.split(',').map((key)=>key.trim()).filter(Boolean).map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `${jiraUrl}/browse/${key}`,
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "outline",
                                                        className: "hover:bg-accent",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ticket$3e$__["Ticket"], {
                                                                className: "h-3 w-3 mr-1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/standup-summary.tsx",
                                                                lineNumber: 87,
                                                                columnNumber: 29
                                                            }, this),
                                                            key
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/standup-summary.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 27
                                                    }, this)
                                                }, key, false, {
                                                    fileName: "[project]/src/components/standup-summary.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/standup-summary.tsx",
                                            lineNumber: 78,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-muted-foreground",
                                            children: "None"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/standup-summary.tsx",
                                            lineNumber: 94,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/standup-summary.tsx",
                                        lineNumber: 76,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/src/components/standup-summary.tsx",
                                lineNumber: 62,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/standup-summary.tsx",
                lineNumber: 50,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/standup-summary.tsx",
            lineNumber: 49,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                        children: "Standup Summary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: "A log of all updates from the connected Google Sheet."
                    }, void 0, false, {
                        fileName: "[project]/src/components/standup-summary.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/standup-summary.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                children: renderContent()
            }, void 0, false, {
                fileName: "[project]/src/components/standup-summary.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/standup-summary.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
_c = StandupSummary;
var _c;
__turbopack_context__.k.register(_c, "StandupSummary");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/data:bea68f [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40ec0beba7711a62b5daeaa09e52f3eed5d240b984":"searchJira"},"src/lib/actions.ts",""] */ __turbopack_context__.s({
    "searchJira": (()=>searchJira)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var searchJira = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40ec0beba7711a62b5daeaa09e52f3eed5d240b984", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "searchJira"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWN0aW9ucy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbid1c2Ugc2VydmVyJztcblxuaW1wb3J0IHR5cGUgeyBKaXJhSXNzdWUgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgU2VhcmNoSmlyYVBhcmFtcyB7XG4gIGpxbDogc3RyaW5nO1xuICBqaXJhVXJsOiBzdHJpbmc7XG4gIGppcmFFbWFpbDogc3RyaW5nO1xuICBqaXJhQXBpVG9rZW46IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIEJ1bGtVcGRhdGVQYXJhbXMge1xuICAgIGlzc3VlS2V5czogc3RyaW5nW107XG4gICAgdGFyZ2V0U3RhdHVzOiBzdHJpbmc7XG4gICAgamlyYVVybDogc3RyaW5nO1xuICAgIGppcmFFbWFpbDogc3RyaW5nO1xuICAgIGppcmFBcGlUb2tlbjogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgQWRkQ29tbWVudFBhcmFtcyB7XG4gICAgaXNzdWVLZXk6IHN0cmluZztcbiAgICBjb21tZW50Qm9keTogc3RyaW5nO1xuICAgIGppcmFVcmw6IHN0cmluZztcbiAgICBqaXJhRW1haWw6IHN0cmluZztcbiAgICBqaXJhQXBpVG9rZW46IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIFRyYW5zaXRpb24ge1xuICAgIGlkOiBzdHJpbmc7XG4gICAgbmFtZTogc3RyaW5nO1xufVxuXG5jb25zdCBQUkVERUZJTkVEX1RSQU5TSVRJT05fSURTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgICd0byBkbyc6ICcxMScsXG4gICAgJ2luIHByb2dyZXNzJzogJzIxJyxcbiAgICAnaW4gcmV2aWV3JzogJzMxJyxcbiAgICAnZG9uZSc6ICc0MScsXG59O1xuXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZWFyY2hKaXJhKHBhcmFtczogU2VhcmNoSmlyYVBhcmFtcyk6IFByb21pc2U8SmlyYUlzc3VlW10gfCB7IGVycm9yOiBzdHJpbmcgfT4ge1xuICBjb25zdCB7IGpxbCwgamlyYVVybCwgamlyYUVtYWlsLCBqaXJhQXBpVG9rZW4gfSA9IHBhcmFtcztcblxuICBpZiAoIWppcmFVcmwgfHwgIWppcmFFbWFpbCB8fCAhamlyYUFwaVRva2VuKSB7XG4gICAgcmV0dXJuIHsgZXJyb3I6IFwiSmlyYSBjb25maWd1cmF0aW9uIGlzIG1pc3NpbmcgaW4gdGhlIHNpZGViYXIuXCIgfTtcbiAgfVxuICBcbiAgY29uc3QgZW5kcG9pbnQgPSBuZXcgVVJMKGAvcmVzdC9hcGkvMy9zZWFyY2hgLCBqaXJhVXJsKS50b1N0cmluZygpO1xuXG4gIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycygpO1xuICBoZWFkZXJzLmFwcGVuZCgnQ29udGVudC1UeXBlJywgJ2FwcGxpY2F0aW9uL2pzb24nKTtcbiAgaGVhZGVycy5hcHBlbmQoJ0FjY2VwdCcsICdhcHBsaWNhdGlvbi9qc29uJyk7XG4gIGhlYWRlcnMuYXBwZW5kKFxuICAgICdBdXRob3JpemF0aW9uJyxcbiAgICBgQmFzaWMgJHtCdWZmZXIuZnJvbShgJHtqaXJhRW1haWx9OiR7amlyYUFwaVRva2VufWApLnRvU3RyaW5nKCdiYXNlNjQnKX1gXG4gICk7XG5cbiAgdHJ5IHtcbiAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKGVuZHBvaW50LCB7XG4gICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgIGhlYWRlcnMsXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgIGpxbDoganFsLFxuICAgICAgICBmaWVsZHM6IFtcInN1bW1hcnlcIiwgXCJzdGF0dXNcIiwgXCJhc3NpZ25lZVwiLCBcInByaW9yaXR5XCJdLFxuICAgICAgICBtYXhSZXN1bHRzOiAxMDAsXG4gICAgICB9KSxcbiAgICB9KTtcblxuICAgIGlmICghcmVzcG9uc2Uub2spIHtcbiAgICAgICAgY29uc3QgZXJyb3JUZXh0ID0gYXdhaXQgcmVzcG9uc2UudGV4dCgpO1xuICAgICAgICBsZXQgZXJyb3JNZXNzYWdlID0gYEppcmEgQVBJIHJlcXVlc3QgZmFpbGVkIHdpdGggc3RhdHVzICR7cmVzcG9uc2Uuc3RhdHVzfS5gO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgLy8gSmlyYSBvZnRlbiByZXR1cm5zIGVycm9yIG1lc3NhZ2VzIGluIGEgc3BlY2lmaWMgSlNPTiBmb3JtYXRcbiAgICAgICAgICAgIGNvbnN0IGVycm9ySnNvbiA9IEpTT04ucGFyc2UoZXJyb3JUZXh0KTtcbiAgICAgICAgICAgIGlmIChlcnJvckpzb24uZXJyb3JNZXNzYWdlcyAmJiBlcnJvckpzb24uZXJyb3JNZXNzYWdlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgZXJyb3JNZXNzYWdlICs9IGAgRGV0YWlsczogJHtlcnJvckpzb24uZXJyb3JNZXNzYWdlcy5qb2luKCcgJyl9YDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgIGVycm9yTWVzc2FnZSArPSBgIFJlc3BvbnNlOiAke2Vycm9yVGV4dH1gO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICAvLyBJZiBwYXJzaW5nIGZhaWxzLCBqdXN0IHVzZSB0aGUgcmF3IHRleHRcbiAgICAgICAgICAgIGVycm9yTWVzc2FnZSArPSBgIFJhdyByZXNwb25zZTogJHtlcnJvclRleHR9YDtcbiAgICAgICAgfVxuICAgICAgICBjb25zb2xlLmVycm9yKFwiSmlyYSBBUEkgRXJyb3I6XCIsIGVycm9yVGV4dCk7XG4gICAgICAgIHJldHVybiB7IGVycm9yOiBlcnJvck1lc3NhZ2UgfTtcbiAgICB9XG5cbiAgICBjb25zdCBkYXRhID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgIFxuICAgIHJldHVybiBkYXRhLmlzc3Vlcy5tYXAoKGlzc3VlOiBhbnkpID0+ICh7XG4gICAgICBrZXk6IGlzc3VlLmtleSxcbiAgICAgIHN1bW1hcnk6IGlzc3VlLmZpZWxkcy5zdW1tYXJ5LFxuICAgICAgc3RhdHVzOiBpc3N1ZS5maWVsZHMuc3RhdHVzLm5hbWUsXG4gICAgICBhc3NpZ25lZTogaXNzdWUuZmllbGRzLmFzc2lnbmVlLCAvLyBQYXNzIHRoZSB3aG9sZSBhc3NpZ25lZSBvYmplY3RcbiAgICAgIHByaW9yaXR5OiBpc3N1ZS5maWVsZHMucHJpb3JpdHkgPyBpc3N1ZS5maWVsZHMucHJpb3JpdHkubmFtZSA6IFwiTm9uZVwiLFxuICAgIH0pKTtcblxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBmZXRjaCBmcm9tIEppcmE6JywgZXJyb3IpO1xuICAgIGlmIChlcnJvciBpbnN0YW5jZW9mIEVycm9yKSB7XG4gICAgICAgIHJldHVybiB7IGVycm9yOiBlcnJvci5tZXNzYWdlIH07XG4gICAgfVxuICAgIHJldHVybiB7IGVycm9yOiAnQW4gdW5rbm93biBlcnJvciBvY2N1cnJlZCB3aGlsZSBmZXRjaGluZyBmcm9tIEppcmEuJyB9O1xuICB9XG59XG5cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGJ1bGtVcGRhdGVKaXJhSXNzdWVzKHBhcmFtczogQnVsa1VwZGF0ZVBhcmFtcyk6IFByb21pc2U8eyBzdWNjZXNzQ291bnQ6IG51bWJlcjsgZXJyb3JzOiB7a2V5OiBzdHJpbmcsIGVycm9yOiBzdHJpbmd9W10gfT4ge1xuICAgIGNvbnN0IHsgaXNzdWVLZXlzLCB0YXJnZXRTdGF0dXMsIGppcmFVcmwsIGppcmFFbWFpbCwgamlyYUFwaVRva2VuIH0gPSBwYXJhbXM7XG5cbiAgICBpZiAoIWppcmFVcmwgfHwgIWppcmFFbWFpbCB8fCAhamlyYUFwaVRva2VuKSB7XG4gICAgICAgIHJldHVybiB7IHN1Y2Nlc3NDb3VudDogMCwgZXJyb3JzOiBpc3N1ZUtleXMubWFwKGtleSA9PiAoeyBrZXksIGVycm9yOiBcIkppcmEgY29uZmlndXJhdGlvbiBpcyBtaXNzaW5nLlwiIH0pKSB9O1xuICAgIH1cblxuICAgIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycygpO1xuICAgIGhlYWRlcnMuYXBwZW5kKCdDb250ZW50LVR5cGUnLCAnYXBwbGljYXRpb24vanNvbicpO1xuICAgIGhlYWRlcnMuYXBwZW5kKCdBY2NlcHQnLCAnYXBwbGljYXRpb24vanNvbicpO1xuICAgIGhlYWRlcnMuYXBwZW5kKFxuICAgICAgICAnQXV0aG9yaXphdGlvbicsXG4gICAgICAgIGBCYXNpYyAke0J1ZmZlci5mcm9tKGAke2ppcmFFbWFpbH06JHtqaXJhQXBpVG9rZW59YCkudG9TdHJpbmcoJ2Jhc2U2NCcpfWBcbiAgICApO1xuXG4gICAgbGV0IHN1Y2Nlc3NDb3VudCA9IDA7XG4gICAgY29uc3QgZXJyb3JzOiB7a2V5OiBzdHJpbmcsIGVycm9yOiBzdHJpbmd9W10gPSBbXTtcblxuICAgIGNvbnN0IHByZWRlZmluZWRUcmFuc2l0aW9uSWQgPSBQUkVERUZJTkVEX1RSQU5TSVRJT05fSURTW3RhcmdldFN0YXR1cy50b0xvd2VyQ2FzZSgpXTtcblxuICAgIGZvciAoY29uc3QgaXNzdWVLZXkgb2YgaXNzdWVLZXlzKSB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBsZXQgdHJhbnNpdGlvbklkID0gcHJlZGVmaW5lZFRyYW5zaXRpb25JZDtcblxuICAgICAgICAgICAgLy8gSWYgdGhlIHN0YXR1cyBpcyBub3QgaW4gb3VyIHByZWRlZmluZWQgbWFwLCBmZXRjaCB0cmFuc2l0aW9ucyBkeW5hbWljYWxseVxuICAgICAgICAgICAgaWYgKCF0cmFuc2l0aW9uSWQpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBnZXRUcmFuc2l0aW9uc1VybCA9IG5ldyBVUkwoYC9yZXN0L2FwaS8zL2lzc3VlLyR7aXNzdWVLZXl9L3RyYW5zaXRpb25zYCwgamlyYVVybCkudG9TdHJpbmcoKTtcbiAgICAgICAgICAgICAgICBjb25zdCB0cmFuc2l0aW9uc1Jlc3BvbnNlID0gYXdhaXQgZmV0Y2goZ2V0VHJhbnNpdGlvbnNVcmwsIHsgaGVhZGVycyB9KTtcblxuICAgICAgICAgICAgICAgIGlmICghdHJhbnNpdGlvbnNSZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCB0cmFuc2l0aW9uc1Jlc3BvbnNlLnRleHQoKTtcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JzLnB1c2goeyBrZXk6IGlzc3VlS2V5LCBlcnJvcjogYENvdWxkIG5vdCBmZXRjaCB0cmFuc2l0aW9uczogJHtlcnJvclRleHR9YCB9KTtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIFxuICAgICAgICAgICAgICAgIGNvbnN0IHsgdHJhbnNpdGlvbnMgfSA9IGF3YWl0IHRyYW5zaXRpb25zUmVzcG9uc2UuanNvbigpIGFzIHsgdHJhbnNpdGlvbnM6IFRyYW5zaXRpb25bXSB9O1xuICAgICAgICAgICAgICAgIGNvbnN0IHRhcmdldFRyYW5zaXRpb24gPSB0cmFuc2l0aW9ucy5maW5kKHQgPT4gdC5uYW1lLnRvTG93ZXJDYXNlKCkgPT09IHRhcmdldFN0YXR1cy50b0xvd2VyQ2FzZSgpKTtcblxuICAgICAgICAgICAgICAgIGlmICghdGFyZ2V0VHJhbnNpdGlvbikge1xuICAgICAgICAgICAgICAgICAgICBlcnJvcnMucHVzaCh7IGtleTogaXNzdWVLZXksIGVycm9yOiBgU3RhdHVzIFwiJHt0YXJnZXRTdGF0dXN9XCIgaXMgbm90IGFuIGF2YWlsYWJsZSB0cmFuc2l0aW9uLmAgfSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0cmFuc2l0aW9uSWQgPSB0YXJnZXRUcmFuc2l0aW9uLmlkO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBQZXJmb3JtIHRoZSB0cmFuc2l0aW9uXG4gICAgICAgICAgICBjb25zdCBwb3N0VHJhbnNpdGlvblVybCA9IG5ldyBVUkwoYC9yZXN0L2FwaS8zL2lzc3VlLyR7aXNzdWVLZXl9L3RyYW5zaXRpb25zYCwgamlyYVVybCkudG9TdHJpbmcoKTtcbiAgICAgICAgICAgIGNvbnN0IHRyYW5zaXRpb25SZXNwb25zZSA9IGF3YWl0IGZldGNoKHBvc3RUcmFuc2l0aW9uVXJsLCB7XG4gICAgICAgICAgICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICAgICAgICAgICAgaGVhZGVycyxcbiAgICAgICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zaXRpb246IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlkOiB0cmFuc2l0aW9uSWRcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaWYgKHRyYW5zaXRpb25SZXNwb25zZS5vaykge1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3NDb3VudCsrO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCB0cmFuc2l0aW9uUmVzcG9uc2UudGV4dCgpO1xuICAgICAgICAgICAgICAgIGVycm9ycy5wdXNoKHsga2V5OiBpc3N1ZUtleSwgZXJyb3I6IGBGYWlsZWQgdG8gdHJhbnNpdGlvbjogJHtlcnJvclRleHR9YCB9KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gZXJyb3IgaW5zdGFuY2VvZiBFcnJvciA/IGVycm9yLm1lc3NhZ2UgOiBcIkFuIHVua25vd24gZXJyb3Igb2NjdXJyZWRcIjtcbiAgICAgICAgICAgIGVycm9ycy5wdXNoKHsga2V5OiBpc3N1ZUtleSwgZXJyb3I6IGVycm9yTWVzc2FnZSB9KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiB7IHN1Y2Nlc3NDb3VudCwgZXJyb3JzIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhZGRKaXJhQ29tbWVudChwYXJhbXM6IEFkZENvbW1lbnRQYXJhbXMpOiBQcm9taXNlPHsgc3VjY2VzczogYm9vbGVhbjsgZXJyb3I/OiBzdHJpbmcgfT4ge1xuICAgIGNvbnN0IHsgaXNzdWVLZXksIGNvbW1lbnRCb2R5LCBqaXJhVXJsLCBqaXJhRW1haWwsIGppcmFBcGlUb2tlbiB9ID0gcGFyYW1zO1xuXG4gICAgaWYgKCFqaXJhVXJsIHx8ICFqaXJhRW1haWwgfHwgIWppcmFBcGlUb2tlbikge1xuICAgICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwiSmlyYSBjb25maWd1cmF0aW9uIGlzIG1pc3NpbmcuXCIgfTtcbiAgICB9XG5cbiAgICBjb25zdCBlbmRwb2ludCA9IG5ldyBVUkwoYC9yZXN0L2FwaS8zL2lzc3VlLyR7aXNzdWVLZXl9L2NvbW1lbnRgLCBqaXJhVXJsKS50b1N0cmluZygpO1xuICAgIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgICAgICdBdXRob3JpemF0aW9uJzogYEJhc2ljICR7QnVmZmVyLmZyb20oYCR7amlyYUVtYWlsfToke2ppcmFBcGlUb2tlbn1gKS50b1N0cmluZygnYmFzZTY0Jyl9YCxcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgJ0FjY2VwdCc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICB9O1xuICAgIFxuICAgIGNvbnN0IGJvZHkgPSB7XG4gICAgICAgIGJvZHk6IHtcbiAgICAgICAgICAgIHR5cGU6IFwiZG9jXCIsXG4gICAgICAgICAgICB2ZXJzaW9uOiAxLFxuICAgICAgICAgICAgY29udGVudDogW3tcbiAgICAgICAgICAgICAgICB0eXBlOiBcInBhcmFncmFwaFwiLFxuICAgICAgICAgICAgICAgIGNvbnRlbnQ6IFt7XG4gICAgICAgICAgICAgICAgICAgIHR5cGU6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICB0ZXh0OiBjb21tZW50Qm9keSxcbiAgICAgICAgICAgICAgICB9XSxcbiAgICAgICAgICAgIH1dLFxuICAgICAgICB9LFxuICAgIH07XG5cbiAgICB0cnkge1xuICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKGVuZHBvaW50LCB7XG4gICAgICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgICAgIGhlYWRlcnMsXG4gICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShib2R5KSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHJlc3BvbnNlLm9rKSB7XG4gICAgICAgICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBlcnJvclRleHQgPSBhd2FpdCByZXNwb25zZS50ZXh0KCk7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKFwiSmlyYSBBUEkgRXJyb3IgKGFkZENvbW1lbnQpOlwiLCBlcnJvclRleHQpO1xuICAgICAgICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBgQVBJIHJlcXVlc3QgZmFpbGVkOiAke2Vycm9yVGV4dH1gIH07XG4gICAgICAgIH1cbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBjb25zdCBtZXNzYWdlID0gZXJyb3IgaW5zdGFuY2VvZiBFcnJvciA/IGVycm9yLm1lc3NhZ2UgOiBcIkFuIHVua25vd24gZXJyb3Igb2NjdXJyZWQuXCI7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBhZGQgSmlyYSBjb21tZW50OicsIGVycm9yKTtcbiAgICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBtZXNzYWdlIH07XG4gICAgfVxufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJzUkF5Q3NCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/standup/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>StandupPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$559918__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:559918 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$2e3da6__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:2e3da6 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$acef12__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:acef12 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-local-storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.js [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$skip$2d$forward$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SkipForward$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/skip-forward.js [app-client] (ecmascript) <export default as SkipForward>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.js [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ticket$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ticket.js [app-client] (ecmascript) <export default as Ticket>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$countdown$2d$circle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/countdown-circle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$59fd49__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:59fd49 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$e71c0a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:e71c0a [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$8351d8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:8351d8 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$standup$2d$summary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/standup-summary.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$3a$bea68f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/lib/data:bea68f [app-client] (ecmascript) <text/javascript>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const COUNTDOWN_SECONDS = 30;
function StandupPage() {
    _s();
    const [jiraUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraUrl', 'https://rittest.atlassian.net');
    const [jiraEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraEmail', '');
    const [jiraApiToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraApiToken', '');
    const [jiraProjectKey, setJiraProjectKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraProjectKey', 'RIT');
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [assignees, setAssignees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoadingAssignees, setIsLoadingAssignees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [summaryData, setSummaryData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoadingSummary, setIsLoadingSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [scrumState, setScrumState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const [participants, setParticipants] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentUserIndex, setCurrentUserIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [processedUpdates, setProcessedUpdates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [timeLeft, setTimeLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(COUNTDOWN_SECONDS);
    const [liveTranscript, setLiveTranscript] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [typedUpdate, setTypedUpdate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    // For the async text form
    const [asyncUpdateName, setAsyncUpdateName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [asyncUpdateText, setAsyncUpdateText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isSubmittingAsync, setIsSubmittingAsync] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const recognitionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finalTranscriptRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const processingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false); // Ref to prevent double processing
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const currentParticipant = participants[currentUserIndex];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            setIsMounted(true);
        }
    }["StandupPage.useEffect"], []);
    const fetchSummary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[fetchSummary]": async ()=>{
            setIsLoadingSummary(true);
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$8351d8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getStandupSummary"])();
            if (result.summary) {
                setSummaryData(result.summary);
            }
            if (result.error) {
                toast({
                    title: 'Could not fetch standup summary',
                    description: result.error,
                    variant: 'destructive'
                });
            }
            setIsLoadingSummary(false);
        }
    }["StandupPage.useCallback[fetchSummary]"], [
        toast
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            async function fetchAssignees() {
                if (!jiraUrl || !jiraEmail || !jiraApiToken || !jiraProjectKey) {
                    setIsLoadingAssignees(false);
                    return;
                }
                setIsLoadingAssignees(true);
                const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$559918__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["getJiraAssignees"])({
                    jiraProjectKey,
                    jiraUrl,
                    jiraEmail,
                    jiraApiToken
                });
                if (result.assignees) {
                    setAssignees(result.assignees);
                }
                if (result.error) {
                    toast({
                        title: 'Could not fetch assignees',
                        description: result.error,
                        variant: 'destructive'
                    });
                }
                setIsLoadingAssignees(false);
            }
            if (isMounted) {
                fetchAssignees();
                fetchSummary();
            }
        }
    }["StandupPage.useEffect"], [
        isMounted,
        jiraProjectKey,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
        toast,
        fetchSummary
    ]);
    const playAudio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[playAudio]": (audioDataUri, onEndCallback = ({
            "StandupPage.useCallback[playAudio]": ()=>{}
        })["StandupPage.useCallback[playAudio]"])=>{
            if (audioRef.current && audioDataUri && audioDataUri.startsWith('data:audio')) {
                setScrumState('speaking');
                audioRef.current.src = audioDataUri;
                audioRef.current.play().catch({
                    "StandupPage.useCallback[playAudio]": (e)=>{
                        console.error("Audio play failed:", e);
                        onEndCallback();
                    }
                }["StandupPage.useCallback[playAudio]"]);
                audioRef.current.onended = onEndCallback;
            } else {
                onEndCallback();
            }
        }
    }["StandupPage.useCallback[playAudio]"], []);
    const startListening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[startListening]": ()=>{
            if (!recognitionRef.current || scrumState === 'listening') return;
            processingRef.current = false;
            finalTranscriptRef.current = '';
            setLiveTranscript('');
            setTypedUpdate(''); // Clear typed update as well
            recognitionRef.current.start();
            setScrumState('listening');
            setTimeLeft(COUNTDOWN_SECONDS);
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = setInterval({
                "StandupPage.useCallback[startListening]": ()=>{
                    setTimeLeft({
                        "StandupPage.useCallback[startListening]": (prev)=>{
                            if (prev <= 1) {
                                if (timerRef.current) clearInterval(timerRef.current);
                                if (recognitionRef.current && !processingRef.current) {
                                    recognitionRef.current.stop();
                                }
                                return 0;
                            }
                            return prev - 1;
                        }
                    }["StandupPage.useCallback[startListening]"]);
                }
            }["StandupPage.useCallback[startListening]"], 1000);
        }
    }["StandupPage.useCallback[startListening]"], [
        scrumState
    ]);
    const handleNextPerson = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[handleNextPerson]": async (isSkip = false)=>{
            const nextIndex = currentUserIndex + 1;
            let textToSay = '';
            if (nextIndex >= participants.length) {
                textToSay = "That's everyone! Great standup, team.";
            } else {
                const nextParticipant = participants[nextIndex];
                const actionText = isSkip ? `Okay, skipping ${currentParticipant}.` : `Thank you, ${currentParticipant}.`;
                textToSay = `${actionText} Next up is ${nextParticipant}. What did you do, what's next, and are there any blockers?`;
            }
            setScrumState('processing');
            const { audio } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$acef12__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["textToSpeech"])(textToSay);
            playAudio(audio, {
                "StandupPage.useCallback[handleNextPerson]": ()=>{
                    if (nextIndex >= participants.length) {
                        setScrumState('finished');
                        fetchSummary(); // Refresh summary at the end
                    } else {
                        setCurrentUserIndex(nextIndex);
                        startListening();
                    }
                }
            }["StandupPage.useCallback[handleNextPerson]"]);
        }
    }["StandupPage.useCallback[handleNextPerson]"], [
        currentUserIndex,
        participants,
        currentParticipant,
        playAudio,
        startListening,
        fetchSummary
    ]);
    const processTranscript = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[processTranscript]": async (transcript)=>{
            if (processingRef.current) return;
            processingRef.current = true;
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
            setScrumState('processing');
            try {
                if (currentParticipant && transcript.trim()) {
                    const structuredResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$59fd49__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["processStandupUpdate"])({
                        participantName: currentParticipant,
                        updateText: transcript
                    });
                    // Send the structured data to the sheet first
                    const sheetResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$e71c0a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["addStandupUpdateToSheet"])({
                        name: structuredResult.participantName,
                        update: structuredResult.update,
                        blocker: structuredResult.blocker,
                        mentionedKeys: structuredResult.mentionedKeys
                    });
                    if (sheetResult.success) {
                        toast({
                            title: 'Update Saved!',
                            description: `Successfully saved ${structuredResult.participantName}'s update to the Google Sheet.`,
                            action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-1 rounded-full bg-green-500 text-white",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 221,
                                    columnNumber: 85
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 221,
                                columnNumber: 27
                            }, this)
                        });
                    } else {
                        toast({
                            title: 'Failed to Save Update',
                            description: sheetResult.message,
                            variant: 'destructive'
                        });
                    }
                    let mentionedIssues = [];
                    if (structuredResult.mentionedKeys && structuredResult.mentionedKeys.length > 0) {
                        const issuesResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$3a$bea68f__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["searchJira"])({
                            jql: `issueKey in (${structuredResult.mentionedKeys.join(',')})`,
                            jiraUrl,
                            jiraEmail,
                            jiraApiToken
                        });
                        if (!('error' in issuesResult)) {
                            mentionedIssues = issuesResult;
                        }
                    }
                    const finalUpdate = {
                        ...structuredResult,
                        mentionedIssues
                    };
                    setProcessedUpdates({
                        "StandupPage.useCallback[processTranscript]": (prev)=>[
                                ...prev,
                                finalUpdate
                            ]
                    }["StandupPage.useCallback[processTranscript]"]);
                }
            } catch (e) {
                const error = e instanceof Error ? e.message : 'An unknown error occurred.';
                console.error("Error processing standup update:", e);
                toast({
                    title: 'Transcript Processing Failed',
                    description: error,
                    variant: 'destructive'
                });
            } finally{
                handleNextPerson(transcript.trim().length === 0);
            }
        }
    }["StandupPage.useCallback[processTranscript]"], [
        currentParticipant,
        toast,
        handleNextPerson,
        jiraUrl,
        jiraEmail,
        jiraApiToken
    ]);
    const stopListening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[stopListening]": ()=>{
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            // Directly process transcript if listening was active to avoid getting stuck
            if (scrumState === 'listening' && !processingRef.current) {
                processTranscript(finalTranscriptRef.current || liveTranscript);
            }
        }
    }["StandupPage.useCallback[stopListening]"], [
        scrumState,
        liveTranscript,
        processTranscript
    ]);
    const handleTypedSubmit = ()=>{
        if (!typedUpdate.trim()) return;
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        if (!processingRef.current) {
            processTranscript(typedUpdate);
        }
    };
    const handleAsyncSubmit = async (e)=>{
        e.preventDefault();
        if (!asyncUpdateName.trim() || !asyncUpdateText.trim()) {
            toast({
                title: 'Missing Information',
                description: 'Please provide a name and an update.',
                variant: 'destructive'
            });
            return;
        }
        setIsSubmittingAsync(true);
        try {
            const structuredResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$59fd49__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["processStandupUpdate"])({
                participantName: asyncUpdateName,
                updateText: asyncUpdateText
            });
            const sheetResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$e71c0a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["addStandupUpdateToSheet"])({
                name: structuredResult.participantName,
                update: structuredResult.update,
                blocker: structuredResult.blocker,
                mentionedKeys: structuredResult.mentionedKeys
            });
            if (sheetResult.success) {
                toast({
                    title: 'Update Submitted!',
                    description: `Successfully saved update for ${asyncUpdateName}.`
                });
                setAsyncUpdateName('');
                setAsyncUpdateText('');
                fetchSummary(); // Refresh summary after submission
            } else {
                toast({
                    title: 'Submission Failed',
                    description: sheetResult.message,
                    variant: 'destructive'
                });
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            toast({
                title: 'Error',
                description: errorMessage,
                variant: 'destructive'
            });
        } finally{
            setIsSubmittingAsync(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            if ("object" !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                recognitionRef.current = new SpeechRecognition();
                const recognition = recognitionRef.current;
                recognition.continuous = true;
                recognition.interimResults = true;
                recognition.lang = 'en-US';
                recognition.onresult = ({
                    "StandupPage.useEffect": (event)=>{
                        let interimTranscript = '';
                        let finalSinceLastResult = '';
                        for(let i = event.resultIndex; i < event.results.length; ++i){
                            if (event.results[i].isFinal) {
                                finalSinceLastResult += event.results[i][0].transcript + ' ';
                            } else {
                                interimTranscript += event.results[i][0].transcript;
                            }
                        }
                        if (finalSinceLastResult) {
                            finalTranscriptRef.current += finalSinceLastResult;
                        }
                        setLiveTranscript(finalTranscriptRef.current + interimTranscript);
                    }
                })["StandupPage.useEffect"];
                recognition.onend = ({
                    "StandupPage.useEffect": ()=>{
                        if (!processingRef.current && scrumState === 'listening') {
                            processTranscript(finalTranscriptRef.current || liveTranscript);
                        }
                    }
                })["StandupPage.useEffect"];
                recognition.onerror = ({
                    "StandupPage.useEffect": (event)=>{
                        if (event.error !== 'no-speech' && event.error !== 'aborted') {
                            toast({
                                title: 'Speech Recognition Error',
                                description: event.error,
                                variant: 'destructive'
                            });
                        }
                        if (!processingRef.current) {
                            processTranscript('');
                        }
                    }
                })["StandupPage.useEffect"];
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["StandupPage.useEffect"], []);
    const startStandup = async ()=>{
        setScrumState('starting');
        setProcessedUpdates([]);
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$2e3da6__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["runStandupFlow"])({
                jiraProjectKey,
                jiraUrl,
                jiraEmail,
                jiraApiToken
            });
            if (result.participants.length === 0) {
                toast({
                    title: 'No Users Found',
                    description: "Couldn't find any assigned users in that project to start the standup.",
                    variant: 'destructive'
                });
                setScrumState('idle');
                return;
            }
            setParticipants(result.participants);
            setCurrentUserIndex(0);
            playAudio(result.welcomeAudio, ()=>{
                startListening();
            });
        } catch (e) {
            const error = e instanceof Error ? e.message : 'An unknown error occurred.';
            toast({
                title: 'Could not start standup',
                description: error,
                variant: 'destructive'
            });
            setScrumState('idle');
        }
    };
    const endStandup = ()=>{
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        if (recognitionRef.current) {
            recognitionRef.current.abort();
        }
        setScrumState('idle');
        setParticipants([]);
        setCurrentUserIndex(0);
    };
    const getStatusText = ()=>{
        switch(scrumState){
            case 'idle':
                return 'Click "Start Scrum" to begin.';
            case 'starting':
                return 'Getting things ready...';
            case 'listening':
                return `Recording ${currentParticipant}'s update...`;
            case 'processing':
                return `Processing and saving for ${currentParticipant}...`;
            case 'speaking':
                return 'Speaking...';
            case 'finished':
                return "Standup complete! Great job, team.";
            default:
                return "Ready";
        }
    };
    const renderContent = ()=>{
        if (!isMounted) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 md:p-6 space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-24 w-full"
                    }, void 0, false, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 425,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-48 w-full"
                    }, void 0, false, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 426,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                        className: "h-64 w-full"
                    }, void 0, false, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 427,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 424,
                columnNumber: 9
            }, this);
        }
        if (scrumState !== 'idle') {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: "Daily Scrum Agent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 437,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: getStatusText()
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 438,
                                        columnNumber: 21
                                    }, this),
                                    scrumState === 'listening' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-4 right-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$countdown$2d$circle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CountdownCircle"], {
                                            timeLeft: timeLeft,
                                            totalTime: COUNTDOWN_SECONDS
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 441,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 440,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 436,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "flex flex-col items-center justify-center space-y-4 p-4 rounded-lg bg-muted/50 h-[380px]",
                                children: [
                                    scrumState !== 'idle' && scrumState !== 'finished' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-semibold",
                                                children: [
                                                    "Up next: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-primary",
                                                        children: currentParticipant || '...'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 449,
                                                        columnNumber: 75
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 449,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-2 text-muted-foreground",
                                                children: [
                                                    scrumState === 'listening' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                        className: "h-6 w-6 text-destructive animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 451,
                                                        columnNumber: 63
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "h-6 w-6 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 451,
                                                        columnNumber: 124
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            scrumState.charAt(0).toUpperCase() + scrumState.slice(1),
                                                            "..."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 452,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 450,
                                                columnNumber: 29
                                            }, this),
                                            liveTranscript && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-center text-muted-foreground p-2 bg-background/50 rounded-md max-h-24 overflow-y-auto",
                                                children: liveTranscript
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 455,
                                                columnNumber: 33
                                            }, this),
                                            scrumState === 'listening' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-full space-y-2 pt-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        htmlFor: "typed-update",
                                                        children: "Or type your update"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 460,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                                id: "typed-update",
                                                                placeholder: `Type update for ${currentParticipant}...`,
                                                                value: typedUpdate,
                                                                onChange: (e)=>setTypedUpdate(e.target.value),
                                                                rows: 3,
                                                                className: "pr-12"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 462,
                                                                columnNumber: 41
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                size: "icon",
                                                                className: "absolute right-2 top-1/2 -translate-y-1/2",
                                                                onClick: handleTypedSubmit,
                                                                disabled: !typedUpdate.trim(),
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                                    className: "h-5 w-5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/standup/page.tsx",
                                                                    lineNumber: 476,
                                                                    columnNumber: 45
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 470,
                                                                columnNumber: 41
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 461,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 459,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-4 pt-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: ()=>handleNextPerson(true),
                                                        variant: "outline",
                                                        disabled: scrumState !== 'listening',
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$skip$2d$forward$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SkipForward$3e$__["SkipForward"], {
                                                                className: "mr-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 483,
                                                                columnNumber: 136
                                                            }, this),
                                                            "Skip / Next"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 483,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: endStandup,
                                                        variant: "destructive",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                                                                className: "mr-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 484,
                                                                columnNumber: 84
                                                            }, this),
                                                            "End Standup"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 484,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 482,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true),
                                    scrumState === 'finished' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: endStandup,
                                        size: "lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                className: "mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 490,
                                                columnNumber: 29
                                            }, this),
                                            "Start Over"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 489,
                                        columnNumber: 26
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 445,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 435,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: [
                                            "Today's Updates (",
                                            processedUpdates.length,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 498,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: "AI-processed updates, saved to your spreadsheet."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 499,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 497,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                    className: "h-[380px]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: processedUpdates.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground text-center py-10",
                                            children: "No updates yet for today."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 505,
                                            columnNumber: 33
                                        }, this) : processedUpdates.map((update, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 p-3 rounded-lg bg-muted/50 relative group",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-semibold text-sm",
                                                        children: update.participantName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 509,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-foreground/90",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium",
                                                                children: "Update:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 510,
                                                                columnNumber: 83
                                                            }, this),
                                                            " ",
                                                            update.update
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 510,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-medium",
                                                                children: "Blocker:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 512,
                                                                columnNumber: 45
                                                            }, this),
                                                            update.blocker.toLowerCase() === 'none' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                variant: "secondary",
                                                                children: "None"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 514,
                                                                columnNumber: 49
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                variant: "destructive",
                                                                className: "flex items-center gap-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                        className: "h-3 w-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                                        lineNumber: 517,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    " ",
                                                                    update.blocker
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 516,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 511,
                                                        columnNumber: 41
                                                    }, this),
                                                    update.mentionedIssues && update.mentionedIssues.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "pt-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-semibold mb-1",
                                                                children: "Mentioned Tickets:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 523,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2",
                                                                children: update.mentionedIssues.map((issue)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: `${jiraUrl}/browse/${issue.key}`,
                                                                        target: "_blank",
                                                                        rel: "noopener noreferrer",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                            variant: "outline",
                                                                            className: "hover:bg-accent",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ticket$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ticket$3e$__["Ticket"], {
                                                                                    className: "h-3 w-3 mr-1"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/app/standup/page.tsx",
                                                                                    lineNumber: 533,
                                                                                    columnNumber: 65
                                                                                }, this),
                                                                                issue.key
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/app/standup/page.tsx",
                                                                            lineNumber: 532,
                                                                            columnNumber: 61
                                                                        }, this)
                                                                    }, issue.key, false, {
                                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                                        lineNumber: 526,
                                                                        columnNumber: 57
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 524,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 522,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, index, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 508,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 503,
                                        columnNumber: 25
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 502,
                                    columnNumber: 21
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 501,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 496,
                        columnNumber: 14
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 434,
                columnNumber: 9
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 md:p-6 space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                            className: "px-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: "Team Members"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 556,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: [
                                        "These are the active members in the '",
                                        jiraProjectKey,
                                        "' project."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 557,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 555,
                            columnNumber: 15
                        }, this),
                        isLoadingAssignees ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4",
                            children: Array.from({
                                length: 12
                            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                            className: "h-20 w-20 rounded-full"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 563,
                                            columnNumber: 23
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                            className: "h-4 w-24"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 564,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 562,
                                    columnNumber: 21
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 560,
                            columnNumber: 17
                        }, this) : assignees.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                            className: "h-[200px]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6",
                                children: assignees.map((assignee)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center text-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex h-20 w-20 items-center justify-center rounded-full bg-muted border-2 border-primary/50 text-4xl",
                                                "data-ai-hint": "person emoji",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "👤"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/standup/page.tsx",
                                                    lineNumber: 574,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 573,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-medium",
                                                children: assignee.displayName
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 576,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, assignee.accountId, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 572,
                                        columnNumber: 23
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 570,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 569,
                            columnNumber: 17
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center justify-center h-[200px] text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                    className: "h-16 w-16 text-muted-foreground"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 583,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "mt-4 text-lg font-semibold",
                                    children: "No Assignees Found"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 584,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm text-muted-foreground",
                                    children: [
                                        "Could not find any users with assigned tickets in the '",
                                        jiraProjectKey,
                                        "' project."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 585,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 582,
                            columnNumber: 17
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 554,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: "Submit a Written Standup Update"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 592,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: "If you prefer to type, you can submit your standup notes here."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 593,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 591,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleAsyncSubmit,
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 sm:col-span-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        htmlFor: "async-name",
                                                        children: "Your Name"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 599,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                        id: "async-name",
                                                        placeholder: "Enter your name",
                                                        value: asyncUpdateName,
                                                        onChange: (e)=>setAsyncUpdateName(e.target.value),
                                                        disabled: isSubmittingAsync
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 600,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 598,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 sm:col-span-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        htmlFor: "async-update",
                                                        children: "Your Update"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 609,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                        id: "async-update",
                                                        placeholder: "What did you do yesterday? What are you doing today? Any blockers?",
                                                        value: asyncUpdateText,
                                                        onChange: (e)=>setAsyncUpdateText(e.target.value),
                                                        rows: 3,
                                                        disabled: isSubmittingAsync
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 610,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 608,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 597,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        type: "submit",
                                        className: "w-full sm:w-auto",
                                        disabled: isSubmittingAsync,
                                        children: isSubmittingAsync ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "mr-2 h-4 w-4 animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/standup/page.tsx",
                                                    lineNumber: 622,
                                                    columnNumber: 25
                                                }, this),
                                                " Submitting..."
                                            ]
                                        }, void 0, true) : 'Submit Update'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 620,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 596,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 595,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 590,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$standup$2d$summary$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StandupSummary"], {
                    data: summaryData,
                    isLoading: isLoadingSummary,
                    jiraUrl: jiraUrl
                }, void 0, false, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 631,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/standup/page.tsx",
            lineNumber: 553,
            columnNumber: 8
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-screen bg-background",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto flex h-16 items-center justify-between px-4 md:px-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "icon",
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {}, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 643,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 642,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 641,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-xl font-bold tracking-tight",
                                    children: scrumState === 'idle' ? 'Daily Standup' : 'Live Standup Agent'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 646,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 640,
                            columnNumber: 11
                        }, this),
                        scrumState === 'idle' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: startStandup,
                            disabled: isLoadingAssignees || assignees.length === 0,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                    className: "mr-2"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 652,
                                    columnNumber: 17
                                }, this),
                                "Start Live Standup"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 651,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 639,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 638,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 overflow-y-auto",
                children: renderContent()
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 658,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audioRef,
                style: {
                    display: 'none'
                }
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 661,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/standup/page.tsx",
        lineNumber: 637,
        columnNumber: 5
    }, this);
}
_s(StandupPage, "ulAMQr+784kZLh7qCahcdVLmRuo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = StandupPage;
var _c;
__turbopack_context__.k.register(_c, "StandupPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_5289f23c._.js.map