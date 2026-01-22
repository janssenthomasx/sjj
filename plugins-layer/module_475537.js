/**
 * Module: module_475537
 * Original ID: 475537
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isSupported = t.generateContext = t.generateContentsJSON = t.copyWallsWithOpenings = t.copyOpening = t.cleanLayerFloor = t.cleanLayerCeiling = void 0;
var a = i(n(420799)),
r = n(635589);

function o(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return s(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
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
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    l = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw r
}
}
}
}

function s(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.cleanLayerCeiling = function(e) {

    var t = Object.values(e.floorSlabs);
    e.slabFaces.forEach((function(e) {

        ["side", "top"].includes(r.HSCore.Util.Face.getFaceType(e))  ||  t.includes(e.getMaster())  ||  e.parent.removeChild(e)
    })),
e.forEachContent((function(e) {

    (e instanceof r.HSCore.Model.NCustomizedCeilingModel  ||  e instanceof r.HSCore.Model.NCustomizedParametricCeiling  ||  e instanceof r.HSCore.Model.CustomizedCeilingModel)  &&  (Object.values(e.contents).forEach((function(e) {

        return e.parent.removeChild(e)
    })), e.parent.removeChild(e))
}))
},
t.cleanLayerFloor = function(e) {

    var t = Object.values(e.floorSlabs);
    e.slabFaces.forEach((function(e) {

        "top"  ! ==   r.HSCore.Util.Face.getFaceType(e)  ||  e instanceof r.HSCore.Model.Floor  ||  !t.includes(e.getMaster())  ||  e.parent.removeChild(e)
    })),
e.forEachContent((function(e) {

    !(e instanceof r.HSCore.Model.NCustomizedPlatform  ||  e instanceof r.HSCore.Model.CustomizedPlatform)  ||  e.host instanceof r.HSCore.Model.Floor  ||  (Object.values(e.contents).forEach((function(e) {

        return e.parent.removeChild(e)
    })), e.parent.removeChild(e))
}))
},
t.copyWallsWithOpenings = function(e) {

    var t,
    n = {
    },
i = new Map,
s = o(e);
try {

    for (s.s(); !(t = s.n()).done;) {

        var u = t.value,
        c = u.clone();
        n[u.id] = c;
        for (var d = Object.values(u.openings), p = 0, f = d; p < f.length; p++) {

            var h = f[p],
            g = l(h);
            g  &&  (g instanceof r.HSCore.Model.Opening  &&  i.set(g, c))
        }
    for (var y = Array.from(u.parametricOpenings.values()), v = 0, m = y; v < m.length; v++) {

        var S = m[v],
        C = l(S);
        C  &&  (C instanceof r.HSCore.Model.ParametricOpening  &&  (C.relatedWalls.push(c), i.set(C, c)))
    }
}
} catch (e) {

s.e(e)
} finally {

s.f()
}
var _,
M = r.HSCore.Doc.getDocManager().activeDocument,
P = e.map((function(e) {

    return M.wallJointManager.getWallJoints(e)
})).flat(),
k = o(P = (0, a.default)(new Set(P)));
try {

    for (k.s(); !(_ = k.n()).done;) {

        var b,
        H = _.value,
        w = r.HSCore.Model.WallJoint.create(H.type),
        E = [],
        x = o(H.wallInfos);
        try {

            for (x.s(); !(b = x.n()).done;) {

                var L = b.value,
                T = L.wall,
                A = L.type,
                D = n[T.id];
                E.push({

                    wall: D,
                    type: A
                })
        }
} catch (e) {

x.e(e)
} finally {

x.f()
}
w.wallInfos = E
}
} catch (e) {

k.e(e)
} finally {

k.f()
}
return {

    newWalls: Object.values(n),
    newOpeningWallMp: i
}
};
var l = t.copyOpening = function(e) {

    for (var t = c(e), n = [], i = 0; i < t.data.length; i++) {

        var a = t.data[i],
        s = HSConstants.ClassSNameToLName.get(r.HSCore.Model.Entity.getDumpedClassName(a));
        u(s)  &&  n.push(a)
    }
if (0  ! ==   (n = n.filter((function(e) {

    return void 0   == =  t.data.find((function(t) {

        return t.id   == =  e.p[0]
    }))
}))).length) {

var l,
d = HSApp.App.getApp().catalogManager,
p = {
},
f = new Map,
g = o(n);
try {

    for (g.s(); !(l = g.n()).done;) {

        var y = l.value;
        p[y.seekId] = !0;
        var v = d.getProductBySeekIdSync(y.seekId);
        v  &&  f.set(v.id, v)
    }
} catch (e) {

g.e(e)
} finally {

g.f()
}
if (t  &&  t.products) {

    var m,
    S = o(t.products);
    try {

        for (S.s(); !(m = S.n()).done;) {

            var C = m.value;
            if (C  &&  C.id  &&  !p[C.id]) {

                p[C.id] = !0;
                var _ = d.getProductBySeekIdSync(C.id, {

                    data: C
                });
            _  &&  f.set(_.id, _)
        }
}
} catch (e) {

S.e(e)
} finally {

S.f()
}
}
var M = h(t, f);
return r.HSCore.Model.Entity.loadFromDump(n[0], M)
}
},
u = t.isSupported = function(e) {

    var t = HSConstants.ModelClass;
    switch (e) {

        case t.NgDoor:
        case t.NgWindow:
        case t.NgHole:
        case t.NgBayWindow:
        case t.NgCornerWindow:
        case t.NgCornerFlatWindow:
        case t.NgPOrdinaryWindow:
        case t.ParametricOpening:
        case t.ParametricDoor:
        return !0;
        default:
        return !1
    }
},
c = t.generateContentsJSON = function(e) {

    var t,
    n = {

        materialsData: new Map,
        productsMap: new Map
    },
i = e.dump(void 0, !0, n),
a = Array.from(new Set(i.map((function(e) {

    return e.id
})))),
r = new Map;
HSApp.Util.Entity.getEntities(a, r),
t = Array.from(r.values()).filter((function(e) {

    return !!e
}));
var o = Array.from(n.materialsData.values()),
s = d(t),
l = p(t),
u = f(t, n.productsMap),
c = HSApp.App.getApp();
return {

    data: i,
    states: s,
    constraints: l,
    products: u,
    materials: o,
    environmentId: c.activeEnvironmentId,
    viewMode: c.primaryViewMode
}
},
d = function(e) {

    var t = {
    };
e.forEach((function(e) {

    r.HSCore.Util.State.collectStates(e, (function(e) {

        t[e.ID] = e
    })), e instanceof r.HSCore.Model.Opening  &&  e.forEachFace((function(e) {

    e.material  &&  e.material.patterns  &&  Object.values(e.material.patterns).forEach((function(e) {

        r.HSCore.Util.State.collectStates(e, (function(e) {

            t[e.id] = e
        }))
}))
})), e instanceof r.HSCore.Material.Material  &&  Object.values(e.patterns).forEach((function(e) {

r.HSCore.Util.State.collectStates(e, (function(e) {

    t[e.ID] = e
}))
}))
}));
var n = [];
Object.values(t).forEach((function(e) {

    Array.prototype.push.apply(n, e.dump())
}));
var i = {
};
return n.forEach((function(e) {

    i[e.id] = e
})),
n = Object.values(i)
},
p = function(e) {

    var t = [];
    return e.forEach((function(e) {

        r.HSCore.Util.Constraint.collectConstraints(e, (function(e) {

            var n = e.dump();
            n.length > 0  &&  t.push(n[0])
        })), e instanceof r.HSCore.Material.Material  &&  Object.values(e.patterns).forEach((function(e) {

        r.HSCore.Util.Constraint.collectConstraints(e, (function(e) {

            var n = e.dump();
            n.length > 0  &&  t.push(n[0])
        }))
}))
})),
t
},
f = function(e, t) {

    var n = function(e) {

        e  &&  e.patterns  &&  Object.values(e.patterns).forEach((function(e) {

            e  &&  e.metadata  &&  (t.set(e.metadata.id, e.metadata), Object.values(e.children).forEach((function(e) {

                e  &&  e.material  &&  e.material.metadata  &&  t.set(e.material.metadata.id, e.material.metadata)
            })))
    }))
};
return e.forEach((function(e) {

    var i, a;
    a = (i = e).metadata, i.getRelatedMetaDatas  &&  i.getRelatedMetaDatas().forEach((function(e) {

        t.has(e.id)  ||  t.set(e.id, e)
    })), a  &&  t.set(a.id, a), i instanceof r.HSCore.Model.Opening ? i.forEachFace((function(e) {

    n(e.material)
})) : i instanceof r.HSCore.Material.Material  &&  n(i)
})),
Array.from(t.values()).map((function(e) {

    if (e) return e.toJSON ? e.toJSON() : _.cloneDeep(e)
}))
},
h = t.generateContext = function(e, t) {

    if (!e) return null;
    var n = r.HSCore.Util.Entity,
    i = new Map,
    a = new Map,
    o = new Map,
    s = new Map,
    l = new Map,
    u = {
    },
c = new Map,
d = {

    data: {
    },
statesData: u,
constraintsData: c,
materialsData: l,
productsMap: t,
entities: {
},
materials: new Map,
states: {
},
constraints: {
},
idGenerator: n.createIDGeneratorForClone(i, r.HSCore.Util.IDGeneratorType.Entity),
materialIdGenerator: n.createIDGeneratorForClone(a, r.HSCore.Util.IDGeneratorType.Material),
stateIdGenerator: n.createIDGeneratorForClone(o, r.HSCore.Util.IDGeneratorType.State),
constraintIdGenerator: n.createIDGeneratorForClone(s, r.HSCore.Util.IDGeneratorType.Constraint)
};
return e.data.forEach((function(e) {

    d.data[e.id] = e
})),
e.states.forEach((function(e) {

    u[e.id] = e
})),
e.states.forEach((function(e) {

    var t = r.HSCore.State.State.loadFromDump(e, d);
    d.states[e.id] = t
})),
e.constraints.forEach((function(e) {

    c.set(e.id, e)
})),
e.constraints.forEach((function(e) {

    var t = r.HSCore.Constraint.Constraint.loadFromDump(e, d);
    d.constraints[e.id] = t
})),
e.materials  &&  e.materials.forEach((function(e) {

    l.set(e.id, e)
})),
e.materials  &&  e.materials.forEach((function(e) {

    var t = r.HSCore.Material.MaterialData.loadFromDump(e, d);
    d.materials.set(e.id, t)
})),
e.products.forEach((function(e) {

    if (e  &&  (!t.has(e.id)  ||  HSCatalog.ProductTypeEnum.PAssembly   == =  e.productType)) {

        var n = HSCatalog.Meta.load(e);
        t.set(e.id, n)
    }
})),
d
}
}
