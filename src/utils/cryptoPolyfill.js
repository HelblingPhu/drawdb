// crypto.randomUUID() is only exposed by browsers in a "secure context"
// (HTTPS, or the localhost/127.0.0.1 special case). When this app is served
// over plain HTTP on a LAN IP, the function is undefined and every call site
// that relies on it (diagram/template IDs) throws immediately on load.
//
// crypto.getRandomValues() has no such restriction, so it's used here to
// synthesize a RFC 4122 v4 UUID as a fallback. Must be imported before any
// module that calls crypto.randomUUID() at module-evaluation time (e.g. the
// template files), so keep this as the first import in main.jsx.
if (typeof crypto !== "undefined" && typeof crypto.randomUUID !== "function") {
  crypto.randomUUID = function randomUUID() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"));
    return [
      hex.slice(0, 4).join(""),
      hex.slice(4, 6).join(""),
      hex.slice(6, 8).join(""),
      hex.slice(8, 10).join(""),
      hex.slice(10, 16).join(""),
    ].join("-");
  };
}
