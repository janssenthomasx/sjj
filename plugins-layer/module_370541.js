/**
 * Module: module_370541
 * Original ID: 370541
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
r = i(n(751224)),
o = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
u = i(n(474653)),
c = i(n(690294)),
d = i(n(85093)),
p = n(635589),
f = n(815362);

function h(e, t) {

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
s = !1;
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

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function y(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = y(this, t)).type = "NCustomizedFace2dStrategy",
        e
    }
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            return e.entity instanceof p.HSCore.Model.Face2d
        }
}, {

key: "suck",
value: function(e) {

    var t = e.entity;
    if (t  &&  t instanceof p.HSCore.Model.Face2d) {

        var n, i = null   == =  (n = t.parent)  ||  void 0   == =  n ? void 0 : n.parent,
        a = i.getFaceMaterialByFaceTag(t.id),
        r = i.getMeshKeyByFaceTag(t.id);
        return a ? this.getPatternOrMaterial(e, a, r) : {

            materialData: _.cloneDeep(i.getFaceMaterialData(r))
        }
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    return !!t  &&  e.entity instanceof p.HSCore.Model.Face2d
}
}, {

key: "apply",
value: (i = (0, r.default)(a.default.mark((function e(t, n) {

    var i, r, o, s, l;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!((i = t.entity)  &&  i instanceof p.HSCore.Model.Face2d)) {

                e.next = 1;
                break
            }
        return o = null   == =  (r = i.parent)  ||  void 0   == =  r ? void 0 : r.parent, s = i.id, l = o.getMeshKeyByFaceTag(s), e.next = 1, this.setMaterialByFaceIds(o, [l], n);
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function(e, t) {

return i.apply(this, arguments)
})
}, {

key: "setMaterialByFaceIds",
value: (n = (0, r.default)(a.default.mark((function e(t, n, i) {

    var r, o, s, l, u, c, d, f, g, y;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (Array.isArray(n)  &&  n.length > 0) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        r = i.materialData.metadata ? i.materialData.metadata : i.materialData.meta, o = new Map, s = HSApp.PaintPluginHelper.Util.MixPaintUtil.extractCustomizedModelFaceGroupIds(t, n)  ||  [], l = new Map, u = h(n), e.prev = 2, u.s();
        case 3:
        if ((c = u.n()).done) {

            e.next = 7;
            break
        }
    if (d = c.value, !t.isFaceSupportPaintMaterialByMeshKey(d)) {

        e.next = 5;
        break
    }
return e.next = 4, HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(t, [d], r);
case 4:
e.sent.forEach((function(e, n) {

    var a;
    if (e instanceof p.HSCore.Material.Material) return null   == =  (a = e.mixpaint)  ||  void 0   == =  a  ||  a.mixPave.regions.forEach((function(e) {

        i.paint  &&  (e.pattern = i.paint.pattern)
    })), t.setFaceMaterial(n, e), void l.set(n, e)
})), e.next = 6;
break;
case 5:
f = p.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(r), (g = f.clone()).blendColor = i.materialData.blendColor, g.colorMode = i.materialData.colorMode, o.set(d, g);
case 6:
e.next = 3;
break;
case 7:
e.next = 9;
break;
case 8:
e.prev = 8, y = e.catch(2), u.e(y);
case 9:
return e.prev = 9, u.f(), e.finish(9);
case 10:
l.size > 0  &&  s.forEach((function(e) {

    var i = e.split(";")  ||  [],
    a = p.HSCore.Util.CustomizedFeatureModel.getNCustomizedModelAutoGroupData(t, i),
    r = [],
    o = n.find((function(e) {

        return i.includes(e)
    }));
if (o) {

    var s = l.get(o);
    s  &&  (a[1].forEach((function(e) {

        if (!n.includes(e.faceMeshKey)) {

            var t = s.mixpaint,
            i = s.clone();
            i.mixpaint = t, e.entity.setFaceMaterial(e.faceMeshKey, i)
        }
    r.push(e.entity)
})), p.HSCore.Util.Paints.updateNCusomizedModelMixPaintWithGroupBackground(r, a[0], s))
}
})), o.size > 0  &&  o.forEach((function(e, n) {

var i = t.getFaceTagByMeshKey(n);
t.setMaterialData(i, e)
})), t.dirtyGeometry();
case 11:
case "end":
return e.stop()
}
}), e, null, [
[2, 8, 9, 10]
])
}))), function(e, t, i) {

return n.apply(this, arguments)
})
}, {

key: "getPatternOrMaterial",
value: function(e, t, n) {

    if (!t.mixpaint) return {

        materialData: t.getMaterialData(),
        isParamPaint: !1
    };
var i, a = e.entity,
r = null  ==  a ? void 0 : a.parent,
o = null  ==  r ? void 0 : r.parent;
o instanceof p.HSCore.Model.NCustomizedFeatureModel  &&  (i = p.HSCore.Paint.PaintsUtil.getCustomizedModelFacePaintInfo(o, n));
var s = e.position;
if (i  &&  r  &&  s) {

    var l = (new f.Matrix4).fromArray(r.convert3dMatrix.toArray()),
    u = r.getExtrusionValue(a.id),
    c = new f.Vector3(s[0], s[1], u);
    c.transform(l);
    var d = new THREE.Vector3(c.x, c.y, c.z).applyMatrix4(i.worldProjectMatrix),
    h = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint(t.mixpaint, d);
    if (h  &&  h.materialData) return {

        materialData: h.materialData,
        paint: h,
        isParamPaint: !0
    }
}
}
}, {

key: "getUndoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "getRedoData",
value: function(e) {

    return this._getUndoRedoData(e)
}
}, {

key: "undo",
value: function(e, t) {

    var n = e.entity;
    this._undoRedoHandle(n, t)
}
}, {

key: "redo",
value: function(e, t) {

    var n = e.entity;
    this._undoRedoHandle(n, t)
}
}, {

key: "_undoRedoHandle",
value: function(e, t) {

    var n, i = null   == =  (n = e.parent)  ||  void 0   == =  n ? void 0 : n.parent,
    a = new Map,
    r = t.material,
    o = t.faceTag,
    s = i.getMeshKeyByFaceTag(o),
    l = HSApp.PaintPluginHelper.Util.MixPaintUtil.extractCustomizedModelFaceGroupIds(i, [s])  ||  [],
    u = new Map;
    i.isFaceSupportPaintMaterialByMeshKey(s) ? r ? (i.setFaceMaterial(s, r), u.set(s, r)) : i.facematerialmap.delete(o) : r ? a.set(o, r) : i.defaultmaterialmap.delete(o), u.size > 0  &&  l.forEach((function(e) {

        var t = e.split(";")  ||  [],
        n = p.HSCore.Util.CustomizedFeatureModel.getNCustomizedModelAutoGroupData(i, t),
        a = [];
        n[1].forEach((function(e) {

            if (!s   == =  e.faceMeshKey) {

                var t = r.mixpaint,
                n = r.clone();
                n.mixpaint = t, e.entity.setFaceMaterial(e.faceMeshKey, n)
            }
        a.push(e.entity)
    })), p.HSCore.Util.Paints.updateNCusomizedModelMixPaintWithGroupBackground(a, n[0], r)
})), a.size > 0  &&  a.forEach((function(e, t) {

i.setMaterialData(t, e)
})), i.dirtyGeometry()
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t, n = e.entity;
    if (n instanceof p.HSCore.Model.Face2d) {

        var i, a, r, o, s, l, u = null   == =  (i = n.parent)  ||  void 0   == =  i ? void 0 : i.parent,
        c = n.id;
        if (null  ! ==   (a = u.facematerialmap.get(c))  &&  void 0  ! ==   a  &&  a.material) o = u.facematerialmap.get(c) ? null   == =  (s = u.facematerialmap.get(c))  ||  void 0   == =  s ? void 0 : s.material : void 0;
        else o = u.defaultmaterialmap.get(c) ? null   == =  (l = u.defaultmaterialmap.get(c))  ||  void 0   == =  l ? void 0 : l.material : void 0;
        t = {

            faceTag: c,
            material: null   == =  (r = o)  ||  void 0   == =  r ? void 0 : r.clone()
        }
}
return t
}
}]);
var n,
i
}(d.default)
}
