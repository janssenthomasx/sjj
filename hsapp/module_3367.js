/**
 * Module: module_3367
 * Original ID: 3367
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = i(6644),
    o = i(6123),
    r = i(4450);

    function a(e) {

        e.cancelToken  &&  e.cancelToken.throwIfRequested()
    }
e.exports = function(e) {

    return a(e),
    e.headers = e.headers  ||  {
    },
e.data = s(e.data, e.headers, e.transformRequest),
e.headers = n.merge(e.headers.common  ||  {
}, e.headers[e.method]  ||  {
}, e.headers),
n.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (function(t) {

    delete e.headers[t]
})),
(e.adapter  ||  r.adapter)(e).then((function(t) {

    return a(e), t.data = s(t.data, t.headers, e.transformResponse), t
}), (function(t) {

return o(t)  ||  (a(e), t  &&  t.response  &&  (t.response.data = s(t.response.data, t.response.headers, e.transformResponse))), Promise.reject(t)
}))
}
}
