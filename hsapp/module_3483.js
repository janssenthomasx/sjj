/**
 * Module: module_3483
 * Original ID: 3483
 */

(e, t, i) => {

    "use strict";
    var n = i(8127);

    function s(e) {

        return encodeURIComponent(e).replace(/%40/gi, "@").replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ", ").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
    }
e.exports = function(e, t, i) {

    if (!t) return e;
    var o;
    if (i) o = i(t);
    else if (n.isURLSearchParams(t)) o = t.toString();
    else {

        var r = [];
        n.forEach(t, (function(e, t) {

            null  !=  e  &&  (n.isArray(e) ? t  +=  "[]" : e = [e], n.forEach(e, (function(e) {

                n.isDate(e) ? e = e.toISOString() : n.isObject(e)  &&  (e = JSON.stringify(e)), r.push(s(t) + "=" + s(e))
            })))
    })),
o = r.join("&")
}
if (o) {

    var a = e.indexOf("#");
    - 1  ! ==   a  &&  (e = e.slice(0, a)),
    e  +=  (-1   == =  e.indexOf("?") ? "?" : "&") + o
}
return e
}
}
