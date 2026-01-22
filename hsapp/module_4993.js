/**
 * Module: module_4993
 * Original ID: 4993
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = ["age",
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

        var t,
        i,
        o,
        r = {
        };
    return e ? (n.forEach(e.split("\n"), (function(e) {

        if (o = e.indexOf(":"), t = n.trim(e.substr(0, o)).toLowerCase(), i = n.trim(e.substr(o + 1)), t) {

            if (r[t]  &&  s.indexOf(t)  >=  0) return;
            r[t] = "set-cookie"   == =  t ? (r[t] ? r[t] : []).concat([i]) : r[t] ? r[t] + ", " + i : i
        }
})), r) : r
}
}
