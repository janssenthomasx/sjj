/**
 * Module: module_181255
 * Original ID: 181255
 */

(e, t, r) => {

    var a = r(474653),
    n = r(654731),
    o = r(126007);
    e.exports = function(e) {

        var t = n();
        return function() {

            var r,
            n = a(e);
            if (t) {

                var u = a(this).constructor;
                r = Reflect.construct(n, arguments, u)
            } else r = n.apply(this, arguments);
        return o(this, r)
    }
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
