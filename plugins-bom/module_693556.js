/**
 * Module: module_693556
 * Original ID: 693556
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(796219)),
    o = n(a(420799)),
    i = n(a(751224)),
    l = a(208816),
    c = a(306931),
    s = a(940584),
    u = a(525475),
    d = a(460204),
    p = a(635589),
    f = a(742386),
    m = a(85839),
    g = a(294247),
    h = a(108673),
    y = a(403955),
    v = a(104424),
    b = a(557067),
    _ = a(106020),
    C = a(504340),
    S = a(919367),
    P = a(518193);

    function k(e, t) {

        var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!a) {

            if (Array.isArray(e)  ||  (a = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return w(e, t);
                    var a = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? w(e, t) : void 0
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

function w(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function T(e) {

    return M.apply(this, arguments)
}

function M() {

    return (M = (0, i.default)(r.default.mark((function e(t) {

        var a, n, o, i, l, c;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (a = p.HSCatalog.Manager.instance(), n = new Map, o = [], t.forEach((function(e) {

                    if (e) {

                        var t = a.getBuildingProductMeta(e);
                        t ? n.set(t.seekId, t) : o.push(e)
                    }
            })), !o.length) {

            e.next = 5;
            break
        }
    return i = [], e.prev = 1, e.next = 2, a.getProductsBySeekIds(o, !1);
    case 2:
    i = e.sent, e.next = 4;
    break;
    case 3:
    e.prev = 3, c = e.catch(1), console.warn(c);
    case 4:
    for (l in i) n.set(l, i[l]);
    case 5:
    return e.abrupt("return", n);
    case 6:
    case "end":
    return e.stop()
}
}), e, null, [
[1, 3]
])
})))).apply(this, arguments)
}

function D() {

    var e = P.HSApp.App.getApp(),
    t = new Set,
    a = function(e, t) {

        var a,
        n = k(t);
        try {

            for (n.s(); !(a = n.n()).done;) {

                var r = a.value;
                e.add(r)
            }
    } catch (e) {

    n.e(e)
} finally {

n.f()
}
return e
};
return e.floorplan.forEachSlab((function(e) {

    e.forEachFace((function(e) {

        var n = S.Utils.collectPaintsProductIdsByFace(e);
        a(t, n)
    }))
})),
e.floorplan.forEachStructureFace((function(e) {

    var n = S.Utils.collectPaintsProductIdsByFace(e);
    a(t, n)
})),
e.floorplan.forEachBeam((function(e) {

    e.faceList.forEach((function(e) {

        var n = S.Utils.collectPaintsProductIdsByFace(e);
        a(t, n)
    }))
})),
e.floorplan.forEachOpening((function(e) {

    e.forEachFace((function(e) {

        var n = S.Utils.collectPaintsProductIdsByFace(e);
        a(t, n)
    }))
})),
e.floorplan.forEachContent((function(e) {

    if (e instanceof p.HSCore.Model.CustomizedModel  ||  e instanceof p.HSCore.Model.NCustomizedFeatureModel)
    for (var a = e.getMaterialsArea().values(), n = a.next(); !n.done;) {

        var r = n.value,
        o = r.material;
        Math.abs(r.area) > 0  &&  o.color  ! ==   p.HSConstants.Constants.CUSTOMIZEDMODEL_FACE_DEFAULT_COLOR  &&  S.Utils.isValidMaterial(o)  &&  t.add(o.seekId), n = a.next()
    }
})),
Array.from(t)
}

function I() {

    return E.apply(this, arguments)
}

function E() {

    return (E = (0, i.default)(r.default.mark((function e() {

        var t, a, n;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if ((t = []).push.apply(t, (0, o.default)(x())), !((a = (0, c.wrapPromiseEntities)(t)) instanceof Promise)) {

                    e.next = 2;
                    break
                }
            return e.next = 1, a;
            case 1:
            return n = e.sent, e.abrupt("return", n);
            case 2:
            return e.abrupt("return", a);
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})))).apply(this, arguments)
}

function x() {

    var e = [],
    t = P.HSApp.App.getApp();
    return function(e) {

        var t = 0,
        a = P.HSApp.App.getApp().floorplan.scene.rootLayer;
        for (e.push((new s.LayerEntity).accept(a, {

            index: t
        })); a.next;) a = a.next,
    t++,
    e.push((new s.LayerEntity).accept(a, {

        index: t
    }));
for (a = P.HSApp.App.getApp().floorplan.scene.rootLayer, t = 0; a.prev;) a = a.prev,
t--,
e.push((new s.LayerEntity).accept(a, {

    index: t
}))
}(e),
t.floorplan.scene.forEachLayer((function(t) {

    t.forEachSlab((function(t) {

        return e.push((new u.SlabEntity).accept(t))
    })), t.forEachFloor((function(t) {

    t.roomInfos.length > 0  &&  e.push((new d.RoomEntity).accept(t))
})), t.forEachWall((function(t) {

return e.push((new m.WallEntity).accept(t))
})), e.push.apply(e, (0, o.default)(function(e) {

var t = [];
return e.forEachContent((function(e) {

    e.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)  ||  e instanceof p.HSCore.Model.CustomizedModel  ||  e instanceof p.HSCore.Model.CornerWindow  ||  t.push((new _.ContentEntity).accept(e))
})), t
}(t))), e.push.apply(e, (0, o.default)(function(e) {

var t = [],
a = [],
n = function(e, n) {

    t.find((function(t) {

        return t.getInstanceId()   == =  e.id
    }))  ||  (t.push(new f.FaceEntity(n).accept(e)), e.forEachMolding((function(e) {

    e.XSize  &&  e.YSize  &&  a.push(new C.NormalMoldingEntity(n).accept(e))
})))
};
return e.layerInfo.getSpaceInfos().forEach((function(e) {

    var t, a = (null   == =  (t = e.floors[0])  ||  void 0   == =  t ? void 0 : t.id)  ||  "";
    e.floors  &&  e.floors.forEach((function(e) {

        n(e, a)
    })), e.ceilings  &&  e.ceilings.forEach((function(e) {

    n(e, a)
})), e.structureFaces  &&  e.structureFaces.forEach((function(e) {

n(e, a)
})), e.beamFaces  &&  e.beamFaces.forEach((function(e) {

S.Utils.isNotOverlappingBeamFaces(e)  &&  n(e, a)
}))
})), [].concat(t, a)
}(t))), e.push.apply(e, (0, o.default)(function(e) {

var t = [];
e.forEachOpening((function(e) {

    e instanceof p.HSCore.Model.Window ? t.push((new g.WindowEntity).accept(e)) : e instanceof p.HSCore.Model.Hole ? t.push((new h.HoleEntity).accept(e)) : e instanceof p.HSCore.Model.Door  &&  t.push((new y.DoorEntity).accept(e))
})), e.forEachContent((function(e) {

e instanceof p.HSCore.Model.CornerWindow  &&  t.push((new v.ParameterWindowEntity).accept(e))
}));
for (var a = 0, n = Object.values(e.parametricOpenings); a < n.length; a++) {

    var r = n[a];
    t.push((new b.ParameterWindowEntity).accept(r))
}
return t
}(t)))
})),
e
}(0, l.registerProvider)({

type: "FloorPlan"
}, {

collectEntity: I,
collectSeekIds: D
}),
(0, l.registerSeekMateDataHandle)(T)
}
