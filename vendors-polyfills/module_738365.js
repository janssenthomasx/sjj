/**
 * Module: module_738365
 * Original ID: 738365
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = t(95973),
    o = t(920711),
    i = t(611598),
    l = t(84725),
    c = t(248329),
    s = t(78178);
    e.exports = function(e) {

        return new Promise((function(n, u) {

            var d = e.data,
            f = e.headers;
            r.isFormData(d)  &&  delete f["Content-Type"];
            var p = new XMLHttpRequest;
            if (e.auth) {

                var m = e.auth.username  ||  "",
                h = e.auth.password  ||  "";
                f.Authorization = "Basic " + btoa(m + ":" + h)
            }
        var b = i(e.baseURL, e.url);
        if (p.open(e.method.toUpperCase(), o(b, e.params, e.paramsSerializer), !0), p.timeout = e.timeout, p.onreadystatechange = function() {

            if (p  &&  4   == =  p.readyState  &&  (0  ! ==   p.status  ||  p.responseURL  &&  0   == =  p.responseURL.indexOf("file:"))) {

                var t = "getAllResponseHeaders" in p ? l(p.getAllResponseHeaders()) : null,
                r = {

                    data: e.responseType  &&  "text"  ! ==   e.responseType ? p.response : p.responseText,
                    status: p.status,
                    statusText: p.statusText,
                    headers: t,
                    config: e,
                    request: p
                };
            a(n, u, r), p = null
        }
}, p.onabort = function() {

p  &&  (u(s("Request aborted", e, "ECONNABORTED", p)), p = null)
}, p.onerror = function() {

u(s("Network Error", e, null, p)), p = null
}, p.ontimeout = function() {

var n = "timeout of " + e.timeout + "ms exceeded";
e.timeoutErrorMessage  &&  (n = e.timeoutErrorMessage), u(s(n, e, "ECONNABORTED", p)), p = null
}, r.isStandardBrowserEnv()) {

var g = t(339383),
v = (e.withCredentials  ||  c(b))  &&  e.xsrfCookieName ? g.read(e.xsrfCookieName) : void 0;
v  &&  (f[e.xsrfHeaderName] = v)
}
if ("setRequestHeader" in p  &&  r.forEach(f, (function(e, n) {

    void 0   == =  d  &&  "content-type"   == =  n.toLowerCase() ? delete f[n] : p.setRequestHeader(n, e)
})), r.isUndefined(e.withCredentials)  ||  (p.withCredentials = !!e.withCredentials), e.responseType) try {

p.responseType = e.responseType
} catch (n) {

if ("json"  ! ==   e.responseType) throw n
}
"function"  ==  typeof e.onDownloadProgress  &&  p.addEventListener("progress", e.onDownloadProgress), "function"  ==  typeof e.onUploadProgress  &&  p.upload  &&  p.upload.addEventListener("progress", e.onUploadProgress), e.cancelToken  &&  e.cancelToken.promise.then((function(e) {

    p  &&  (p.abort(), u(e), p = null)
})), void 0   == =  d  &&  (d = null), p.send(d)
}))
}
}
