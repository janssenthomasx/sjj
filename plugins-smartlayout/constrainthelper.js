/**
 * Module: ConstraintHelper
 * Original ID: 223024
 * Exports: ConstraintHelper
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintHelper = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
s = n(810782);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
var d = t.ConstraintHelper = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, r.default)(e, [{

        key: "getRelatedConstraint",
        value: function(e, t) {

            var n, o = [],
            a = c(t);
            try {

                for (a.s(); !(n = a.n()).done;) {

                    var i = n.value;
                    this._isUnique(e, i)  &&  o.push(i)
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
if (o.length > 0) {

    if (e.type   == =  s.SnapResultType.Colline) {

        var r = o.filter((function(t) {

            if (t.type  ! ==   s.SnapResultType.Colline) return !0;
            var n = e.client.geo,
            o = t.client.geo;
            return !n.isParallelTo(o)
        })),
    l = r.filter((function(e) {

        return e.type   == =  s.SnapResultType.Colline
    }));
if (0   == =  l.length) return r[0];
var u = e.client.geo,
d = l.filter((function(e) {

    return e.client.geo.getDirection().cross(u.getDirection()) < .001
}));
return 0   == =  d.length ? r[0] : d[0]
}
return o[0]
}
}
}, {

key: "execute",
value: function(e, t) {

    if (e) {

        var n = {
        };
    return n = Object.assign(n, e.getJSON()), t ? ((!n.dx  ||  Math.abs(n.dx) < 1e-6)  &&  t.dx  &&  (n = Object.assign(n, {

        dx: t.dx
    })), (!n.dy  ||  Math.abs(n.dy) < 1e-6)  &&  t.dy  &&  (n = Object.assign(n, {

    dy: t.dy
})), !n.drotation  &&  t.drotation  &&  (n = Object.assign(n, {

drotation: t.drotation
}), n = Object.assign(n, {

center: t.center
})), n) : n
}
}
}, {

key: "_isUnique",
value: function(e, t) {

    return !(e.dx  &&  Math.abs(e.dx) > 1e-4  &&  t.dx  &&  Math.abs(t.dx) > 1e-4  &&  Math.abs(e.dx - t.dx) > l.Tolerance.EDGE_LENGTH_EPS)  &&  (!(e.dy  &&  Math.abs(e.dy) > 1e-4  &&  t.dy  &&  Math.abs(t.dy) > 1e-4  &&  Math.abs(e.dy - t.dy) > l.Tolerance.EDGE_LENGTH_EPS)  &&  !(e.drotation  &&  Math.abs(e.drotation) > 1e-4  &&  t.drotation  &&  Math.abs(t.drotation) > 1e-4  &&  Math.abs(e.drotation - t.drotation) > l.Tolerance.EDGE_LENGTH_EPS))
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
d._instance = void 0
}
