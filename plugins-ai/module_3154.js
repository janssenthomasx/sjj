/**
 * Module: module_3154
 * Original ID: 3154
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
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

    function t() {

        var e,
        n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
        a = arguments.length > 1 ? arguments[1] : void 0;
        return (0, i.default)(this, t),
        (e = f(this, t)).entities = void 0,
        e.materialDataMap = void 0,
        e.entities = n,
        e.materialDataMap = a,
        e
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "setMaterials",
        value: function(e) {

            if (this.materialDataMap.size  <=  0) e.getMaterialList().forEach((function(t) {

                e.setMaterial(t[0], void 0)
            }));
        else {

            var t, n = d(this.materialDataMap);
            try {

                for (n.s(); !(t = n.n()).done;) {

                    var a = (0, o.default)(t.value, 2),
                    i = a[0],
                    r = a[1];
                    e.setMaterial(i, r)
                }
        } catch (e) {

        n.e(e)
    } finally {

    n.f()
}
}
}
}, {

key: "setEntitiesMaterials",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        e.setMaterials(t)
    }))
}
}, {

key: "onCommit",
value: function() {

    var e, n, a, o, i;
    this.setEntitiesMaterials(), (e = t, n = "onCommit", a = this, o = 3, i = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "材质应用到相同模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
