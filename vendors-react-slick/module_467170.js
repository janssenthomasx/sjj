/**
 * Module: module_467170
 * Original ID: 467170
 */

(e, t, r) => {

    var a = r(613887),
    n = r(717249);
    e.exports = function e(t, r) {

        function o(e, n, u, i) {

            try {

                var l = t[e](n),
                c = l.value;
                return c instanceof a ? r.resolve(c.v).then((function(e) {

                    o("next", e, u, i)
                }), (function(e) {

                o("throw", e, u, i)
            })) : r.resolve(c).then((function(e) {

            l.value = e, u(l)
        }), (function(e) {

        return o("throw", e, u, i)
    }))
} catch (e) {

i(e)
}
}
var u;
this.next  ||  (n(e.prototype), n(e.prototype, "function"  ==  typeof Symbol  &&  Symbol.asyncIterator  ||  "@asyncIterator", (function() {

    return this
}))),
n(this, "_invoke", (function(e, t, a) {

    function n() {

        return new r((function(t, r) {

            o(e, a, t, r)
        }))
}
return u = u ? u.then(n, n) : n()
}), !0)
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
