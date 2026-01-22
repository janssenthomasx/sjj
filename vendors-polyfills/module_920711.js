/**
 * Module: module_920711
 * Original ID: 920711
 */

(e, n, t) => {

    "use strict";
    var r = t(295843);

    function a(e) {

        return encodeURIComponent(e).replace(/%40/gi, "@").replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ", ").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
    }
e.exports = function(e, n, t) {

    if (!n) return e;
    var o;
    if (t) o = t(n);
    else if (r.isURLSearchParams(n)) o = n.toString();
    else {

        var i = [];
        r.forEach(n, (function(e, n) {

            null  !=  e  &&  (r.isArray(e) ? n  +=  "[]" : e = [e], r.forEach(e, (function(e) {

                r.isDate(e) ? e = e.toISOString() : r.isObject(e)  &&  (e = JSON.stringify(e)), i.push(a(n) + "=" + a(e))
            })))
    })),
o = i.join("&")
}
if (o) {

    var l = e.indexOf("#");
    - 1  ! ==   l  &&  (e = e.slice(0, l)),
    e  +=  (-1   == =  e.indexOf("?") ? "?" : "&") + o
}
return e
}
}
