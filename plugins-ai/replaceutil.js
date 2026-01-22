/**
 * Module: ReplaceUtil
 * Original ID: 938568
 * Exports: ReplaceUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReplaceUtil = void 0;
var i = a(n(796219)),
r = a(n(797560)),
l = a(n(751224)),
s = a(n(420799)),
c = a(n(684190)),
u = a(n(999944)),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
d = n(750121),
g = n(635589),
f = n(300025),
m = n(815362),
h = n(223720),
y = n(873185),
v = n(216054),
C = n(315586),
_ = n(439250),
S = n(12553);

function b(e, t) {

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

function M(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function P(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return x(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(e, t) : void 0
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

function x(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.ReplaceUtil = function() {

    function e() {

        (0, c.default)(this, e)
    }
return (0, u.default)(e, null, [{

        key: "disconnectFaces",
        value: function(e) {

            var t = HSApp.App.getApp().transManager;
            [e, d.DecorationUtil.getCeilingByFloor(e)].concat((0, s.default)(e.structureFaces)).forEach((function(e) {

                if (e instanceof g.HSCore.Model.Face) {

                    var n = g.HSCore.Util.FaceGroup.getGroupFaces(e);
                    if (n.length > 1  &&  n[0].material) {

                        var a, o = n[0].material,
                        i = [],
                        r = P(n);
                        try {

                            for (r.s(); !(a = r.n()).done;) {

                                var l, s, c = a.value,
                                u = null  ! ==   (l = o.clone().mixpaint)  &&  void 0  ! ==   l ? l : {
                                };
                            null   == =  (s = u.faceGroup)  ||  void 0   == =  s  ||  s.clear(), u.faceEntity = c;
                            var d = g.HSCore.Util.FaceGroup.getFaceGroupTransform(c);
                            if (d) {

                                var f, h, y = g.HSCore.Util.BackgroundPath.getCurvePath(c),
                                _ = null  ! ==   (f = null   == =  (h = u.mixPave)  ||  void 0   == =  h ? void 0 : h.BBox)  &&  void 0  ! ==   f ? f : {
                                },
                            S = {

                                basePoint: new m.Vector2(_.min.x, _.max.y)
                            };
                        if (d.isIdentity()) u.updateBackgroundPolygon(y, S);
                        else {

                            var b, M = v.MathIntegration.ins.transformPath(y, d);
                            u.updateBackgroundPolygon(M, S);
                            var x = null  ! ==   (b = d.inversed())  &&  void 0  ! ==   b ? b : new m.Matrix3,
                            w = (new p.Matrix3).fromArray(x.toArray());
                            u.transform(w)
                        }
                    i.push(u)
                }
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
var T = t.createRequest(C.RequestType.SplitFaceGroupMixPaint, [n, i, []]);
t.commit(T, !0)
}
}
}))
}
}, {

key: "replaceMaterials",
value: function(e) {

    var t = HSApp.App.getApp();
    e.forEach((function(e) {

        if (e.material.mixpaint) {

            e.faces.forEach((function(e) {

                var t;
                null  ! ==   (t = e.material)  &&  void 0  ! ==   t  &&  t.mixpaint  ||  g.HSCore.Paint.PaintsUtil.updateFaceMixpaint(e)
            }));
        var n = t.transManager.createRequest(HSFPConstants.RequestType.ApplyMixPaintToFaces, [e.material.mixpaint, e.faces]);
        t.transManager.commit(n, !0)
    } else {

    var a = t.transManager.createRequest(HSFPConstants.RequestType.ConstraintLayout.ApplyMaterialToFacesWithoutMixpaint, [e.material, e.faces]);
    t.transManager.commit(a, !0)
}
}))
}
}, {

key: "_getSelectedInJSON",
value: (x = (0, l.default)(i.default.mark((function e(t) {

    var n, a, o, r, l, s, c, u, p, d, f, m, v;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = HSApp.App.getApp(), a = [], o = t.dump, r = t.materialsData, l = t.productIds, s = t.generatedProducts, a.xPushCollection(o), c = {

                materialsData: new Map,
                productsMap: new Map
            }, r.forEach((function(e) {

            c.materialsData.set(e.key, e.value)
        })), (u = Array.from(new Set(l))).forEach((function(e) {

        var t = g.HSCatalog.Manager.instance().getBuildingProductMeta(e);
        null  !=  t  &&  t.contentType.isTypeOf(h.ContentTypeEnum.Unknown)  &&  g.HSCatalog.Manager.instance().deleteBuildingResultCache(e)
    })), e.next = 1, g.HSCatalog.Manager.instance().getProductsBySeekIds(u);
case 1:
return p = e.sent, s.forEach((function(e) {

    var t = g.HSCatalog.Manager.instance().getProductBySeekIdSync(e.id, {

        data: e
    });
p[e.id] = t
})), Object.entries(p).forEach((function(e) {

c.productsMap.set(e[0], e[1])
})), d = Array.from(c.materialsData.values()), f = [], m = [], v = Array.from(c.productsMap.values()).map((function(e) {

if (e) return e.toJSON ? e.toJSON() : (0, y.cloneDeep)(e)
})), e.abrupt("return", {

data: a,
states: f,
constraints: m,
products: v,
materials: d,
environmentId: n.activeEnvironmentId,
viewMode: n.primaryViewMode,
isComplete: !0
});
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return x.apply(this, arguments)
})
}, {

key: "pasteContent",
value: function(e, t, n) {

    var a = HSApp.App.getApp(),
    o = a.transManager,
    i = o.createRequest(C.RequestType.PasteContent, [{

            dataContent: e,
            selectedContent: void 0,
            contentsJSON: t,
            floorplan: a.floorplan,
            productsMap: n,
            position: new m.Vector3,
            altKey: void 0,
            entity: void 0
        }]);
return o.commit(i, !0), i.result
}
}, {

key: "pasteContents",
value: function(t, n, a) {

    for (var o = [], i = t.length - 1; i  >=  0; i--) {

        var r = t[i];
        o.push(e.pasteContent(r, n, a))
    }
return o
}
}, {

key: "createModel",
value: (b = (0, l.default)(i.default.mark((function t(n, a) {

    var o, r, l, s, c, u, p, d, m, h, y, v, C, _;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            return t.next = 1, e._getSelectedInJSON(n);
            case 1:
            o = t.sent, r = [], l = P(o.data);
            try {

                for (l.s(); !(s = l.n()).done;) u = s.value, p = g.HSConstants.ClassSNameToLName.get(null  ! ==   (c = g.HSCore.Model.Entity.getDumpedClassName(u))  &&  void 0  ! ==   c ? c : ""), (0, f.isCopyPasteSupported)(null  !=  p ? p : "")  &&  r.push(u)
            } catch (e) {

            l.e(e)
        } finally {

        l.f()
    }
return d = r.reduce((function(e, t) {

    return e.concat(t.members ? t.members : [])
}), []), r = (r = r.filter((function(e) {

return void 0   == =  d.find((function(t) {

    return e.id   == =  t
}))
}))).filter((function(e) {

return void 0   == =  o.data.find((function(t) {

    return t.id   == =  e.p[0]
}))
})), m = HSApp.App.getApp(), h = m.catalogManager, y = {
}, v = r.map((function(e) {

return y[e.seekId] = !0, h.getProductBySeekId(e.seekId).catch((function() {

    return Promise.resolve()
}))
})), o.products  &&  o.products.forEach((function(e) {

null  !=  e  &&  e.id  &&  !y[e.id]  &&  (y[e.id] = !0, v.push(h.getProductBySeekId(e.id).catch((function() {

    return Promise.resolve()
}))))
})), t.next = 2, Promise.all(v);
case 2:
return C = t.sent, _ = new Map, C.forEach((function(e) {

    e  &&  _.set(e.id, e)
})), r.forEach((function(e) {

e.swing = a
})), t.abrupt("return", e.pasteContents(r, o, _));
case 3:
case "end":
return t.stop()
}
}), t)
}))), function(e, t) {

return b.apply(this, arguments)
})
}, {

key: "deleteContents",
value: function(e) {

    if (e  &&  0  ! ==   e.length) {

        var t = HSApp.App.getApp().transManager;
        e.forEach((function(e) {

            var n = t.createRequest(C.RequestType.DeleteProduct, [e]);
            t.commit(n, !0)
        }))
}
}
}, {

key: "moveContent",
value: function(e, t, n, a, o) {

    var i = HSApp.App.getApp().transManager,
    r = i.createRequest(C.RequestType.MoveOpening, [e, !0, e.bottomFaceMaterial ? e.bottomFaceMaterial.cloneDeep() : void 0, !1, !0, {

            ignorePocketSide: !0
        }]);
r.receive("resize", M(M({
}, n), {
}, {

ignoreValidate: !0
})), r.receive("moveto", {

position: t,
snap: !1
}), r.receive("rotate", {

rotation: a
}), r.receive("assignto", {

host: o
}), i.commit(r, !0)
}
}, {

key: "replaceOpening",
value: (r = (0, l.default)(i.default.mark((function t(n, a) {

    var o, r, l, s, c;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            return r = {

                x: (o = n).x,
                y: o.y,
                z: o.z
            }, l = {

            x: o.XSize,
            y: o.YSize,
            z: o.ZSize,
            archHeight: o.archHeight
        }, t.next = 1, e.createModel(a, o.swing);
    case 1:
    return s = t.sent, c = s[0], e.deleteContents([o]), e.moveContent(c, r, l, o.rotation, o.host), t.abrupt("return", c);
    case 2:
    case "end":
    return t.stop()
}
}), t)
}))), function(e, t) {

return r.apply(this, arguments)
})
}, {

key: "replaceOpeningFaces",
value: function(t) {

    if (t.opening instanceof g.HSCore.Model.ParametricOpening) {

        var n = HSApp.App.getApp().transManager,
        a = n.createRequest(C.RequestType.AlignParamOpening, [t.opening]);
        n.commit(a, !0)
    } else if (t.material) {

    var o;
    t.opening instanceof g.HSCore.Model.Opening  &&  (o = t.opening.getDoorStoneFace()), e.replaceMaterials([{

            faces: t.opening.faceList.filter((function(e) {

                return e  ! ==   o
            })),
        material: t.material
    }])
}
}
}, {

key: "getAllContents",
value: function(t) {

    var n = [];
    return Object.values(t.contents).forEach((function(t) {

        n.push.apply(n, (0, s.default)(e.getAllContents(t))), n.push(t)
    })), Array.from(new Set(n))
}
}, {

key: "getCeilingAllContents",
value: function(t) {

    var n = t.parent,
    a = [];
    if (n instanceof g.HSCore.Model.Layer) {

        var o = e.getAllContents(t),
        i = o.find((function(e) {

            return e instanceof g.HSCore.Model.NCustomizedCeilingModel
        })),
    r = i ? i.z : n.height;
    n.forEachContent((function(e) {

        if ("Content"   == =  e.getClassName()  &&  !o.includes(e)  &&  g.HSCore.Util.Room.isContentInRoom(e, t)) {

            var n = e.z;
            if (m.MathUtil.isNearlyBigger(n, 0)) {

                var a = e.ZSize;
                m.MathUtil.isNearlyBiggerOrEqual(n + a + .01, r)  &&  o.push(e)
            }
    }
})), a.push.apply(a, (0, s.default)(o))
}
return a
}
}, {

key: "replaceNCustomizedMolding",
value: function(t, n) {

    if (arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2]  &&  e.deleteContents(e.getCeilingAllContents(t)), n) {

        var a = HSApp.App.getApp().transManager,
        o = a.createRequest(C.RequestType.NCustomizedFeatureModel.CreateNCustomizedFeatureModelRequest, [t]);
        a.commit(o, !0);
        var i = t.customizedFeatureModel,
        r = e._getMoldingLineInfo(i);
        if (r) {

            var l = e._getMoldingParams(r, n),
            s = a.createRequest(C.RequestType.AddNCustomizedMolding, [r.parent, n, l]);
            a.commit(s, !0)
        }
    var c = a.createRequest(C.RequestType.NCustomizedFeatureModel.ClearNCustomizedFeatureModelRequest, [t]);
    a.commit(c, !0)
}
}
}, {

key: "_getMoldingLineInfo",
value: function(e) {

    var t, n, a = e.getGraphicsData().faces,
    o = null   == =  (t = Array.from(a)[0])  ||  void 0   == =  t ? void 0 : t[0];
    if (o) {

        var i = e.getFaceTagByMeshKey(o),
        r = e.breps.filter((function(e) {

            return e.getFaceByTag(i)
        }));
    if (0  ! ==   r.length) {

        var l = r[0].getFaceByTag(i),
        s = null   == =  (n = l)  ||  void 0   == =  n ? void 0 : n.getWires()[0];
        if (s) {

            var c = s.getCoedge3ds();
            if (c.length > 1) {

                var u, p = P(c);
                try {

                    for (p.s(); !(u = p.n()).done;) {

                        var d, g = u.value,
                        f = g.getCurve();
                        if (f  &&  f instanceof m.Arc3d  &&  f.getStartPt().equals(f.getEndPt()))
                        if (c = [g], (null   == =  (d = l)  ||  void 0   == =  d ? void 0 : d.getSurface().getType())   == =  m.EN_GEO_ELEMENT_TYPE.EN_SWEEP_SURFACE) {

                            l = void 0;
                            break
                        }
                }
        } catch (e) {

        p.e(e)
    } finally {

    p.f()
}
}
return {

    parent: e,
    brepFace: l,
    pathCoedge3dsTags: c.map((function(e) {

        return e.tag
    })),
params: {
}
}
}
}
}
}
}, {

key: "_getMoldingParams",
value: function(e, t) {

    var n = e.parent,
    a = e.brepFace,
    o = e.pathCoedge3dsTags,
    i = t.profile.seekId,
    r = t.profile.profileHigh  ||  t.profile.profile,
    l = t.profile.profile,
    s = t.profile.profileSizeX ? t.profile.profileSizeX : t.profile.profileWidth,
    c = t.profile.profileSizeY ? t.profile.profileSizeY : t.profile.profileHeight,
    u = g.HSCore.Material.Util.getMaterialData(t.material),
    p = t.profile.normalTexture,
    d = t.profile.normalTextureHigh,
    f = e.params.flip  ||  !1,
    m = e.params.flipHorizontal  ||  !1,
    h = e.params.flipVertical  ||  !1,
    y = e.params.offsetX  ||  0,
    v = e.params.offsetY  ||  0,
    C = t.profile.iconSmallURI,
    _ = t.profile.contentType.getTypeString()  ||  "cornice";
    return {

        seekId: i,
        relyerId: n.id,
        profile: r,
        previewProfile: l,
        profileHeight: c,
        profileWidth: s,
        flipHorizontal: m,
        flipVertical: h,
        flip: f,
        offsetX: y,
        offsetY: v,
        pathCoedge3dsTags: o,
        faceTag: null  ==  a ? void 0 : a.tag,
        materialData: u,
        texture: "",
        normalTexture: p,
        normalTextureHigh: d,
        iconSmall: C,
        contentType: _
    }
}
}, {

key: "replaceMolding",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "baseboard",
    a = HSApp.App.getApp().transManager,
    o = a.createRequest(C.RequestType.AddWallFaceMolding, [t, e, n]);
    a.commit(o, !0)
}
}, {

key: "addKitchenCeiling",
value: (o = (0, l.default)(i.default.mark((function e(t, n, a) {

    var o, r, l, s, c, u, p, d, f, m, h, v, _, S, b;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (o = HSApp.App.getApp().transManager, r = o.createRequest(C.RequestType.NCustomizedFeatureModel.CreateNCustomizedFeatureModelRequest, [t]), o.commit(r, !0), !(l = t.customizedFeatureModel)) {

                e.next = 2;
                break
            }
        if (!(s = l.sketch)) {

            e.next = 2;
            break
        }
    if (!(u = null   == =  (c = s.faces[0])  ||  void 0   == =  c ? void 0 : c.id)) {

        e.next = 2;
        break
    }
if (p = o.createRequest(HSFPConstants.RequestType.CustomizedFeatureModel.ChangeExtrusionValue, [s, u, n]), o.commit(p, !0), !(d = l.getMeshKeyByFaceTag(u))  ||  !a) {

    e.next = 2;
    break
}
return e.next = 1, HSApp.App.getApp().catalogManager.getProductsBySeekIds([a]);
case 1:
f = e.sent, (m = f[a])  &&  (h = (0, y.cloneDeep)(m), v = g.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(h), (_ = new Map).set(d, v), S = o.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [l, _]), o.commit(S, !0));
case 2:
b = o.createRequest(C.RequestType.NCustomizedFeatureModel.ClearNCustomizedFeatureModelRequest, [t]), o.commit(b, !0);
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e, t, n) {

return o.apply(this, arguments)
})
}, {

key: "_getMatchedLineFromCurves",
value: function(e, t, n) {

    if (t  &&  t.isLine2d()) {

        var a = 1 / 0,
        o = void 0,
        i = void 0;
        return e.forEach((function(e, r) {

            if (e.isLine2d()  &&  e.isParallelTo(t, m.MathUtil.degreeToRadius(3))) {

                var l = m.MathAlg.CalculateProject.line1ToLine2(e, t).intersected(e.getRange());
                if (l.length > 0  &&  l[0].getLength() > .01) {

                    var s = m.MathAlg.CalculateDistance.curve2dToCurve2d(t, e);
                    if (s < a) {

                        a = s;
                        var c = e.clone();
                        c.offset(-n), o = c, i = r
                    }
            }
    }
})), o ? {

line: o,
idx: i
} : void 0
}
}
}, {

key: "_findClosestPtAndLine",
value: function(e, t, n) {

    var a = void 0,
    o = 1 / 0,
    i = void 0;
    return e.forEach((function(e) {

        if (e.isLine2d()  &&  !e.isParallelTo(t, m.MathUtil.degreeToRadius(3))) {

            var r = e.clone().extendDouble(1e4),
            l = m.MathAlg.CalculateIntersect.curve2ds(r, t);
            if (l.length > 0) {

                var s = l[0].point.distanceTo(n);
                s < o  &&  (o = s, a = l[0].point, i = e.clone())
            }
    }
})), a ? {

ptOnLine: a,
line: i
} : void 0
}
}, {

key: "_splitLoopByInfos",
value: function(e, t, n) {

    var a = [];
    t.forEach((function(t) {

        var n = e.findIndex((function(e) {

            return e.equals(t.line)
        }));
    n > -1  &&  a.push({

        idx: n,
        info: t
    })
}));
var o = new m.Loop(e);
if (a.length > 1) {

    a.sort((function(e, t) {

        return e.idx - t.idx
    }));
for (var i = o.getAllPoints(), r = [], l = 0; l < a.length; l++)
if (l  ! ==   a.length - 1) {

    var c = a[l],
    u = a[l + 1],
    p = i.slice(c.idx + 1, u.idx + 1);
    p.unshift(c.info.ptOnLine), p.push(u.info.ptOnLine), p.push.apply(p, (0, s.default)(n.concat().reverse())), r.push(p)
} else {

var d = a[l],
g = a[0],
f = i.slice(d.idx + 1).concat(i.slice(0, g.idx + 1));
f.unshift(d.info.ptOnLine), f.push(g.info.ptOnLine), f.push.apply(f, (0, s.default)(n)), r.push(f)
}
return r.map((function(e) {

    return new m.Loop(e)
}))
}
return [o]
}
}, {

key: "_calcCurtainRegins",
value: function(t, n) {

    var a = [],
    o = (0, S.mergeCurves)(t);
    if (n.forEach((function(t) {

        var n, i;
        if (d.EntityTypeChecker.isCurtain(null  ==  t  ||  null   == =  (n = t.metadata)  ||  void 0   == =  n ? void 0 : n.categories, null  ==  t  ||  null   == =  (i = t.contentType)  ||  void 0   == =  i ? void 0 : i.getTypeString())) {

            var r = (0, S.getContentOutline)(t),
            l = new m.Loop(r),
            s = l.getAllCurves(),
            c = e._getMatchedLineFromCurves(o, s[2], .2);
            c  &&  a.push({

                originIdx: c.idx,
                line: c.line,
                outlineLoop: l
            })
    }
})), a.length > 0) {

var i = o.map((function(e) {

    return e.clone()
})),
r = i.length,
l = [];
if (a.length > 1) {

    a.sort((function(e, t) {

        return e.originIdx - t.originIdx
    }));
for (var c = function() {

    var e = a[u],
    t = u   == =  a.length - 1 ? a[0] : a[u + 1];
    if (e.originIdx + 1   == =  t.originIdx) {

        var n = l.find((function(t) {

            return t.some((function(t) {

                return t   == =  e
            }))
    }));
n ? n.push(t) : l.push([e, t])
} else if (0   == =  t.originIdx  &&  e.originIdx   == =  r - 1) {

var o = l.find((function(t) {

    return t.some((function(t) {

        return t   == =  e
    }))
}));
o ? o.unshift(t) : l.push([t, e])
} else {

l.find((function(t) {

    return t.some((function(t) {

        return t   == =  e
    }))
}))  ||  l.push([e])
}
}, u = 0; u < a.length; u++) c()
} else l.push(a);
var p = new m.Loop(i),
g = [];
return l.forEach((function(t) {

    var n = void 0,
    a = void 0,
    o = [];
    if (1   == =  t.length) n = t[0], a = t[0];
    else {

        for (var i = 0; i < t.length - 1; i++) {

            var r = t[i],
            l = t[i + 1],
            c = m.MathAlg.CalculateIntersect.curve2ds(r.line.clone().extendDouble(1e4), l.line.clone().extendDouble(1e4));
            c.length > 0  &&  o.unshift(c[0].point)
        }
    n = t[t.length - 1], a = t[0]
}
if (n  &&  a) {

    var u = n.line.clone().extend(1e4, !0),
    d = p.getAllCurves(),
    f = e._findClosestPtAndLine(d, u, n.line.getEndPt());
    if (f) {

        var h = a.line.clone().extend(1e4, !1),
        y = e._findClosestPtAndLine(d, h, a.line.getStartPt());
        if (y) {

            var v = e._splitLoopByInfos(d, [f, y], o);
            if (v.length > 1) {

                var C = n.outlineLoop.getCentroidPoint(),
                _ = v.filter((function(e) {

                    return 0   == =  m.MathAlg.PositionJudge.ptToLoop(C, e).type
                }));
            if (_.length > 0) {

                var S, b = _.map((function(e, t) {

                    return {

                        dis: e.getCentroidPoint().distanceTo(C),
                        idx: t
                    }
            }));
        b.sort((function(e, t) {

            return t.dis - e.dis
        }));
    var M = _[null   == =  (S = b[0])  ||  void 0   == =  S ? void 0 : S.idx];
    if (M) {

        var P = v.filter((function(e) {

            return e  ! ==   M
        }));
    g.push.apply(g, (0, s.default)(P)), p = M
}
}
}
}
}
}
})), {

mainLoop: p,
otherLoops: g
}
}
}
}, {

key: "_covertLoopToDrawPath",
value: function(e) {

    var t = e.getAllPoints();
    return t.push(t[0]), t.map((function(e) {

        return {

            x: e.x,
            y: e.y
        }
}))
}
}, {

key: "addBalconyCeiling",
value: (a = (0, l.default)(i.default.mark((function t(n, a, o, r, l, s) {

    var c, u, p, d, f, h, v, _, S, b, M, P, x, w, T, H, k, E, R, A, I, z, O;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            if (c = new m.Loop(n.worldRawPath2d.outer).getAllCurves(), !(u = e._calcCurtainRegins(c, a))) {

                t.next = 3;
                break
            }
        p = u.mainLoop, d = u.otherLoops, f = HSApp.App.getApp().transManager, h = f.createRequest(C.RequestType.NCustomizedFeatureModel.CreateNCustomizedFeatureModelRequest, [o]);
        try {

            f.commit(h, !0)
        } catch (e) {
    }
if (!(v = o.customizedFeatureModel)) {

    t.next = 2;
    break
}
if (!(_ = v.sketch)) {

    t.next = 2;
    break
}
if (S = _.faces.map((function(e) {

    return e.id
})), M = f.createRequest(C.RequestType.DrawLines, [_, [e._covertLoopToDrawPath(p)],
[!0], {

    hasBackground: !0
}
]), f.commit(M, !0), (b = _.faces.find((function(e) {

return !S.includes(e.id)
})))  &&  S.push(b.id), P = [], d.map((function(t) {

return e._covertLoopToDrawPath(t)
})).forEach((function(e) {

var t = f.createRequest(C.RequestType.DrawLines, [_, [e],
    [!0], {

        hasBackground: !0
    }
]);
f.commit(t, !0), _.faces.filter((function(e) {

    return !S.includes(e.id)  &&  !P.includes(e)
})).forEach((function(e) {

P.push(e)
}))
})), x = [], b  &&  (w = b.id)  &&  (x.push(w), T = f.createRequest(HSFPConstants.RequestType.CustomizedFeatureModel.ChangeExtrusionValue, [_, w, r]), f.commit(T, !0)), P.length > 0  &&  P.forEach((function(e) {

var t = e.id;
if (t  &&  (x.push(t), l > 0)) {

    var n = f.createRequest(HSFPConstants.RequestType.CustomizedFeatureModel.ChangeExtrusionValue, [_, t, l]);
    f.commit(n, !0)
}
})), !(x.length > 0  &&  s)) {

t.next = 2;
break
}
if (H = x.map((function(e) {

    return v.getMeshKeyByFaceTag(e)
})).filter((function(e) {

return !!e
})), !(H.length > 0)) {

t.next = 2;
break
}
return t.next = 1, HSApp.App.getApp().catalogManager.getProductsBySeekIds([s]);
case 1:
k = t.sent, (E = k[s])  &&  (R = (0, y.cloneDeep)(E), A = g.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(R), I = new Map, H.forEach((function(e) {

    I.set(e, A)
})), z = f.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [v, I]), f.commit(z, !0));
case 2:
O = f.createRequest(C.RequestType.NCustomizedFeatureModel.ClearNCustomizedFeatureModelRequest, [o]);
try {

    f.commit(O, !0)
} catch (e) {
}
t.next = 4;
break;
case 3:
return t.next = 4, e.addKitchenCeiling(o, r, s);
case 4:
case "end":
return t.stop()
}
}), t)
}))), function(e, t, n, o, i, r) {

return a.apply(this, arguments)
})
}, {

key: "replaceDAssemblyMaterial",
value: (n = (0, l.default)(i.default.mark((function e(t, n) {

    var a, o, r, l = arguments;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = l.length > 2  &&  void 0  ! ==   l[2]  &&  l[2], o = HSApp.App.getApp().transManager, r = o.createRequest(C.RequestType.ConstraintLayout.ChangeCustomizedMaterial, [t, n, a]), e.next = 1, o.commitAsync(r, !0);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "replaceCurtains",
value: (t = (0, l.default)(i.default.mark((function e() {

    var t, n, a, o, r, l, s, c, u, p, f, m, h, y, v, S, b;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = _.CurtainData.getDefaultCurtains().map((function(e) {

                return e.id
            })), n = [], (a = HSApp.App.getApp()).floorplan.forEachContent((function(e) {

            var a, o;
            !t.some((function(t) {

                return t   == =  e.seekId
            }))  &&  d.EntityTypeChecker.isGenericCurtain(null  ==  e  ||  null   == =  (a = e.metadata)  ||  void 0   == =  a ? void 0 : a.categories, null  ==  e  ||  null   == =  (o = e.contentType)  ||  void 0   == =  o ? void 0 : o.getTypeString())  &&  n.push(e)
    })), o = [], !(n.length > 0)) {

    e.next = 2;
    break
}
return e.next = 1, g.HSCatalog.Manager.instance().getProductsBySeekIds(t);
case 1:
for (r = e.sent, l = 0; l < n.length; l++) s = n[l], c = s.XSize, u = _.CurtainData.getDefaultSeekIdByXSize(c), (p = r[u])  &&  (f = s.seekId, m = {

    x: s.x,
    y: s.y,
    z: s.z
}, h = s.rotation, y = {

XScale: s.XSize / p.XLength,
YScale: s.YSize / p.YLength,
ZScale: s.ZSize / p.ZLength
}, v = s.host, S = a.transManager.createRequest(C.RequestType.DeleteProduct, [s]), a.transManager.commit(S, !0), b = a.transManager.createRequest(C.RequestType.AddContent, [p, m, h, y, v]), a.transManager.commit(b, !0), o.includes(f)  ||  o.push(f));
case 2:
return e.abrupt("return", o);
case 3:
case "end":
return e.stop()
}
}), e)
}))), function() {

return t.apply(this, arguments)
})
}]);
var t,
n,
a,
o,
r,
b,
x
}()
}
