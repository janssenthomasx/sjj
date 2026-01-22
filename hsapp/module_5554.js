/**
 * Module: module_5554
 * Original ID: 5554
 */

(e, t, i) => {

    "use strict";
    var n = i(8127);
    e.exports = function(e, t) {

        t = t  ||  {
        };
    var i = {
    },
s = ["url",
    "method",
    "params",
    "data"],
o = ["headers",
    "auth",
    "proxy"],
r = ["baseURL",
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
n.forEach(s, (function(e) {

    void 0  ! ==   t[e]  &&  (i[e] = t[e])
})),
n.forEach(o, (function(s) {

    n.isObject(t[s]) ? i[s] = n.deepMerge(e[s], t[s]) : void 0  ! ==   t[s] ? i[s] = t[s] : n.isObject(e[s]) ? i[s] = n.deepMerge(e[s]) : void 0  ! ==   e[s]  &&  (i[s] = e[s])
})),
n.forEach(r, (function(n) {

    void 0  ! ==   t[n] ? i[n] = t[n] : void 0  ! ==   e[n]  &&  (i[n] = e[n])
}));
var a = s.concat(o).concat(r),
l = Object.keys(t).filter((function(e) {

    return -1   == =  a.indexOf(e)
}));
return n.forEach(l, (function(n) {

    void 0  ! ==   t[n] ? i[n] = t[n] : void 0  ! ==   e[n]  &&  (i[n] = e[n])
})),
i
}
}
