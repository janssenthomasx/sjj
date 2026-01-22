/**
 * Module: module_4450
 * Original ID: 4450
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = i(9053),
    o = {

        "Content-Type": "application/x-www-form-urlencoded"
    };

function r(e, t) {

    !n.isUndefined(e)  &&  n.isUndefined(e["Content-Type"])  &&  (e["Content-Type"] = t)
}
var a,
l = {

    adapter: (("undefined"  !=  typeof XMLHttpRequest  ||  "undefined"  !=  typeof process  &&  "[object process]"   == =  Object.prototype.toString.call(process))  &&  (a = i(4873)), a),
    transformRequest: [function(e, t) {

            return s(t, "Accept"),
            s(t, "Content-Type"),
            n.isFormData(e)  ||  n.isArrayBuffer(e)  ||  n.isBuffer(e)  ||  n.isStream(e)  ||  n.isFile(e)  ||  n.isBlob(e) ? e : n.isArrayBufferView(e) ? e.buffer : n.isURLSearchParams(e) ? (r(t, "application/x-www-form-urlencoded;charset=utf-8"), e.toString()) : n.isObject(e) ? (r(t, "application/json;charset=utf-8"), JSON.stringify(e)) : e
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
},
headers: {

    common: {

        Accept: "application/json, text/plain, */*"
    }
}
};
n.forEach(["delete", "get", "head"], (function(e) {

    l.headers[e] = {
    }
})),
n.forEach(["post", "put", "patch"], (function(e) {

    l.headers[e] = n.merge(o)
})),
e.exports = l
}
