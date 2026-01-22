/**
 * Module: module_539218
 * Original ID: 539218
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = arguments.length  <=  1  ||  void 0   == =  arguments[1] ? i.default : arguments[1],
    n = arguments[2],
    r = e.toString().split(f.ACTION_TYPE_DELIMITER);
    (0, s.default)(!(0, u.default)(n), "defaultState for reducer handling " + r.join(", ") + " should be defined"),
    (0, s.default)((0, a.default)(t)  ||  (0, o.default)(t), "Expected reducer to be a function or object with next and throw reducers");
    var p = (0, a.default)(t) ? [t,
        t] : [t.next,
        t.throw].map((function(e) {

        return (0, l.default)(e) ? i.default : e
    })),
v = d(p, 2),
h = v[0],
y = v[1];
return function() {

    var e = arguments.length  <=  0  ||  void 0   == =  arguments[0] ? n : arguments[0],
    t = arguments[1],
    a = t.type;
    return a  &&  (0, c.default)(r, a.toString()) ? (!0   == =  t.error ? y : h)(e, t) : e
}
};
var a = r(n(865735)),
o = r(n(434072)),
i = r(n(843509)),
l = r(n(793732)),
u = r(n(563683)),
c = r(n(966678)),
s = r(n(490126)),
f = n(178997),
d = function(e, t) {

    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {

        var n = [],
        r = !0,
        a = !1,
        o = void 0;
        try {

            for (var i, l = e[Symbol.iterator](); !(r = (i = l.next()).done)  &&  (n.push(i.value), !t  ||  n.length  ! ==   t); r = !0);
        } catch (e) {

        a = !0,
        o = e
    } finally {

    try {

        !r  &&  l.return  &&  l.return()
    } finally {

    if (a) throw o
}
}
return n
}(e, t);
throw new TypeError("Invalid attempt to destructure non-iterable instance")
}
}
