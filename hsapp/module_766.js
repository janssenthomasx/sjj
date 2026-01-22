/**
 * Module: module_766
 * Original ID: 766
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = i(3483),
    o = i(3228),
    r = i(3367),
    a = i(5554);

    function l(e) {

        this.defaults = e,
        this.interceptors = {

            request: new o,
            response: new o
        }
}
l.prototype.request = function(e) {

    "string"  ==  typeof e ? (e = arguments[1]  ||  {
    }).url = arguments[0] : e = e  ||  {
},
(e = a(this.defaults, e)).method ? e.method = e.method.toLowerCase() : this.defaults.method ? e.method = this.defaults.method.toLowerCase() : e.method = "get";
var t = [r,
    void 0],
i = Promise.resolve(e);
for (this.interceptors.request.forEach((function(e) {

    t.unshift(e.fulfilled, e.rejected)
})), this.interceptors.response.forEach((function(e) {

t.push(e.fulfilled, e.rejected)
})); t.length;) i = i.then(t.shift(), t.shift());
return i
},
l.prototype.getUri = function(e) {

    return e = a(this.defaults, e),
    s(e.url, e.params, e.paramsSerializer).replace(/^\?/, "")
},
n.forEach(["delete", "get", "head", "options"], (function(e) {

    l.prototype[e] = function(t, i) {

        return this.request(n.merge(i  ||  {
        }, {

        method: e,
        url: t
    }))
}
})),
n.forEach(["post", "put", "patch"], (function(e) {

    l.prototype[e] = function(t, i, s) {

        return this.request(n.merge(s  ||  {
        }, {

        method: e,
        url: t,
        data: i
    }))
}
})),
e.exports = l
}
