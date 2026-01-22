/**
 * Module: module_67451
 * Original ID: 67451
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    var a = (o = (0, i.default)((0, u.default)(n)) ? n.pop() : {
    }, (0, s.default)(o, {

    namespace: h.defaultNamespace
})).namespace;
var o;
if ((0, p.default)(n.every(c.default)  &&  ((0, c.default)(e)  ||  (0, i.default)(e)), "Expected optional object followed by string action types"), (0, c.default)(e)) return w([e].concat(n));
return m({
}, function(e, t) {

var n = (0, h.flattenActionMap)(e, t),
r = b(n);
return (0, h.unflattenActionCreators)(r, t)
}(e, a), w(n))
};
var a = r(n(392178)),
o = r(n(843509)),
i = r(n(434072)),
l = r(n(962726)),
u = r(n(329367)),
c = r(n(793818)),
s = r(n(194261)),
f = r(n(865735)),
d = r(n(699060)),
p = r(n(490126)),
v = r(n(846671)),
h = n(251096),
y = function(e, t) {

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
},
m = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
};

function g(e, t, n) {

    return t in e ? Object.defineProperty(e, t, {

        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
e
}

function b(e) {

    return (0, v.default)(Object.keys(e), (function(t, n) {

        var r = e[n];
        (0, p.default)(function(e) {

            if ((0, f.default)(e)) return !0;
            if ((0, l.default)(e)) {

                var t = y(e, 2),
                n = t[0],
                r = void 0   == =  n ? o.default : n,
                a = t[1];
                return (0, f.default)(r)  &&  (0, f.default)(a)
            }
        return !1
    }(r), "Expected function, undefined, or array with payload and meta functions for " + n);
var a = (0, l.default)(r) ? d.default.apply(void 0, [n].concat(function(e) {

    if (Array.isArray(e)) {

        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
        return n
    }
return Array.from(e)
}(r))) : (0, d.default)(n, r);
return m({
}, t, g({
}, n, a))
}))
}

function w(e) {

    var t = b((0, v.default)(e, (function(e, t) {

        return m({
        }, e, g({
    }, t, o.default))
})));
return (0, v.default)(Object.keys(t), (function(e, n) {

    return m({
    }, e, g({
}, (0, a.default)(n), t[n]))
}))
}
}
