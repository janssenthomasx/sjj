/**
 * Module: module_604374
 * Original ID: 604374
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = t(776929),
    o = {

        "Content-Type": "application/x-www-form-urlencoded"
    };

function i(e, n) {

    !r.isUndefined(e)  &&  r.isUndefined(e["Content-Type"])  &&  (e["Content-Type"] = n)
}
var l,
c = {

    adapter: (("undefined"  !=  typeof XMLHttpRequest  ||  "undefined"  !=  typeof process  &&  "[object process]"   == =  Object.prototype.toString.call(process))  &&  (l = t(738365)), l),
    transformRequest: [function(e, n) {

            return a(n, "Accept"),
            a(n, "Content-Type"),
            r.isFormData(e)  ||  r.isArrayBuffer(e)  ||  r.isBuffer(e)  ||  r.isStream(e)  ||  r.isFile(e)  ||  r.isBlob(e) ? e : r.isArrayBufferView(e) ? e.buffer : r.isURLSearchParams(e) ? (i(n, "application/x-www-form-urlencoded;charset=utf-8"), e.toString()) : r.isObject(e) ? (i(n, "application/json;charset=utf-8"), JSON.stringify(e)) : e
        }],
transformResponse: [function(e) {

        if ("string"  ==  typeof e) try {

            e = JSON.parse(e)
        } catch (e) {
    }
return e
}],
timeout: 0,
xsrfCookieName: "XSRF-TOKEN",
xsrfHeaderName: "X-XSRF-TOKEN",
maxContentLength: -1,
validateStatus: function(e) {

    return e  >=  200  &&  e < 300
}
};
c.headers = {

    common: {

        Accept: "application/json, text/plain, */*"
    }
},
r.forEach(["delete", "get", "head"], (function(e) {

    c.headers[e] = {
    }
})),
r.forEach(["post", "put", "patch"], (function(e) {

    c.headers[e] = r.merge(o)
})),
e.exports = c
}
