/**
 * Module: B2Molding
 * Original ID: 88129
 * Exports: B2Molding
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Molding = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(778093),
u = a(623493),
d = a(569624),
p = a(308594),
f = a(431038);

function m(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? g(e, t) : void 0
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

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function h(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.B2Molding = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "buildBom2Data",
        value: function(e) {

            var t, a = this;
            if (!1   == =  (null  ==  e  ||  null   == =  (t = e.filterOptions)  ||  void 0   == =  t ? void 0 : t.hardload)) return [];
            var n = [];
            this.context.moldings.forEach((function(e) {

                return n.push(a.buildMoldingData(e))
            }));
        var r, o = m(this.context.openings);
        try {

            for (o.s(); !(r = o.n()).done;) {

                var i = r.value;
                this.context.dbApi.findAll(i.children, new p.PocketPredicate).forEach((function(e) {

                    return n.push(a.buildMoldingData(e))
                }))
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return n
}
}, {

key: "buildMoldingData",
value: function(e) {

    var t = e.category,
    a = t.seekId,
    n = t.categoryType,
    r = t.textureUrl,
    o = t.displayName,
    i = t.size,
    l = t.brand,
    c = t.brandId,
    s = t.price,
    p = u.backendCatalogHelper.getValidCategoryType(n),
    m = e.getParameterValue("roomId");
    !m  &&  e.getParent()  &&  (m = e.getParent().getParameterValue("roomId"));
    var g = {

        seekId: a,
        categoryType: u.backendCatalogHelper.getCategoryTypeName(p),
        category: p,
        image: r,
        name: o,
        size: (0, d.turnNumberArrayToSize)(i),
        roomId: m,
        brand: l,
        brandId: c,
        price: (0, d.isGlobal)() ? (0, d.dollarTransfer)(s) : s,
        count: e.getParameterValue("length"),
        unit: f.resourceManager.getString("lengthUnit"),
        unitTypeStr: "length"
    };
return (0, d.addEntityContentToElement)(e, g), g
}
}])
}(s.B2Processor)
}
