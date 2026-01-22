/**
 * Module: module_393978
 * Original ID: 393978
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = s,
t.merge = function() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    var r = f(t[0]);
    return t.forEach((function(e) {

        ! function t(n, o) {

            var l, c = new Set(o),
            p = (0, u.default)(e, n),
            v = Array.isArray(p);
            if (v  ||  (l = p, "object"   == =  (0, a.default)(l)  &&  null  ! ==   l  &&  Object.getPrototypeOf(l)   == =  Object.prototype)) {

                if (!c.has(p)) {

                    c.add(p);
                    var h = (0, u.default)(r, n);
                    v ? r = s(r, n, []) : h  &&  "object"   == =  (0, a.default)(h)  ||  (r = s(r, n, f(p))), d(p).forEach((function(e) {

                        t([].concat((0, i.default)(n), [e]), c)
                    }))
            }
    } else r = s(r, n, p)
}([])
})),
r
};
var a = r(n(336441)),
o = r(n(1244)),
i = r(n(34197)),
l = r(n(534956)),
u = r(n(51334));

function c(e, t, n, r) {

    if (!t.length) return n;
    var a,
    u = (0, l.default)(t),
    s = u[0],
    f = u.slice(1);
    return a = e  ||  "number"  !=  typeof s ? Array.isArray(e) ? (0, i.default)(e) : (0, o.default)({
    }, e) : [],
r  &&  void 0   == =  n  &&  1   == =  f.length ? delete a[s][f[0]] : a[s] = c(a[s], f, n, r),
a
}

function s(e, t, n) {

    var r = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    return t.length  &&  r  &&  void 0   == =  n  &&  !(0, u.default)(e, t.slice(0, -1)) ? e : c(e, t, n, r)
}

function f(e) {

    return Array.isArray(e) ? [] : {
    }
}
var d = "undefined"  ==  typeof Reflect ? Object.keys : Reflect.ownKeys
}
