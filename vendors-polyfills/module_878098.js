/**
 * Module: module_878098
 * Original ID: 878098
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = t(920711),
    o = t(209536),
    i = t(532419),
    l = t(70990);

    function c(e) {

        this.defaults = e,
        this.interceptors = {

            request: new o,
            response: new o
        }
}
c.prototype.request = function(e) {

    "string"  ==  typeof e ? (e = arguments[1]  ||  {
    }).url = arguments[0] : e = e  ||  {
},
(e = l(this.defaults, e)).method ? e.method = e.method.toLowerCase() : this.defaults.method ? e.method = this.defaults.method.toLowerCase() : e.method = "get";
var n = [i,
    void 0],
t = Promise.resolve(e);
for (this.interceptors.request.forEach((function(e) {

    n.unshift(e.fulfilled, e.rejected)
})), this.interceptors.response.forEach((function(e) {

n.push(e.fulfilled, e.rejected)
})); n.length;) t = t.then(n.shift(), n.shift());
return t
},
c.prototype.getUri = function(e) {

    return e = l(this.defaults, e),
    a(e.url, e.params, e.paramsSerializer).replace(/^\?/, "")
},
r.forEach(["delete", "get", "head", "options"], (function(e) {

    c.prototype[e] = function(n, t) {

        return this.request(r.merge(t  ||  {
        }, {

        method: e,
        url: n
    }))
}
})),
r.forEach(["post", "put", "patch"], (function(e) {

    c.prototype[e] = function(n, t, a) {

        return this.request(r.merge(a  ||  {
        }, {

        method: e,
        url: n,
        data: t
    }))
}
})),
e.exports = c
}
