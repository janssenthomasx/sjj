/**
 * Module: module_309490
 * Original ID: 309490
 */

(e, t, r) => {

    var a = r(194243).default;
    e.exports = function(e, t) {

        if ("object"  !=  a(e)  ||  !e) return e;
        var r = e[Symbol.toPrimitive];
        if (void 0  ! ==   r) {

            var n = r.call(e, t  ||  "default");
            if ("object"  !=  a(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
    return ("string"   == =  t ? String : Number)(e)
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
