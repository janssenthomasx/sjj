/**
 * Module: module_721945
 * Original ID: 721945
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294)),
p = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = f(this, t))._content = void 0,
        a._meshName = void 0,
        a._content = e,
        a._meshName = n,
        a
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._meshName) {

                var e, n, a, i, r, l, u = this._content.getFaceTagByMeshKey(this._meshName),
                p = [],
                g = d(this._content.breps);
                try {

                    for (g.s(); !(e = g.n()).done;) {

                        var f = e.value,
                        m = f.getFaces(),
                        h = f.getFaces().some((function(e) {

                            return e.tag   == =  u
                        }));
                    h  &&  p.push.apply(p, (0, o.default)(m))
                }
        } catch (e) {

        g.e(e)
    } finally {

    g.f()
}
for (var y = 0, v = p; y < v.length; y++) {

    var C = v[y],
    _ = this._content.sketch.children[C.tag];
    _  &&  this._content.sketch.removeChild(_)
}
this._content.sketch.dirtyGeometry(), (n = t, a = "onCommit", i = this, r = 3, l = (0, c.default)((0, s.default)(1 & r ? n.prototype : n), a, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

    return l.apply(i, e)
} : l)([])
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
