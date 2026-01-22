/**
 * Module: B2Material
 * Original ID: 189856
 * Exports: B2Material
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.B2Material = void 0;
var r = n(a(416996)),
o = n(a(420799)),
i = n(a(684190)),
l = n(a(999944)),
c = n(a(126007)),
s = n(a(474653)),
u = n(a(690294)),
d = a(778093),
p = a(623493),
f = a(308594),
m = a(569624),
g = a(286349),
h = a(431038),
y = a(653308),
v = a(108673);

function b(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return _(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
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

function _(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}

function C(e, t, a) {

    return t = (0, s.default)(t),
    (0, c.default)(e, S() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.B2Material = function(e) {

    function t(e) {

        return (0, i.default)(this, t),
        C(this, t, [e])
    }
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "withFaceLocation",
        value: function(e, t) {

            if (e) {

                var a = this.getFaceLocation(t);
                e instanceof Array ? e.forEach((function(e) {

                    e.locationName = a
                })) : e.locationName = a
        }
}
}, {

key: "buildBom2Data",
value: function(e) {

    var t, a = this;
    if (!1   == =  (null  ==  e  ||  null   == =  (t = e.filterOptions)  ||  void 0   == =  t ? void 0 : t.hardload)) return [];
    var n = new Map;
    this.context.paves.forEach((function(e) {

        var t = [];
        e.traverse((function(e) {

            return t.push.apply(t, (0, o.default)(a.getPaveMaterials(e))), !0
        })), n.set(e.getInstanceId(), t)
}));
var i = [];
this.context.roomFaces.forEach((function(e, t) {

    var r = [];
    e.forEach((function(e) {

        var t = e.instance.getParameterValue("2D");
        if (t.paveId) {

            var i = n.get(t.paveId);
            if (!i) return void console.error("".concat(e.getInstanceId(), "_").concat(t.paveId, " not find"));
            a.withFaceLocation(i, e), r.push.apply(r, (0, o.default)(i))
        } else if (t.material) {

        var l = e.instance.getParameterValue("area"),
        c = a.getMaterial(t.material, l  &&  l.validArea);
        a.withFaceLocation(c, e), r.push(c)
    }
})), r.forEach((function(e) {

e.roomId = t
})), i.push.apply(i, r)
}));
var l = new f.FacePredicate;
return this.context.customizedEntities.forEach((function(e) {

    var t = e.getParameterValue("roomId"),
    r = a.context.dbApi.findAll(e.children, l),
    c = [];
    r.forEach((function(e) {

        var t = e.instance.getParameterValue("2D");
        if (t.paveId) {

            var r = n.get(t.paveId);
            if (!r) return void console.error("".concat(e.getInstanceId(), "_").concat(t.paveId, " not find"));
            c.push.apply(c, (0, o.default)(r))
        } else if (t.material) {

        var i = e.instance.getParameterValue("area");
        c.push(a.getMaterial(t.material, i  &&  i.validArea))
    }
})), c.forEach((function(e) {

e.roomId = t
})), i.push.apply(i, c)
})), this.context.openings.forEach((function(e) {

var t = e.getParameterValue("type");
if (e instanceof v.HoleEntity  &&  ["wallHole", "slabHole"].includes(t)) {

    var r = e,
    c = r.getParameterValue("roomId"),
    s = [],
    u = a.context.dbApi.findAll(r.children, l);
    null  ==  u  ||  u.forEach((function(e) {

        var t = e.instance.getParameterValue("2D");
        if (t.paveId) {

            var r = n.get(t.paveId);
            if (!r) return void console.error("".concat(e.getInstanceId(), "_").concat(t.paveId, " not find"));
            a.withFaceLocation(r, e), s.push.apply(s, (0, o.default)(r))
        } else if (t.material) {

        var i = e.instance.getParameterValue("area"),
        l = a.getMaterial(t.material, i  &&  i.validArea);
        a.withFaceLocation(l, e), s.push(l)
    }
})), s.forEach((function(e) {

e.roomId = c
})), i.push.apply(i, s)
}
})), this.context.paves.forEach((function(e) {

var t = e.getParameterValue("faceOwnerId");
if (t) {

    var l, c = n.get(e.getInstanceId()),
    s = b(a.context.roomFaces);
    try {

        var u, d = function() {

            var e = (0, r.default)(l.value, 2),
            a = e[0];
            if (e[1].find((function(e) {

                return e.instance.id   == =  t
            }))) return c.forEach((function(e) {

            e.roomId = a
        })), i.push.apply(i, (0, o.default)(c)), {

        v: void 0
    }
};
for (s.s(); !(l = s.n()).done;)
if (u = d()) return u.v
} catch (e) {

s.e(e)
} finally {

s.f()
}
}
})), this._calculateBrickMaterials(i, e), i
}
}, {

key: "getFaceLocation",
value: function(e) {

    var t, a = [{

            test: function(e) {

                var t;
                return "wallHole"   == =  (null   == =  (t = e.getParent())  ||  void 0   == =  t ? void 0 : t.getParameterValue("type"))
            },
        location: "wallHole",
        locationName: h.resourceManager.getString("plugin_bom_location_wallHole")
    }, {

    test: function(e) {

        var t = e.getParent();
        return !!t  &&  ("slabHole"   == =  t.getParameterValue("type")  &&  "slabOpening"   == =  t.getParameterValue("subType"))
    },
location: "slabOpening",
locationName: h.resourceManager.getString("plugin_bom_location_slabOpening")
}, {

test: function(e) {

    var t;
    return "slabHole"   == =  (null   == =  (t = e.getParent())  ||  void 0   == =  t ? void 0 : t.getParameterValue("type"))
},
location: "slabHole",
locationName: h.resourceManager.getString("plugin_bom_location_slabHole")
}, {

classType: g.ModelClassName.NgFloor,
location: "floor",
locationName: h.resourceManager.getString("plugin_bom_location_floor")
}, {

classType: g.ModelClassName.NgCeiling,
location: "ceiling",
locationName: h.resourceManager.getString("plugin_bom_location_ceiling")
}, {

classType: g.ModelClassName.NgFace,
location: "face",
locationName: h.resourceManager.getString("plugin_bom_location_face")
}];
return null   == =  (t = a.find((function(t) {

    return t.test ? t.test(e) : t.classType   == =  e.type.classType
})))  ||  void 0   == =  t ? void 0 : t.locationName
}
}, {

key: "getMaterial",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1,
    a = e,
    n = (0, m.needCalculateBrickCount)(a.seekId),
    r = a.categoryType,
    o = p.backendCatalogHelper.getCategoryTypeName(r),
    i = (0, m.getColor)(a),
    l = Number(n ? (0, m.dollarTransfer)(t / (a.tileSize_x * a.tileSize_y)) : t),
    c = a.textureUrl,
    s = a.displayName,
    u = a.seekId,
    d = {

        x: a.tileSize_x,
        y: a.tileSize_y
    },
f = h.resourceManager.getString("priceUnit"),
g = h.resourceManager.getString("areaUnit"),
y = n ? f : g;
return {

    category: r,
    categoryType: o,
    brand: a.v,
    brandId: a.vId,
    color: i,
    count: l,
    image: c,
    name: s,
    seekId: u,
    size: d,
    unit: y,
    locationFaceArea: t,
    unitTypeStr: n ? "other" : "area"
}
}
}, {

key: "getPaveMaterials",
value: function(e) {

    var t = this,
    a = [],
    n = e.instance.getParameterValue("blocks"),
    r = e.instance.getParameterValue("material"),
    o = e.instance.getParameterValue("patternInfo"),
    i = e.instance.getParameterValue("modifyBricks");
    if (r) {

        var l = e.instance.getParameterValue("area");
        a.push(this.getMaterial(r, l))
    } else {

    if (!n  ||  !o) return a;
    var c = e.instance.getParameterValue("area");
    n.forEach((function(n) {

        var r = o.unitsInfos  &&  o.unitsInfos.find((function(e) {

            return e.unitId   == =  n.unitId
        }));
    if (r) {

        var l = r.materials.find((function(e) {

            return e.seekId   == =  n.materialSeekId
        }));
    if (!l) {

        var s = i.find((function(e) {

            return e.material.seekId   == =  n.materialSeekId
        }));
    s  &&  (l = s.material)
}
var u = l.categoryType,
d = p.backendCatalogHelper.getCategoryTypeName(u),
f = (0, m.getColor)(l),
g = n.count,
y = l.textureUrl,
v = l.displayName,
b = l.seekId,
_ = {

    x: r.xLength,
    y: r.yLength
},
C = h.resourceManager.getString("piecesUnit"),
S = l.v,
P = l.vId,
k = t._getBrickArea(n, r.area),
w = {

    category: u,
    categoryType: d,
    brand: S,
    brandId: P,
    color: f,
    count: g,
    image: y,
    name: v,
    seekId: b,
    size: _,
    unit: C,
    refSeekIds: n.major  &&  n.major.refSeekIds,
    locationFaceArea: k,
    keepInteger: !0,
    regionArea: c
};
if (n.isRubble) {

    w.isRubble = !0, w.patternUnitId = n.unitId, w.patternInfo = o;
    var T = n.path.flat();
    w.uid = e.getId(), w.rubblePath = T.map((function(e) {

        return {

            uid: w.uid,
            path: e.path,
            area: e.area
        }
}))
}
a.push(w)
}
}));
var s = a.reduce((function(e, t) {

    return e + t.locationFaceArea
}), 0),
u = c / s;
a.forEach((function(e) {

    e.locationFaceArea  *=  u
}))
}
return a
}
}, {

key: "_getBrickArea",
value: function(e, t) {

    var a = 0;
    return e.isRubble ? e.path.forEach((function(e) {

        e.forEach((function(e) {

            a  +=  e.area
        }))
})) : a = t * e.count, a
}
}, {

key: "_calculateBrickMaterials",
value: function(e, t) {

    var a = new Map;
    e.forEach((function(e) {

        e.refSeekIds  &&  (e.refSeekIds.forEach((function(t) {

            a.set(t, e.seekId)
        })), delete e.refSeekIds)
}));
var n = new Map;
e.forEach((function(e) {

    if (a.has(e.seekId)  &&  (e.seekId = a.get(e.seekId)), e.isRubble) {

        var t = "".concat(e.patternInfo.seekId, ", ").concat(e.patternUnitId, ", ").concat(e.seekId),
        r = n.get(t);
        r ? r.push(e) : n.set(t, [e])
    }
}));
var r = !1;
n.forEach((function(e) {

    var a, n, i, l = [];
    if (e.forEach((function(e) {

        return e.rubblePath  &&  l.push.apply(l, (0, o.default)(e.rubblePath))
    })), null  ==  t  ||  null   == =  (a = t.filterOptions)  ||  void 0   == =  a  ||  !a.noJointRet) {

    var c = e[0],
    s = y.PaveRubbleAlgorithm.canUseBoxCalculate(e) ? void 0 : {

        outlineType: y.RubbleSizeTypeEnum.outerPath
    };
i = y.PaveRubbleAlgorithm.calculateRubbleCount(c.patternInfo, c.patternUnitId, l, s)
}
e.forEach((function(e) {

    var t, a = null   == =  (t = i)  ||  void 0   == =  t  ||  null   == =  (t = t.countInfo)  ||  void 0   == =  t ? void 0 : t.get(e.uid);
    a  &&  (e.count = a), delete e.uid, delete e.isRubble, delete e.rubblePath, delete e.patternInfo, delete e.patternUnitId
})), null  ! ==   (n = i)  &&  void 0  ! ==   n  &&  n.error  &&  (r = !0)
})), r  &&  HSCore.Logger.logger("b2Material").error("rubble count error")
}
}])
}(d.B2Processor)
}
