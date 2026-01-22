/**
 * Module: module_4873
 * Original ID: 4873
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = i(1577),
    o = i(3483),
    r = i(7186),
    a = i(4993),
    l = i(9365),
    c = i(1246);
    e.exports = function(e) {

        return new Promise((function(t, h) {

            var d = e.data,
            u = e.headers;
            n.isFormData(d)  &&  delete u["Content-Type"];
            var p = new XMLHttpRequest;
            if (e.auth) {

                var g = e.auth.username  ||  "",
                m = e.auth.password  ||  "";
                u.Authorization = "Basic " + btoa(g + ":" + m)
            }
        var f = r(e.baseURL, e.url);
        if (p.open(e.method.toUpperCase(), o(f, e.params, e.paramsSerializer), !0), p.timeout = e.timeout, p.onreadystatechange = function() {

            if (p  &&  4   == =  p.readyState  &&  (0  ! ==   p.status  ||  p.responseURL  &&  0   == =  p.responseURL.indexOf("file:"))) {

                var i = "getAllResponseHeaders" in p ? a(p.getAllResponseHeaders()) : null,
                n = {

                    data: e.responseType  &&  "text"  ! ==   e.responseType ? p.response : p.responseText,
                    status: p.status,
                    statusText: p.statusText,
                    headers: i,
                    config: e,
                    request: p
                };
            s(t, h, n), p = null
        }
}, p.onabort = function() {

p  &&  (h(c("Request aborted", e, "ECONNABORTED", p)), p = null)
}, p.onerror = function() {

h(c("Network Error", e, null, p)), p = null
}, p.ontimeout = function() {

var t = "timeout of " + e.timeout + "ms exceeded";
e.timeoutErrorMessage  &&  (t = e.timeoutErrorMessage), h(c(t, e, "ECONNABORTED", p)), p = null
}, n.isStandardBrowserEnv()) {

var y = i(3395),
C = (e.withCredentials  ||  l(f))  &&  e.xsrfCookieName ? y.read(e.xsrfCookieName) : void 0;
C  &&  (u[e.xsrfHeaderName] = C)
}
if ("setRequestHeader" in p  &&  n.forEach(u, (function(e, t) {

    void 0   == =  d  &&  "content-type"   == =  t.toLowerCase() ? delete u[t] : p.setRequestHeader(t, e)
})), n.isUndefined(e.withCredentials)  ||  (p.withCredentials = !!e.withCredentials), e.responseType) try {

p.responseType = e.responseType
} catch (t) {

if ("json"  ! ==   e.responseType) throw t
}
"function"  ==  typeof e.onDownloadProgress  &&  p.addEventListener("progress", e.onDownloadProgress), "function"  ==  typeof e.onUploadProgress  &&  p.upload  &&  p.upload.addEventListener("progress", e.onUploadProgress), e.cancelToken  &&  e.cancelToken.promise.then((function(e) {

    p  &&  (p.abort(), h(e), p = null)
})), void 0   == =  d  &&  (d = null), p.send(d)
}))
}
}
