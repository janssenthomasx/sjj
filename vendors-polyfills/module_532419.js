/**
 * Module: module_532419
 * Original ID: 532419
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = t(746904),
    o = t(46111),
    i = t(604374);

    function l(e) {

        e.cancelToken  &&  e.cancelToken.throwIfRequested()
    }
e.exports = function(e) {

    return l(e),
    e.headers = e.headers  ||  {
    },
e.data = a(e.data, e.headers, e.transformRequest),
e.headers = r.merge(e.headers.common  ||  {
}, e.headers[e.method]  ||  {
}, e.headers),
r.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (function(n) {

    delete e.headers[n]
})),
(e.adapter  ||  i.adapter)(e).then((function(n) {

    return l(e), n.data = a(n.data, n.headers, e.transformResponse), n
}), (function(n) {

return o(n)  ||  (l(e), n  &&  n.response  &&  (n.response.data = a(n.response.data, n.response.headers, e.transformResponse))), Promise.reject(n)
}))
}
}
