/**
 * Module: ApplyNCustomizedModelMoldingMaterialRequest
 * Original ID: 565661
 * Exports: ApplyNCustomizedModelMoldingMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyNCustomizedModelMoldingMaterialRequest = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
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
var a,
r = !0,
s = !1;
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

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ApplyNCustomizedModelMoldingMaterialRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = h(this, t)).moldings = void 0,
        i.materialData = void 0,
        i.moldings = e,
        i.materialData = n,
        i
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n = d(this.moldings);
            try {

                for (n.s(); !(e = n.n()).done;) {

                    var i = e.value;
                    i.materialData = this.materialData, i.dirtyGeometry()
                }
        } catch (e) {

        n.e(e)
    } finally {

    n.f()
}
g(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]);
    var e, n = d(this.moldings);
    try {

        for (n.s(); !(e = n.n()).done;) {

            e.value.dirtyGeometry()
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]);
    var e, n = d(this.moldings);
    try {

        for (n.s(); !(e = n.n()).done;) {

            e.value.dirtyGeometry()
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
