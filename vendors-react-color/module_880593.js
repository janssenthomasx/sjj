/**
 * Module: module_880593
 * Original ID: 880593
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.cloneByNamePathList = function(e, t) {

    var n = {
    };
return t.forEach((function(t) {

    var r = s(e, t);
    n = f(n, t, r)
})),
n
},
t.containsNamePath = function(e, t) {

    return e  &&  e.some((function(e) {

        return v(e, t)
    }))
},
t.defaultGetValueFromEvent = function(e) {

    var t = arguments.length  <=  1 ? void 0 : arguments[1];
    if (t  &&  t.target  &&  e in t.target) return t.target[e];
    return t
},
t.getNamePath = function(e) {

    return (0, c.toArray)(e)
},
t.getValue = s,
t.isSimilar = function(e, t) {

    if (e   == =  t) return !0;
    if (!e  &&  t  ||  e  &&  !t) return !1;
    if (!e  ||  !t  ||  "object"  ! ==   (0, i.default)(e)  ||  "object"  ! ==   (0, i.default)(t)) return !1;
    var n = Object.keys(e),
    r = Object.keys(t),
    a = new Set([].concat((0, o.default)(n), (0, o.default)(r)));
    return (0, o.default)(a).every((function(n) {

        var r = e[n],
        a = t[n];
        return "function"  ==  typeof r  &&  "function"  ==  typeof a  ||  r   == =  a
    }))
},
t.matchNamePath = v,
t.move = function(e, t, n) {

    var r = e.length;
    if (t < 0  ||  t  >=  r  ||  n < 0  ||  n  >=  r) return e;
    var a = e[t],
    i = t - n;
    if (i > 0) return [].concat((0, o.default)(e.slice(0, n)), [a], (0, o.default)(e.slice(n, t)), (0, o.default)(e.slice(t + 1, r)));
    if (i < 0) return [].concat((0, o.default)(e.slice(0, t)), (0, o.default)(e.slice(t + 1, n + 1)), [a], (0, o.default)(e.slice(n + 1, r)));
    return e
},
t.setValue = f,
t.setValues = function(e) {

    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    return n.reduce((function(e, t) {

        return p(e, t)
    }), e)
};
var a = r(n(1244)),
o = r(n(34197)),
i = r(n(336441)),
l = r(n(51334)),
u = r(n(393978)),
c = n(374122);

function s(e, t) {

    return (0, l.default)(e, t)
}

function f(e, t, n) {

    return (0, u.default)(e, t, n)
}

function d(e) {

    return "object"   == =  (0, i.default)(e)  &&  null  ! ==   e  &&  Object.getPrototypeOf(e)   == =  Object.prototype
}

function p(e, t) {

    var n = Array.isArray(e) ? (0, o.default)(e) : (0, a.default)({
    }, e);
return t ? (Object.keys(t).forEach((function(e) {

    var r = n[e],
    a = t[e],
    o = d(r)  &&  d(a);
    n[e] = o ? p(r, a  ||  {
    }) : a
})), n) : n
}

function v(e, t) {

    return !(!e  ||  !t  ||  e.length  ! ==   t.length)  &&  e.every((function(e, n) {

        return t[n]   == =  e
    }))
}
}
