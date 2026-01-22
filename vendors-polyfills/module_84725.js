/**
 * Module: module_84725
 * Original ID: 84725
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = ["age",
        "authorization",
        "content-length",
        "content-type",
        "etag",
        "expires",
        "from",
        "host",
        "if-modified-since",
        "if-unmodified-since",
        "last-modified",
        "location",
        "max-forwards",
        "proxy-authorization",
        "referer",
        "retry-after",
        "user-agent"];
    e.exports = function(e) {

        var n,
        t,
        o,
        i = {
        };
    return e ? (r.forEach(e.split("\n"), (function(e) {

        if (o = e.indexOf(":"), n = r.trim(e.substr(0, o)).toLowerCase(), t = r.trim(e.substr(o + 1)), n) {

            if (i[n]  &&  a.indexOf(n)  >=  0) return;
            i[n] = "set-cookie"   == =  n ? (i[n] ? i[n] : []).concat([t]) : i[n] ? i[n] + ", " + t : t
        }
})), i) : i
}
}
