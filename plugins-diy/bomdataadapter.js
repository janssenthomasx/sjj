/**
 * Module: BomDataAdapter
 * Original ID: 339381
 * Exports: BomDataAdapter
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BomDataAdapter = void 0;
var o = a(n(797560)),
i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = n(635589),
c = n(651131),
d = n(111968),
u = n(242448),
p = n(569624);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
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

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var y = s.HSConstants.Constants.DEFAULT_FLOOR_MATERIAL.seekId,
_ = s.HSConstants.Constants.DEFAULT_CEILING_MATERIAL.seekId,
v = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "",
    n = {

        seekId: t,
        categoryId: arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : ""
    };
return e.length ? (e.find((function(e) {

    var a, o = (null   == =  (a = e.getParameterValue("patternInfo"))  ||  void 0   == =  a  ||  null   == =  (a = a.unitsInfos[0])  ||  void 0   == =  a ? void 0 : a.materials[0])  ||  e.getParameterValue("material");
    return !(null  ==  o  ||  !o.seekId  ||  (null  ==  o ? void 0 : o.seekId)   == =  t)  &&  (n.seekId = o.seekId, n.categoryId = o.categoryType.indexOf(", ") > 0 ? o.categoryType.split(", ")[0] : o.categoryType, !0)
})), n) : n
};
t.BomDataAdapter = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "getFloorPave",
        value: function(e, t) {

            var n, a = "default",
            o = y,
            i = e.paves.find((function(e) {

                var n;
                return null   == =  (n = e.getParameterValue("faceIds"))  ||  void 0   == =  n ? void 0 : n.includes(t.instance.id)
            }));
        if (i) {

            var r = i.children,
            l = v(r, y, "d5033161-825a-48c3-b6ed-0f6d48feb48a");
            if (o = l.seekId, n = l.categoryId, r.length > 1) a = "customized";
            else if (1   == =  r.length) {

                var s, c = null   == =  (s = r[0])  ||  void 0   == =  s ? void 0 : s.getParameterValue("patternInfo");
                null  !=  c  &&  c.seekId ? a = "customized" : o  ! ==   y  &&  (a = "model")
            }
    }
return {

    floorPaveType: a,
    floorMaterialSeekId: o,
    floorMaterialCategoryId: n
}
}
}, {

key: "getWallPave",
value: function(e, t) {

    var n, a, o = "default",
    i = _,
    r = null  ! ==   (n = e.roomFaces.get(t.instance.id))  &&  void 0  ! ==   n ? n : [];
    r.filter((function(e) {

        return e.type.classType   == =  s.HSConstants.ModelClass.NgFace
    }));
var l, c = h(e.paves.filter((function(e) {

    return r.some((function(t) {

        var n;
        return null   == =  (n = e.getParameterValue("faceIds"))  ||  void 0   == =  n ? void 0 : n.includes(t.instance.id)
    }))
})));
try {

    for (c.s(); !(l = c.n()).done;) {

        var d = l.value.children,
        u = v(d, _, "1704ab2a-0d96-4300-87f7-e00c61dd3d41");
        if (i = u.seekId, a = u.categoryId, d.length > 1) o = "customized";
        else if (1   == =  d.length) {

            var p, g = null   == =  (p = d[0])  ||  void 0   == =  p ? void 0 : p.getParameterValue("patternInfo");
            null  !=  g  &&  g.seekId ? o = "customized" : i  ! ==   _  &&  (o = "model")
        }
    if ("default"  ! ==   o) break
}
} catch (e) {

c.e(e)
} finally {

c.f()
}
return {

    wallPaveType: o,
    wallMaterialSeekId: i,
    wallMaterialCategoryId: a
}
}
}, {

key: "updateWallInfo",
value: function(e) {

    var t = void 0,
    n = e.roomInfos.reduce((function(e, t) {

        return [].concat((0, i.default)(e), (0, i.default)(t.structures.filter((function(e) {

            return e instanceof s.HSCore.Model.Wall
        }))))
}), []);
return null  !=  n  &&  n.length  &&  (t = n.map((function(e) {

    return {

        curveType: e.curve.getType()
    }
}))), t
}
}, {

key: "getStructureInfo",
value: function(e, t) {

    var n = [];
    n.forEach((function(e) {

        e.name = (0, c.getStructNameOfType)(e.type)
    }));
var a = e.openings.filter((function(e) {

    return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
}));
a.forEach((function(e) {

    (0, d.isBomEntityMatchCategory)(e, d.slabOpeningCategory)  &&  n.push(f(f({
    }, d.slabOpeningCategory), {
}, {

type: "slabOpening",
id: e.instance.id
})), (0, d.isBomEntityMatchCategory)(e, d.slabNicheCategory)  &&  n.push(f(f({
}, d.slabNicheCategory), {
}, {

type: "slabNiche",
id: e.instance.id
}))
})), a.forEach((function(e) {

(0, d.isBomEntityMatchCategory)(e, d.wallOpeningCategory)  &&  n.push(f(f({
}, d.wallOpeningCategory), {
}, {

type: "wallOpening",
id: e.instance.id
})), (0, d.isBomEntityMatchCategory)(e, d.wallNicheCategory)  &&  n.push(f(f({
}, d.wallNicheCategory), {
}, {

type: "wallNiche",
id: e.instance.id
}))
}));
var o, r = [].concat((0, i.default)(e.customizedEntities), (0, i.default)(e.contents)).filter((function(e) {

    return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
})),
l = [d.flueCategory, d.beamCategory, d.riserCategory, d.outletCategory],
s = [d.squareColumnCategory, d.roundColumnCategory],
g = h(r);
try {

    for (g.s(); !(o = g.n()).done;) {

        var m, y = o.value,
        _ = h(l);
        try {

            for (_.s(); !(m = _.n()).done;) {

                var v = m.value;
                if ((0, d.isBomEntityMatchCategory)(y, v)) {

                    n.push(f(f({
                    }, v), {
                }, {

                type: y.category.displayName,
                id: y.instance.id
            }));
        break
    }
}
} catch (e) {

_.e(e)
} finally {

_.f()
}
var C, b = h(s);
try {

    for (b.s(); !(C = b.n()).done;) {

        var S = C.value;
        (0, p.contentTypeIsTypeOf)(y.type.contentType, S.subContentType)  &&  n.push(f(f({
        }, S), {
    }, {

    type: y.category.displayName,
    id: y.instance.id
}))
}
} catch (e) {

b.e(e)
} finally {

b.f()
}
}
} catch (e) {

g.e(e)
} finally {

g.f()
}
return n
}
}, {

key: "getFurnitureInfo",
value: function(e, t) {

    return [].concat((0, i.default)(e.contents), (0, i.default)(e.customizationEntities)).filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).map((function(e) {

    var t;
    return {

        id: e.instance.id,
        categories: [e.category.categoryType],
        materials: null  ! ==   (t = e.getParameterValue("materials"))  &&  void 0  ! ==   t ? t : {
        }
}
}))
}
}, {

key: "getOpeningTypeInfo",
value: function(e, t) {

    return e.openings.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).map((function(e) {

    return {

        entityId: e.instance.id,
        categoryId: e.category.categoryType
    }
}))
}
}, {

key: "getBackgroundWallType",
value: function(e, t) {

    var n = e.customizedBackgroundWall.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })),
a = e.contents.filter((function(e) {

    return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
})),
o = "default";
return a.some((function(e) {

    return (0, p.contentTypeIsTypeOf)(e.type.contentType, "background wall")
}))  &&  (o = "model"), n.length  &&  (o = "customized"), o
}
}, {

key: "getCeilingType",
value: function(e, t) {

    var n = e.customizedCeiling.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })),
a = e.contents.filter((function(e) {

    return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
})),
o = "none",
i = ["ceiling molding", "gypsum ceiling"];
return a.some((function(e) {

    return i.some((function(t) {

        return (0, p.contentTypeIsTypeOf)(e.type.contentType, t)
    }))
}))  &&  (o = "model"), n.length  &&  (o = "customized"), o
}
}, {

key: "hasPlatform",
value: function(e, t) {

    return e.customizedPlatform.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).length > 0
}
}, {

key: "hasCornice",
value: function(e, t) {

    return e.cornices.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).length > 0
}
}, {

key: "hasBaseBoard",
value: function(e, t) {

    return e.baseboards.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).length > 0
}
}, {

key: "hasDIY",
value: function(e, t) {

    return e.customizedPMEntities.length > 0
}
}, {

key: "hasCustomization",
value: function(e, t) {

    return e.customizationEntities.filter((function(e) {

        return e.getParameterValue(u.ParameterNames.roomId)   == =  t.instance.id
    })).length > 0
}
}])
}()
}
