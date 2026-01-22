/**
 * Module: module_70990
 * Original ID: 70990
 */

(e, n, t) => {

    "use strict";
    var r = t(295843);
    e.exports = function(e, n) {

        n = n  ||  {
        };
    var t = {
    },
a = ["url",
    "method",
    "params",
    "data"],
o = ["headers",
    "auth",
    "proxy"],
i = ["baseURL",
    "url",
    "transformRequest",
    "transformResponse",
    "paramsSerializer",
    "timeout",
    "withCredentials",
    "adapter",
    "responseType",
    "xsrfCookieName",
    "xsrfHeaderName",
    "onUploadProgress",
    "onDownloadProgress",
    "maxContentLength",
    "validateStatus",
    "maxRedirects",
    "httpAgent",
    "httpsAgent",
    "cancelToken",
    "socketPath"];
r.forEach(a, (function(e) {

    void 0  ! ==   n[e]  &&  (t[e] = n[e])
})),
r.forEach(o, (function(a) {

    r.isObject(n[a]) ? t[a] = r.deepMerge(e[a], n[a]) : void 0  ! ==   n[a] ? t[a] = n[a] : r.isObject(e[a]) ? t[a] = r.deepMerge(e[a]) : void 0  ! ==   e[a]  &&  (t[a] = e[a])
})),
r.forEach(i, (function(r) {

    void 0  ! ==   n[r] ? t[r] = n[r] : void 0  ! ==   e[r]  &&  (t[r] = e[r])
}));
var l = a.concat(o).concat(i),
c = Object.keys(n).filter((function(e) {

    return -1   == =  l.indexOf(e)
}));
return r.forEach(c, (function(r) {

    void 0  ! ==   n[r] ? t[r] = n[r] : void 0  ! ==   e[r]  &&  (t[r] = e[r])
})),
t
}
}
