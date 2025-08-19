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
"[project]/src/ai/flows/data:00727d [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40a25c5c3c2ef39d13aa8349f7b3e7500e4c84b3a7":"processStandupUpdate"},"src/ai/flows/process-standup-update.ts",""] */ __turbopack_context__.s({
    "processStandupUpdate": (()=>processStandupUpdate)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var processStandupUpdate = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40a25c5c3c2ef39d13aa8349f7b3e7500e4c84b3a7", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "processStandupUpdate"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vcHJvY2Vzcy1zdGFuZHVwLXVwZGF0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbid1c2Ugc2VydmVyJztcblxuLyoqXG4gKiBAZmlsZU92ZXJ2aWV3IEFuIEFJIGZsb3cgdG8gcHJvY2VzcyBhIHVzZXIncyBkYWlseSBzdGFuZHVwIHVwZGF0ZS5cbiAqXG4gKiAtIHByb2Nlc3NTdGFuZHVwVXBkYXRlIC0gRXh0cmFjdHMgdGlja2V0IGluZm8sIHN1bW1hcml6ZXMgdGhlIHVwZGF0ZSwgYW5kIHN0b3JlcyBpdC5cbiAqIC0gUHJvY2Vzc1N0YW5kdXBVcGRhdGVJbnB1dCAtIFRoZSBpbnB1dCB0eXBlIGZvciB0aGUgZmxvdy5cbiAqIC0gUHJvY2Vzc1N0YW5kdXBVcGRhdGVPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBmbG93LlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgeyBkYiB9IGZyb20gJ0AvbGliL2ZpcmViYXNlJztcbmltcG9ydCB7IGNvbGxlY3Rpb24sIGFkZERvYywgc2VydmVyVGltZXN0YW1wIH0gZnJvbSAnZmlyZWJhc2UvZmlyZXN0b3JlJztcbmltcG9ydCB7IGFkZENvbW1lbnRUb0ppcmFJc3N1ZSB9IGZyb20gJy4vYWRkLWNvbW1lbnQtdG8tamlyYS1pc3N1ZSc7XG5pbXBvcnQgeyBnb29nbGVBSSB9IGZyb20gJ0BnZW5raXQtYWkvZ29vZ2xlYWknO1xuXG4vLyBTY2hlbWFzXG5jb25zdCBQcm9jZXNzU3RhbmR1cFVwZGF0ZUlucHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBwYXJ0aWNpcGFudE5hbWU6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBuYW1lIG9mIHRoZSBwZXJzb24gZ2l2aW5nIHRoZSB1cGRhdGUuJyksXG4gIHVwZGF0ZVRleHQ6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJUaGUgdXNlcidzIHNwb2tlbiBzdGFuZHVwIHVwZGF0ZS5cIiksXG4gIGppcmFVcmw6IHouc3RyaW5nKCksXG4gIGppcmFFbWFpbDogei5zdHJpbmcoKSxcbiAgamlyYUFwaVRva2VuOiB6LnN0cmluZygpLFxufSk7XG5leHBvcnQgdHlwZSBQcm9jZXNzU3RhbmR1cFVwZGF0ZUlucHV0ID0gei5pbmZlcjx0eXBlb2YgUHJvY2Vzc1N0YW5kdXBVcGRhdGVJbnB1dFNjaGVtYT47XG5cbmNvbnN0IFByb2Nlc3NTdGFuZHVwVXBkYXRlT3V0cHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBzdW1tYXJ5OiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgZ2VuZXJhdGVkIG9uZS1saW5lIHN1bW1hcnkgb2YgdGhlIHN0YW5kdXAgdXBkYXRlLicpLFxuICBibG9ja2Vyczogei5zdHJpbmcoKS5vcHRpb25hbCgpLmRlc2NyaWJlKCdBbnkgYmxvY2tlcnMgdGhlIHVzZXIgbWVudGlvbmVkLicpLFxuICBtZW50aW9uZWRLZXlzOiB6LmFycmF5KHouc3RyaW5nKCkpLmRlc2NyaWJlKCdBIGxpc3Qgb2YgSmlyYSB0aWNrZXQga2V5cyBtZW50aW9uZWQgaW4gdGhlIHVwZGF0ZS4nKSxcbn0pO1xuZXhwb3J0IHR5cGUgUHJvY2Vzc1N0YW5kdXBVcGRhdGVPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dFNjaGVtYT47XG5cbi8vIFRvb2wgdG8gZXh0cmFjdCBKaXJhIHRpY2tldCBrZXlzIGZyb20gdGV4dFxuY29uc3QgZXh0cmFjdEppcmFLZXlzVG9vbCA9IGFpLmRlZmluZVRvb2woXG4gIHtcbiAgICBuYW1lOiAnZXh0cmFjdEppcmFLZXlzJyxcbiAgICBkZXNjcmlwdGlvbjogJ0V4dHJhY3RzIGFsbCBKaXJhIHRpY2tldCBrZXlzIChlLmcuLCBQUk9KLTEyMykgZnJvbSBhIGdpdmVuIHRleHQuJyxcbiAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xuICAgICAgdGV4dDogei5zdHJpbmcoKSxcbiAgICB9KSxcbiAgICBvdXRwdXRTY2hlbWE6IHoub2JqZWN0KHtcbiAgICAgIGtleXM6IHouYXJyYXkoei5zdHJpbmcoKSksXG4gICAgfSksXG4gIH0sXG4gIGFzeW5jICh7IHRleHQgfSkgPT4ge1xuICAgIGNvbnN0IHJlZ2V4ID0gLyhbQS1aXSstWzAtOV0rKS9naTtcbiAgICBjb25zdCBtYXRjaGVzID0gdGV4dC5tYXRjaChyZWdleCkgfHwgW107XG4gICAgcmV0dXJuIHsga2V5czogQXJyYXkuZnJvbShuZXcgU2V0KG1hdGNoZXMubWFwKGtleSA9PiBrZXkudG9VcHBlckNhc2UoKSkpKSB9O1xuICB9XG4pO1xuXG5jb25zdCBhZGRDb21tZW50VG9vbCA9IGFpLmRlZmluZVRvb2woe1xuICAgIG5hbWU6ICdhZGRDb21tZW50VG9KaXJhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0FkZHMgYSBjb21tZW50IHRvIGEgc3BlY2lmaWMgSmlyYSBpc3N1ZS4nLFxuICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgIGlzc3VlS2V5OiB6LnN0cmluZygpLFxuICAgICAgICBjb21tZW50Qm9keTogei5zdHJpbmcoKSxcbiAgICAgICAgamlyYVVybDogei5zdHJpbmcoKSxcbiAgICAgICAgamlyYUVtYWlsOiB6LnN0cmluZygpLFxuICAgICAgICBqaXJhQXBpVG9rZW46IHouc3RyaW5nKCksXG4gICAgfSksXG4gICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgIHN1Y2Nlc3M6IHouYm9vbGVhbigpLFxuICAgIH0pLFxufSwgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgYWRkQ29tbWVudFRvSmlyYUlzc3VlKGlucHV0KTtcbiAgICByZXR1cm4geyBzdWNjZXNzOiByZXN1bHQuc3VjY2VzcyB9O1xufSk7XG5cbmNvbnN0IHByb2Nlc3NTdGFuZHVwVXBkYXRlRmxvdyA9IGFpLmRlZmluZUZsb3coXG4gIHtcbiAgICBuYW1lOiAncHJvY2Vzc1N0YW5kdXBVcGRhdGVGbG93JyxcbiAgICBpbnB1dFNjaGVtYTogUHJvY2Vzc1N0YW5kdXBVcGRhdGVJbnB1dFNjaGVtYSxcbiAgICBvdXRwdXRTY2hlbWE6IFByb2Nlc3NTdGFuZHVwVXBkYXRlT3V0cHV0U2NoZW1hLFxuICB9LFxuICBhc3luYyAoaW5wdXQpID0+IHtcbiAgICAvLyBTdGVwIDE6IEV4dHJhY3QgSmlyYSB0aWNrZXQga2V5cyBmcm9tIHRoZSB1cGRhdGUgdGV4dFxuICAgIGNvbnN0IHsga2V5cyB9ID0gYXdhaXQgZXh0cmFjdEppcmFLZXlzVG9vbCh7IHRleHQ6IGlucHV0LnVwZGF0ZVRleHQgfSk7XG5cbiAgICBsZXQgdGlja2V0Q29udGV4dCA9IFwiTm8gSmlyYSB0aWNrZXRzIHdlcmUgbWVudGlvbmVkLlwiO1xuICAgIGlmIChrZXlzLmxlbmd0aCA+IDApIHtcbiAgICAgIHRpY2tldENvbnRleHQgPSBgVGhlIHVzZXIgbWVudGlvbmVkIHRoZSBmb2xsb3dpbmcgSmlyYSB0aWNrZXRzOiAke2tleXMuam9pbignLCAnKX0uYDtcbiAgICB9XG4gICAgXG4gICAgLy8gU3RlcCAyOiBHZW5lcmF0ZSBzdW1tYXJ5IGFuZCBpZGVudGlmeSBibG9ja2Vyc1xuICAgIGNvbnN0IHN1bW1hcnlQcm9tcHQgPSBgWW91IGFyZSBhIHRlYW0gbGVhZCBydW5uaW5nIGEgc3RhbmR1cCBtZWV0aW5nLiBBIHRlYW0gbWVtYmVyLCB7e3BhcnRpY2lwYW50TmFtZX19LCBoYXMgcHJvdmlkZWQgYW4gdXBkYXRlLlxuICAgIEJhc2VkIG9uIHRoZWlyIHVwZGF0ZSwgZ2VuZXJhdGUgYSBjb25jaXNlLCBvbmUtbGluZSBzdW1tYXJ5IG9mIHRoZWlyIHN0YXR1cyBhbmQgaWRlbnRpZnkgYW55IGJsb2NrZXJzIHRoZXkgbWVudGlvbmVkLlxuICAgIFxuICAgICoqUGFydGljaXBhbnQ6Kioge3twYXJ0aWNpcGFudE5hbWV9fVxuICAgIFxuICAgICoqVGhlaXIgVmVyYmFsIFVwZGF0ZToqKlxuICAgIFwie3t7dXBkYXRlVGV4dH19fVwiXG4gICAgXG4gICAgKipKaXJhIFRpY2tldCBDb250ZXh0OioqXG4gICAge3t7dGlja2V0Q29udGV4dH19fVxuICAgIFxuICAgIFlvdXIgcmVzcG9uc2Ugc2hvdWxkIGJlIHN0cnVjdHVyZWQgYXMgYSBKU09OIG9iamVjdCB3aXRoIGEgXCJzdW1tYXJ5XCIgYW5kIGFuIG9wdGlvbmFsIFwiYmxvY2tlcnNcIiBmaWVsZC5gO1xuXG4gICAgY29uc3QgeyBvdXRwdXQ6IHN0cnVjdHVyZWRTdW1tYXJ5IH0gPSBhd2FpdCBhaS5nZW5lcmF0ZSh7XG4gICAgICBwcm9tcHQ6IHN1bW1hcnlQcm9tcHQsXG4gICAgICBtb2RlbDogZ29vZ2xlQUkubW9kZWwoXCJnZW1pbmktMS41LWZsYXNoXCIpLFxuICAgICAgY29udGV4dDoge1xuICAgICAgICBwYXJ0aWNpcGFudE5hbWU6IGlucHV0LnBhcnRpY2lwYW50TmFtZSxcbiAgICAgICAgdXBkYXRlVGV4dDogaW5wdXQudXBkYXRlVGV4dCxcbiAgICAgICAgdGlja2V0Q29udGV4dDogdGlja2V0Q29udGV4dCxcbiAgICAgIH0sXG4gICAgICBvdXRwdXQ6IHtcbiAgICAgICAgICBzY2hlbWE6IHoub2JqZWN0KHtcbiAgICAgICAgICAgICAgc3VtbWFyeTogei5zdHJpbmcoKSxcbiAgICAgICAgICAgICAgYmxvY2tlcnM6IHouc3RyaW5nKCkub3B0aW9uYWwoKSxcbiAgICAgICAgICB9KVxuICAgICAgfSxcbiAgICAgIGNvbmZpZzogeyB0ZW1wZXJhdHVyZTogMC4zIH0sXG4gICAgfSk7XG5cbiAgICBpZiAoIXN0cnVjdHVyZWRTdW1tYXJ5KSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIkZhaWxlZCB0byBnZW5lcmF0ZSBhIHN1bW1hcnkgZm9yIHRoZSBzdGFuZHVwIHVwZGF0ZS5cIik7XG4gICAgfVxuICAgIFxuICAgIC8vIFN0ZXAgMzogQWRkIHRoZSB1cGRhdGUgYXMgYSBjb21tZW50IHRvIGVhY2ggbWVudGlvbmVkIEppcmEgdGlja2V0XG4gICAgaWYgKGtleXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBjb21tZW50Qm9keSA9IGBTdGFuZHVwIHVwZGF0ZSBmcm9tICR7aW5wdXQucGFydGljaXBhbnROYW1lfTpcXG5cXG4ke2lucHV0LnVwZGF0ZVRleHR9YDtcbiAgICAgICAgZm9yIChjb25zdCBrZXkgb2Yga2V5cykge1xuICAgICAgICAgICAgYXdhaXQgYWRkQ29tbWVudFRvb2woeyBcbiAgICAgICAgICAgICAgICBpc3N1ZUtleToga2V5LCBcbiAgICAgICAgICAgICAgICBjb21tZW50Qm9keSxcbiAgICAgICAgICAgICAgICBqaXJhVXJsOiBpbnB1dC5qaXJhVXJsLFxuICAgICAgICAgICAgICAgIGppcmFFbWFpbDogaW5wdXQuamlyYUVtYWlsLFxuICAgICAgICAgICAgICAgIGppcmFBcGlUb2tlbjogaW5wdXQuamlyYUFwaVRva2VuLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgXG4gICAgLy8gU3RlcCA0OiBTdG9yZSB0aGUgcmVzdWx0IGluIEZpcmVzdG9yZVxuICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGFkZERvYyhjb2xsZWN0aW9uKGRiLCAnc3RhbmR1cHMnKSwge1xuICAgICAgICAgICAgcGFydGljaXBhbnROYW1lOiBpbnB1dC5wYXJ0aWNpcGFudE5hbWUsXG4gICAgICAgICAgICBzdW1tYXJ5OiBzdHJ1Y3R1cmVkU3VtbWFyeS5zdW1tYXJ5LFxuICAgICAgICAgICAgYmxvY2tlcnM6IHN0cnVjdHVyZWRTdW1tYXJ5LmJsb2NrZXJzIHx8IG51bGwsXG4gICAgICAgICAgICBtZW50aW9uZWRLZXlzOiBrZXlzLFxuICAgICAgICAgICAgdGltZXN0YW1wOiBzZXJ2ZXJUaW1lc3RhbXAoKSxcbiAgICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmVycm9yKFwiRmlyZXN0b3JlIGVycm9yOiBGYWlsZWQgdG8gc2F2ZSBzdGFuZHVwIHVwZGF0ZS5cIiwgZSk7XG4gICAgfVxuXG4gICAgLy8gU3RlcCA1OiBSZXR1cm4gdGhlIHN1bW1hcnksIGJsb2NrZXJzLCBhbmQgdGlja2V0IGRldGFpbHMgdG8gdGhlIGNsaWVudFxuICAgIHJldHVybiB7IC4uLnN0cnVjdHVyZWRTdW1tYXJ5LCBtZW50aW9uZWRLZXlzOiBrZXlzIH07XG4gIH1cbik7XG5cblxuLy8gRXhwb3J0ZWQgZnVuY3Rpb24gdG8gYmUgY2FsbGVkIGZyb20gdGhlIGNsaWVudFxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHByb2Nlc3NTdGFuZHVwVXBkYXRlKGlucHV0OiBQcm9jZXNzU3RhbmR1cFVwZGF0ZUlucHV0KTogUHJvbWlzZTxQcm9jZXNzU3RhbmR1cFVwZGF0ZU91dHB1dD4ge1xuICByZXR1cm4gcHJvY2Vzc1N0YW5kdXBVcGRhdGVGbG93KGlucHV0KTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoib1RBNEpzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:d24a8e [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40ef4c33d27a3efed516b38256ff74e19e58ebda32":"runStandupFlow"},"src/ai/flows/start-standup-flow.ts",""] */ __turbopack_context__.s({
    "runStandupFlow": (()=>runStandupFlow)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var runStandupFlow = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40ef4c33d27a3efed516b38256ff74e19e58ebda32", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "runStandupFlow"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vc3RhcnQtc3RhbmR1cC1mbG93LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIlxuJ3VzZSBzZXJ2ZXInO1xuXG4vKipcbiAqIEBmaWxlT3ZlcnZpZXcgQW4gQUkgZmxvdyB0byBzdGFydCBhIGRhaWx5IHN0YW5kdXAgbWVldGluZy5cbiAqXG4gKiAtIHJ1blN0YW5kdXBGbG93IC0gRmV0Y2hlcyB0ZWFtIG1lbWJlcnMgZnJvbSBKaXJhIGFuZCBnZW5lcmF0ZXMgYSB3ZWxjb21lIG1lc3NhZ2UuXG4gKiAtIFN0YXJ0U3RhbmR1cElucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBmbG93LlxuICogLSBTdGFydFN0YW5kdXBPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBmbG93LlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ3pvZCc7XG5pbXBvcnQgeyBzZWFyY2hKaXJhIH0gZnJvbSAnQC9saWIvYWN0aW9ucyc7XG5pbXBvcnQgeyB0ZXh0VG9TcGVlY2ggfSBmcm9tICcuL3RleHQtdG8tc3BlZWNoJztcbmltcG9ydCB7IGdvb2dsZUFJIH0gZnJvbSAnQGdlbmtpdC1haS9nb29nbGVhaSc7XG5cbi8vIFNjaGVtYXNcbmNvbnN0IFN0YXJ0U3RhbmR1cElucHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBqaXJhUHJvamVjdEtleTogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSBKaXJhIHByb2plY3Qga2V5IHRvIGZldGNoIHVzZXJzIGZyb20gKGUuZy4sICdQSE9FTklYJykuXCIpLFxuICBqaXJhVXJsOiB6LnN0cmluZygpLFxuICBqaXJhRW1haWw6IHouc3RyaW5nKCksXG4gIGppcmFBcGlUb2tlbjogei5zdHJpbmcoKSxcbn0pO1xuZXhwb3J0IHR5cGUgU3RhcnRTdGFuZHVwSW5wdXQgPSB6LmluZmVyPHR5cGVvZiBTdGFydFN0YW5kdXBJbnB1dFNjaGVtYT47XG5cbmNvbnN0IFN0YXJ0U3RhbmR1cE91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgcGFydGljaXBhbnRzOiB6LmFycmF5KHouc3RyaW5nKCkpLmRlc2NyaWJlKCdBIGxpc3Qgb2YgcGFydGljaXBhbnQgbmFtZXMgZmV0Y2hlZCBmcm9tIEppcmEuJyksXG4gIHdlbGNvbWVBdWRpbzogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSB3ZWxjb21lIGF1ZGlvIGFzIGEgZGF0YSBVUkkuXCIpLFxufSk7XG5leHBvcnQgdHlwZSBTdGFydFN0YW5kdXBPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBTdGFydFN0YW5kdXBPdXRwdXRTY2hlbWE+O1xuXG5cbi8vIFRvb2wgdG8gZ2V0IHVzZXJzIGZyb20gYSBKaXJhIHByb2plY3RcbmNvbnN0IGdldEppcmFVc2Vyc1Rvb2wgPSBhaS5kZWZpbmVUb29sKFxuICB7XG4gICAgbmFtZTogJ2dldEppcmFVc2VycycsXG4gICAgZGVzY3JpcHRpb246ICdHZXRzIGEgdW5pcXVlIGxpc3Qgb2YgdXNlcnMgYXNzaWduZWQgdG8gaXNzdWVzIGluIGEgc3BlY2lmaWMgSmlyYSBwcm9qZWN0LicsXG4gICAgaW5wdXRTY2hlbWE6IHoub2JqZWN0KHtcbiAgICAgIGpxbDogei5zdHJpbmcoKSxcbiAgICAgIGppcmFVcmw6IHouc3RyaW5nKCksXG4gICAgICBqaXJhRW1haWw6IHouc3RyaW5nKCksXG4gICAgICBqaXJhQXBpVG9rZW46IHouc3RyaW5nKCksXG4gICAgfSksXG4gICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICB1c2Vyczogei5hcnJheSh6LnN0cmluZygpKSxcbiAgICB9KSxcbiAgfSxcbiAgYXN5bmMgKHsganFsLCBqaXJhVXJsLCBqaXJhRW1haWwsIGppcmFBcGlUb2tlbiB9KSA9PiB7XG4gICAgY29uc3Qgc2VhcmNoUmVzdWx0ID0gYXdhaXQgc2VhcmNoSmlyYSh7IGpxbCwgamlyYVVybCwgamlyYUVtYWlsLCBqaXJhQXBpVG9rZW4gfSk7XG4gICAgXG4gICAgaWYgKCdlcnJvcicgaW4gc2VhcmNoUmVzdWx0KSB7XG4gICAgICAvLyBSZXR1cm4gYW4gZW1wdHkgbGlzdCBpZiB0aGVyZSdzIGFuIGVycm9yLCB0aGUgZmxvdyBjYW4gaGFuZGxlIGl0XG4gICAgICByZXR1cm4geyB1c2VyczogW10gfTtcbiAgICB9XG4gICAgXG4gICAgY29uc3QgdXNlclNldCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIHNlYXJjaFJlc3VsdC5mb3JFYWNoKGlzc3VlID0+IHtcbiAgICAgIC8vIFRoZSBhc3NpZ25lZSBmaWVsZCBpcyBhbiBvYmplY3Qgd2l0aCBhIGRpc3BsYXlOYW1lIHByb3BlcnR5XG4gICAgICBpZiAoaXNzdWUuYXNzaWduZWUgJiYgaXNzdWUuYXNzaWduZWUuZGlzcGxheU5hbWUpIHtcbiAgICAgICAgdXNlclNldC5hZGQoaXNzdWUuYXNzaWduZWUuZGlzcGxheU5hbWUpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIFxuICAgIHJldHVybiB7IHVzZXJzOiBBcnJheS5mcm9tKHVzZXJTZXQpIH07XG4gIH1cbik7XG5cblxuLy8gTWFpbiBmbG93XG5jb25zdCBzdGFuZHVwQ29uZHVjdG9yRmxvdyA9IGFpLmRlZmluZUZsb3coXG4gIHtcbiAgICBuYW1lOiAnc3RhbmR1cENvbmR1Y3RvckZsb3cnLFxuICAgIGlucHV0U2NoZW1hOiBTdGFydFN0YW5kdXBJbnB1dFNjaGVtYSxcbiAgICBvdXRwdXRTY2hlbWE6IFN0YXJ0U3RhbmR1cE91dHB1dFNjaGVtYSxcbiAgfSxcbiAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgLy8gU3RlcCAxOiBHZXQgbGlzdCBvZiB1c2VycyBmcm9tIEppcmFcbiAgICBjb25zdCB7IHVzZXJzIH0gPSBhd2FpdCBnZXRKaXJhVXNlcnNUb29sKHtcbiAgICAgIGpxbDogYHByb2plY3QgPSBcIiR7aW5wdXQuamlyYVByb2plY3RLZXl9XCIgQU5EIGFzc2lnbmVlIGlzIG5vdCBFTVBUWSBPUkRFUiBCWSB1cGRhdGVkIERFU0NgLFxuICAgICAgLi4uaW5wdXQsXG4gICAgfSk7XG4gICAgXG4gICAgbGV0IHBhcnRpY2lwYW50cyA9IHVzZXJzO1xuICAgIGlmIChwYXJ0aWNpcGFudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAvLyBGYWxsYmFjayB0byBkdW1teSB1c2VycyBpZiBKaXJhIHNlYXJjaCBmYWlscyBvciByZXR1cm5zIG5vIG9uZVxuICAgICAgcGFydGljaXBhbnRzID0gWydSaXRpaycsICdKYW5lJ107XG4gICAgfVxuXG5cbiAgICAvLyBTdGVwIDI6IEdlbmVyYXRlIGEgd2VsY29tZSBtZXNzYWdlIHdpdGggdGhlIGZpcnN0IHVzZXIncyBuYW1lXG4gICAgY29uc3QgZmlyc3RVc2VyID0gcGFydGljaXBhbnRzWzBdO1xuICAgIGNvbnN0IHByb21wdCA9IGBZb3UgYXJlIGEgZnJpZW5kbHkgYW5kIGVmZmljaWVudCBzdGFuZHVwIG1lZXRpbmcgZmFjaWxpdGF0b3IuXG4gICAgICBHZW5lcmF0ZSBhIGJyaWVmLCB3ZWxjb21pbmcgb3BlbmluZyBsaW5lIHRvIHN0YXJ0IHRoZSBkYWlseSBzdGFuZHVwLlxuICAgICAgVGhlIGZpcnN0IHBlcnNvbiB0byBnaXZlIGFuIHVwZGF0ZSBpcyB7e2ZpcnN0VXNlcn19LlxuICAgICAgXG4gICAgICBFeGFtcGxlOiBcIkdvb2QgbW9ybmluZywgdGVhbSEgVGltZSBmb3Igb3VyIGRhaWx5IHN0YW5kdXAuIExldCdzIGtpY2sgdGhpbmdzIG9mZiB3aXRoIHt7Zmlyc3RVc2VyfX0uIFdoYXQncyB5b3VyIHVwZGF0ZT9cImA7XG5cbiAgICBjb25zdCB7IHRleHQ6IHdlbGNvbWVUZXh0IH0gPSBhd2FpdCBhaS5nZW5lcmF0ZSh7XG4gICAgICBwcm9tcHQ6IHByb21wdCxcbiAgICAgIG1vZGVsOiBnb29nbGVBSS5tb2RlbChcImdlbWluaS0xLjUtZmxhc2hcIiksXG4gICAgICBjb250ZXh0OiB7XG4gICAgICAgIGZpcnN0VXNlcixcbiAgICAgIH0sXG4gICAgICBjb25maWc6IHsgdGVtcGVyYXR1cmU6IDAuNyB9LFxuICAgIH0pO1xuICAgIFxuICAgIGlmICghd2VsY29tZVRleHQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiRmFpbGVkIHRvIGdlbmVyYXRlIGEgd2VsY29tZSBtZXNzYWdlLlwiKTtcbiAgICB9XG5cbiAgICAvLyBTdGVwIDM6IENvbnZlcnQgdGhlIHdlbGNvbWUgbWVzc2FnZSB0byBzcGVlY2hcbiAgICBjb25zdCB7IGF1ZGlvOiB3ZWxjb21lQXVkaW8gfSA9IGF3YWl0IHRleHRUb1NwZWVjaCh3ZWxjb21lVGV4dCk7XG5cbiAgICAvLyBTdGVwIDQ6IFJldHVybiB0aGUgcGFydGljaXBhbnRzIGFuZCB0aGUgd2VsY29tZSBhdWRpb1xuICAgIHJldHVybiB7XG4gICAgICBwYXJ0aWNpcGFudHM6IHBhcnRpY2lwYW50cyxcbiAgICAgIHdlbGNvbWVBdWRpbyxcbiAgICB9O1xuICB9XG4pO1xuXG5cbi8vIEV4cG9ydGVkIGZ1bmN0aW9uIHRvIGJlIGNhbGxlZCBmcm9tIHRoZSBjbGllbnRcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5TdGFuZHVwRmxvdyhpbnB1dDogU3RhcnRTdGFuZHVwSW5wdXQpOiBQcm9taXNlPFN0YXJ0U3RhbmR1cE91dHB1dD4ge1xuICByZXR1cm4gc3RhbmR1cENvbmR1Y3RvckZsb3coaW5wdXQpO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiIwU0E0SHNCIn0=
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
"[project]/src/lib/firebase.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
// Import the functions you need from the SDKs you need
__turbopack_context__.s({
    "app": (()=>app),
    "db": (()=>db)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm2017.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
;
;
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};
// Initialize Firebase
const app = !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getApps"])().length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["initializeApp"])(firebaseConfig) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getApp"])();
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirestore"])(app);
;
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
"[project]/src/app/standup/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>StandupPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$559918__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:559918 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$00727d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:00727d [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$d24a8e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:d24a8e [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$acef12__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:acef12 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-local-storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/format.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.js [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$skip$2d$forward$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SkipForward$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/skip-forward.js [app-client] (ecmascript) <export default as SkipForward>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.js [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$countdown$2d$circle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/countdown-circle.tsx [app-client] (ecmascript)");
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
const COUNTDOWN_SECONDS = 30;
function StandupPage() {
    _s();
    const [jiraUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraUrl', 'https://rittest.atlassian.net');
    const [jiraEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraEmail', '');
    const [jiraApiToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraApiToken', '');
    const [jiraProjectKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$local$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jiraProjectKey', 'RIT');
    const [assignees, setAssignees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoadingAssignees, setIsLoadingAssignees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [scrumState, setScrumState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('idle');
    const [transcript, setTranscript] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [participants, setParticipants] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentUserIndex, setCurrentUserIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [todaysUpdates, setTodaysUpdates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [timeLeft, setTimeLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(COUNTDOWN_SECONDS);
    const recognitionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const finalTranscriptRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const currentParticipant = participants[currentUserIndex];
    // Fetch assignees on component mount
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
            fetchAssignees();
        }
    }["StandupPage.useEffect"], [
        jiraProjectKey,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
        toast
    ]);
    // Fetch today's standup updates from Firestore
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            const today = new Date();
            const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const standupsCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'standups');
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])(standupsCollection, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('timestamp', '>=', startOfToday), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('timestamp', 'desc'));
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onSnapshot"])(q, {
                "StandupPage.useEffect.unsubscribe": (snapshot)=>{
                    const updates = snapshot.docs.map({
                        "StandupPage.useEffect.unsubscribe.updates": (doc)=>({
                                id: doc.id,
                                ...doc.data()
                            })
                    }["StandupPage.useEffect.unsubscribe.updates"]);
                    setTodaysUpdates(updates);
                }
            }["StandupPage.useEffect.unsubscribe"]);
            return ({
                "StandupPage.useEffect": ()=>unsubscribe()
            })["StandupPage.useEffect"];
        }
    }["StandupPage.useEffect"], []);
    const playAudio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[playAudio]": (audioDataUri, onEndCallback = ({
            "StandupPage.useCallback[playAudio]": ()=>{}
        })["StandupPage.useCallback[playAudio]"])=>{
            if (audioRef.current) {
                setScrumState('speaking');
                audioRef.current.src = audioDataUri;
                audioRef.current.play().catch({
                    "StandupPage.useCallback[playAudio]": (e)=>console.error("Audio play failed:", e)
                }["StandupPage.useCallback[playAudio]"]);
                audioRef.current.onended = onEndCallback;
            }
        }
    }["StandupPage.useCallback[playAudio]"], []);
    const stopListening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[stopListening]": ()=>{
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
            recognitionRef.current?.stop();
        }
    }["StandupPage.useCallback[stopListening]"], []);
    const handleNextPerson = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[handleNextPerson]": async (isSkip = false)=>{
            stopListening();
            const nextIndex = currentUserIndex + 1;
            if (nextIndex >= participants.length) {
                setScrumState('processing');
                const { audio } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$acef12__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["textToSpeech"])("That's everyone! Great standup, team.");
                playAudio(audio, {
                    "StandupPage.useCallback[handleNextPerson]": ()=>setScrumState('finished')
                }["StandupPage.useCallback[handleNextPerson]"]);
                return;
            }
            setCurrentUserIndex(nextIndex);
            const nextParticipant = participants[nextIndex];
            setTranscript('');
            finalTranscriptRef.current = '';
            setScrumState('processing');
            const textToSay = isSkip ? `Okay, skipping for now. Next up is ${nextParticipant}. What's your update?` : `Thank you, ${currentParticipant}. Next up is ${nextParticipant}. What's your update?`;
            const { audio } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$acef12__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["textToSpeech"])(textToSay);
            playAudio(audio, {
                "StandupPage.useCallback[handleNextPerson]": ()=>setScrumState('listening')
            }["StandupPage.useCallback[handleNextPerson]"]);
        }
    }["StandupPage.useCallback[handleNextPerson]"], [
        currentUserIndex,
        participants,
        playAudio,
        currentParticipant,
        stopListening
    ]);
    const handleProcessUpdate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StandupPage.useCallback[handleProcessUpdate]": async (text)=>{
            if (!text.trim() || !currentParticipant) {
                setScrumState('listening');
                return;
            }
            setScrumState('processing');
            try {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$00727d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["processStandupUpdate"])({
                    participantName: currentParticipant,
                    updateText: text,
                    jiraUrl,
                    jiraEmail,
                    jiraApiToken
                });
                toast({
                    title: `Update processed for ${currentParticipant}!`,
                    description: 'AI has generated their summary and commented on mentioned tickets.'
                });
            } catch (e) {
                const error = e instanceof Error ? e.message : 'An unknown error occurred.';
                toast({
                    title: 'Processing Failed',
                    description: error,
                    variant: 'destructive'
                });
            } finally{
                handleNextPerson(false);
            }
        }
    }["StandupPage.useCallback[handleProcessUpdate]"], [
        currentParticipant,
        jiraUrl,
        jiraEmail,
        jiraApiToken,
        toast,
        handleNextPerson
    ]);
    // Initialize and manage Speech Recognition
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            if ("object" !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                recognitionRef.current = new SpeechRecognition();
                const recognition = recognitionRef.current;
                recognition.continuous = true; // Listen continuously
                recognition.lang = 'en-US';
                recognition.interimResults = true;
                recognition.onresult = ({
                    "StandupPage.useEffect": (event)=>{
                        let interim = '';
                        let final = '';
                        for(let i = event.resultIndex; i < event.results.length; ++i){
                            if (event.results[i].isFinal) {
                                final += event.results[i][0].transcript;
                            } else {
                                interim += event.results[i][0].transcript;
                            }
                        }
                        if (final) finalTranscriptRef.current += final + ' ';
                        setTranscript(finalTranscriptRef.current + interim);
                    }
                })["StandupPage.useEffect"];
                recognition.onend = ({
                    "StandupPage.useEffect": ()=>{
                        if (scrumState === 'listening' && finalTranscriptRef.current.trim()) {
                            handleProcessUpdate(finalTranscriptRef.current);
                        }
                        finalTranscriptRef.current = '';
                    }
                })["StandupPage.useEffect"];
                recognition.onerror = ({
                    "StandupPage.useEffect": (event)=>{
                        if (event.error !== 'no-speech' && event.error !== 'aborted') {
                            toast({
                                title: 'Voice recognition error',
                                description: event.error,
                                variant: 'destructive'
                            });
                        }
                    }
                })["StandupPage.useEffect"];
            }
            return ({
                "StandupPage.useEffect": ()=>{
                    stopListening();
                    recognitionRef.current?.abort();
                }
            })["StandupPage.useEffect"];
        }
    }["StandupPage.useEffect"], [
        scrumState,
        handleProcessUpdate,
        toast,
        stopListening
    ]);
    // Start listening and timer when state changes to 'listening'
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StandupPage.useEffect": ()=>{
            if (scrumState === 'listening') {
                if (recognitionRef.current) {
                    recognitionRef.current.start();
                }
                setTimeLeft(COUNTDOWN_SECONDS);
                timerRef.current = setInterval({
                    "StandupPage.useEffect": ()=>{
                        setTimeLeft({
                            "StandupPage.useEffect": (prev)=>{
                                if (prev <= 1) {
                                    stopListening();
                                    return 0;
                                }
                                return prev - 1;
                            }
                        }["StandupPage.useEffect"]);
                    }
                }["StandupPage.useEffect"], 1000);
            }
            return ({
                "StandupPage.useEffect": ()=>{
                    if (timerRef.current) clearInterval(timerRef.current);
                }
            })["StandupPage.useEffect"];
        }
    }["StandupPage.useEffect"], [
        scrumState,
        stopListening
    ]);
    const startStandup = async ()=>{
        setScrumState('starting');
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$d24a8e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["runStandupFlow"])({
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
            setTranscript('');
            finalTranscriptRef.current = '';
            playAudio(result.welcomeAudio, ()=>{
                setScrumState('listening');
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
        stopListening();
        setScrumState('idle');
        setParticipants([]);
        setCurrentUserIndex(0);
        setTranscript('');
        finalTranscriptRef.current = '';
    };
    const getStatusText = ()=>{
        switch(scrumState){
            case 'idle':
                return 'Click "Start Scrum" to begin.';
            case 'starting':
                return 'Getting things ready...';
            case 'listening':
                return `Listening for ${currentParticipant}'s update...`;
            case 'processing':
                return `Processing update for ${currentParticipant}...`;
            case 'speaking':
                return 'Speaking...';
            case 'finished':
                return "Standup complete! Great job, team.";
            default:
                return "Ready";
        }
    };
    const renderContent = ()=>{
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
                                        lineNumber: 282,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: getStatusText()
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 283,
                                        columnNumber: 21
                                    }, this),
                                    scrumState === 'listening' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-4 right-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$countdown$2d$circle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CountdownCircle"], {
                                            timeLeft: timeLeft,
                                            totalTime: COUNTDOWN_SECONDS
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 286,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 281,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                className: "flex flex-col items-center justify-center space-y-4 p-4 rounded-lg bg-muted/50 h-[300px]",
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
                                                        lineNumber: 294,
                                                        columnNumber: 75
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 294,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-2 text-muted-foreground",
                                                children: [
                                                    scrumState === 'listening' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                        className: "h-6 w-6 text-destructive animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 296,
                                                        columnNumber: 63
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "h-6 w-6 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 296,
                                                        columnNumber: 124
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: [
                                                            scrumState.charAt(0).toUpperCase() + scrumState.slice(1),
                                                            "..."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 297,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 295,
                                                columnNumber: 29
                                            }, this),
                                            transcript && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-md italic text-center text-foreground/80",
                                                children: [
                                                    '"',
                                                    transcript,
                                                    '"'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 299,
                                                columnNumber: 44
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
                                                                lineNumber: 301,
                                                                columnNumber: 136
                                                            }, this),
                                                            "Skip / Next"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 301,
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
                                                                lineNumber: 302,
                                                                columnNumber: 84
                                                            }, this),
                                                            "End Standup"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 302,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 300,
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
                                                lineNumber: 308,
                                                columnNumber: 29
                                            }, this),
                                            "Start Over"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 307,
                                        columnNumber: 26
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 290,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 280,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        children: [
                                            "Today's Updates (",
                                            todaysUpdates.length,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 316,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        children: "A live summary of all updates given today."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 317,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 315,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                    className: "h-[300px]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: todaysUpdates.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground text-center py-10",
                                            children: "No updates yet for today."
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/standup/page.tsx",
                                            lineNumber: 323,
                                            columnNumber: 33
                                        }, this) : todaysUpdates.map((update)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 p-3 rounded-lg bg-muted/50",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-semibold text-sm",
                                                                children: update.participantName
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 328,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-muted-foreground",
                                                                children: update.timestamp ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(new Date(update.timestamp.seconds * 1000), 'p') : ''
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 329,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 327,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-foreground/90",
                                                        children: update.summary
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 333,
                                                        columnNumber: 41
                                                    }, this),
                                                    update.blockers && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-destructive font-semibold",
                                                        children: [
                                                            "Blocker: ",
                                                            update.blockers
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 334,
                                                        columnNumber: 61
                                                    }, this),
                                                    update.mentionedKeys?.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap gap-2 pt-1",
                                                        children: update.mentionedKeys.map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                variant: "secondary",
                                                                children: key
                                                            }, key, false, {
                                                                fileName: "[project]/src/app/standup/page.tsx",
                                                                lineNumber: 337,
                                                                columnNumber: 82
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/standup/page.tsx",
                                                        lineNumber: 336,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, update.id, true, {
                                                fileName: "[project]/src/app/standup/page.tsx",
                                                lineNumber: 326,
                                                columnNumber: 37
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 321,
                                        columnNumber: 25
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 320,
                                    columnNumber: 21
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 319,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 314,
                        columnNumber: 14
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 279,
                columnNumber: 9
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 md:p-6",
            children: isLoadingAssignees ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                lineNumber: 357,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
                                className: "h-4 w-24"
                            }, void 0, false, {
                                fileName: "[project]/src/app/standup/page.tsx",
                                lineNumber: 358,
                                columnNumber: 21
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 356,
                        columnNumber: 19
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 354,
                columnNumber: 15
            }, this) : assignees.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                className: "h-[calc(100vh-200px)]",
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
                                        lineNumber: 368,
                                        columnNumber: 25
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 367,
                                    columnNumber: 23
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium",
                                    children: assignee.displayName
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 370,
                                    columnNumber: 23
                                }, this)
                            ]
                        }, assignee.accountId, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 366,
                            columnNumber: 21
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 364,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 363,
                columnNumber: 15
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                        className: "h-16 w-16 text-muted-foreground"
                    }, void 0, false, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 377,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mt-4 text-lg font-semibold",
                        children: "No Assignees Found"
                    }, void 0, false, {
                        fileName: "[project]/src/app/standup/page.tsx",
                        lineNumber: 378,
                        columnNumber: 17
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
                        lineNumber: 379,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 376,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/standup/page.tsx",
            lineNumber: 352,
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
                                            lineNumber: 393,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/standup/page.tsx",
                                        lineNumber: 392,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 391,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-xl font-bold tracking-tight",
                                    children: scrumState === 'idle' ? 'Jira Assignees' : 'Daily Scrum'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/standup/page.tsx",
                                    lineNumber: 396,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 390,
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
                                    lineNumber: 402,
                                    columnNumber: 17
                                }, this),
                                "Start Scrum"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/standup/page.tsx",
                            lineNumber: 401,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/standup/page.tsx",
                    lineNumber: 389,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 388,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 overflow-y-auto",
                children: renderContent()
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 408,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audioRef,
                style: {
                    display: 'none'
                }
            }, void 0, false, {
                fileName: "[project]/src/app/standup/page.tsx",
                lineNumber: 411,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/standup/page.tsx",
        lineNumber: 387,
        columnNumber: 5
    }, this);
}
_s(StandupPage, "9C8hE24mt//vfzvrozsvw8wDC2I=", false, function() {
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

//# sourceMappingURL=src_d9a6c2af._.js.map