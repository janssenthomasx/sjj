/**
 * Module: BomDateBase
 * Original ID: 687077
 * Exports: BomDateBase
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BomDateBase = void 0,
t.count = u,
t.groupBy = s,
t.groupByStringKey = function(e, t) {

    var a,
    n = new Map,
    r = l(e);
    try {

        for (r.s(); !(a = r.n()).done;) {

            var o = a.value,
            i = t(o);
            n.has(i) ? n.get(i).push(o) : n.set(i, [o])
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return n
};
var r = n(a(684190)),
o = n(a(999944)),
i = a(321465);

function l(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return c(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? c(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function c(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function s(e, t, a) {

    var n,
    r = a  ||  function(e, t) {

        return e   == =  t
    },
o = [],
i = l(e);
try {

    for (i.s(); !(n = i.n()).done;) {

        var c,
        s = n.value,
        u = t(s),
        d = !1,
        p = l(o);
        try {

            for (p.s(); !(c = p.n()).done;) {

                var f = c.value;
                r(f.groupKey, u)  &&  (f.entities.push(s), d = !0)
            }
    } catch (e) {

    p.e(e)
} finally {

p.f()
}
d  ||  o.push({

    groupKey: u,
    entities: [s]
})
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
return o
}

function u(e) {

    return e.length
}
t.BomDateBase = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.bomData = t
    }), [{

        key: "getEntities",
        value: function(e) {

            return e instanceof i.BomData ? e.getRootEntities() : e instanceof i.Entity ? [e] : e
        }
}, {

key: "getEntity",
value: function(e) {

    return this.bomData.getEntity(e)
}
}, {

key: "findAll",
value: function(e, t, a) {

    var n, r = [],
    o = l(this.getEntities(e));
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i = n.value;
            this.bomData.isEntityMatchOption(i.getId(), a)  &&  (a  &&  a.recursion ? i.traverse((function(e) {

                return !t.execute(e)  ||  (r.push(e), !a  ||  !a.hitStopRecursion)
            })) : t.execute(i)  &&  r.push(i))
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return r
}
}, {

key: "find",
value: function(e, t, a) {

    var n, r = void 0,
    o = l(this.getEntities(e));
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i = n.value;
            if (this.bomData.isEntityMatchOption(i.getId(), a))
            if (a  &&  a.recursion) i.traverse((function(e) {

                return !r  &&  (!t.execute(e)  ||  (r = e, !1))
            }));
        else if (t.execute(i)) return i
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
}
}, {

key: "groupBy",
value: function(e, t, a, n, r) {

    return s(n ? this.findAll(e, n, r) : this.getEntities(e), t, a)
}
}, {

key: "count",
value: function(e, t, a) {

    return u(this.findAll(e, t, a))
}
}])
}()
}
