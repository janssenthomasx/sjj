/**
 * Module: module_880537
 * Original ID: 880537
 */

(e, t, r) => {

    var a = r(654731),
    n = r(509441);
    e.exports = function(e, t, r) {

        if (a()) return Reflect.construct.apply(null, arguments);
        var o = [null];
        o.push.apply(o, t);
        var u = new(e.bind.apply(e, o));
        return r  &&  n(u, r.prototype),
        u
    },
e.exports.__esModule = !0,
e.exports.default = e.exports
}
