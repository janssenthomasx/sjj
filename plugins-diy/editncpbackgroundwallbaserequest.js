/**
 * Module: EditNCPBackgroundWallBaseRequest
 * Original ID: 827088
 * Exports: EditNCPBackgroundWallBaseRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditNCPBackgroundWallBaseRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
u = a(n(690294)),
p = n(635589),
g = n(857121),
f = n(815362);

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

function y(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function C(e, t, n, a) {

    var o = (0, d.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.EditNCPBackgroundWallBaseRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = y(this, t))._content = void 0,
        n._receiveMsg = void 0,
        n.convertAngle = function(e) {

            return (e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360),
            e
        },
    n._content = e,
    n._receiveMsg = "",
    n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "_enterWithLog",
        value: function(e, t) {

            log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).time("edit customized parametric background"), this.onParamsChangedCallback(e, t), log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).timeEnd("edit customized parametric background", !0)
        }
}, {

key: "onReceive",
value: function(e, n) {

    this._receiveMsg = e;
    var a = p.HSCore.Util.Content.getHostedFace(this._content),
    o = _.cloneDeep(this._content.parameters);
    switch (e) {

        case "onValueChange":
        case "onValueChangeEnd":
        if (n.node) this._enterWithLog(n.node, n.newValue);
        else {

            var i = this._getNodeById(n.eId);
            if (!i) return;
            this._enterWithLog(i, n.newValue)
        }
    break;
    case "onDistanceToWallValueChange":
    var r = p.HSCore.Util.NCustomizedParametricModel.getPosByDistanceToWall(this._content, n.newValue);
    r  &&  (this._content.x = r.x, this._content.y = r.y, this._content.z = r.z);
    break;
    case "onDistanceToWallValueChangeEnd":
    this._content.isScalable = !0, o.isAutoFit = !1, this._content.parameters = o;
    break;
    case "onElevationValueChange":
    this._content.z = n.newValue;
    break;
    case "onElevationValueChangeEnd":
    this._content.isScalable = !0, o.isAutoFit = !1, this._content.parameters = o, this._content.dirtyClipGeometry(), this._content.dirtyChildModels(!0, !0, !0);
    break;
    case "onRedAxisValueChange":
    case "onRedAxisValueChangeEnd":
    this._content.XRotation = n.newValue;
    break;
    case "onBlueAxisValueChange":
    case "onBlueAxisValueChangeEnd":
    this._content.ZRotation = n.newValue;
    break;
    case "onGreenAxisValueChange":
    case "onGreenAxisValueChangeEnd":
    this._content.YRotation = n.newValue;
    break;
    case "onReset":
    if (n.faceTags  &&  n.faceTags.length > 0  &&  this._resetMaterial(n.faceTags), n.node.onRightTitleClick) n.node.onRightTitleClick(n.node);
    else {

        var l = this._getNodeById(n.node.eId);
        if (!l  ||  !l.onRightTitleClick) return;
        l.onRightTitleClick(l)
    }
break;
case "onBasicPropertyReset":
if (this._content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall) {

    var s = o.targetFaceInfo;
    s  &&  (s.newOuter  &&  (s.newOuter = void 0), s.D  &&  (s.D = void 0), this._content.parameters = o, this._content.constructBrep())
} else if (this._content instanceof p.HSCore.Model.NCPBackgroundWallUnit) {

var c = this._content.getOriginSize();
this._content.XLength = .001 * c.W, this._content.YLength = .001 * c.D, this._content.ZLength = .001 * c.H, this._content.initBySize();
var d = p.HSCore.Util.NCustomizedParametricModel.getPosByDistanceToWall(this._content, 0);
d  &&  (this._content.x = d.x, this._content.y = d.y, this._content.z = d.z)
}
if (this._content.YScale = 1, this._content.XRotation = 0, this._content.YRotation = 0, a  &&  a instanceof p.HSCore.Model.Face  &&  !(a instanceof p.HSCore.Model.Floor  ||  a instanceof p.HSCore.Model.Ceiling)) {

    var u = HSApp.Util.Face.getInLineFaceCanAddFeatureModel(a);
    if (u) {

        var g = u.faceInfo.curve,
        f = g.getStartPt(),
        h = g.getEndPt(),
        m = -p.HSCore.Util.Math.getAngleHorizontaleCCW(f, h);
        this._content.ZRotation = this.convertAngle(m)
    }
}
break;
case "onBoolInputDataChange":
n.node  &&  this.onParamsChangedCallback(n.node, n.newValue);
break;
case "onMaterialRotateChange":
this._setMaterialPavingOption(n.faceTags, {

    rotation: n.newValue
});
break;
case "onMaterialHorizontalOffsetChange":
this._setMaterialPavingOption(n.faceTags, {

    sliderOffsetX: n.newValue
});
break;
case "onMaterialVerticalOffsetChange":
this._setMaterialPavingOption(n.faceTags, {

    sliderOffsetY: n.newValue
});
break;
case "onMaterialScaleXChange":
this._setMaterialScale(n.faceTags, {

    scaleX: n.newValue,
    lockRatio: n.lockRatio
});
break;
case "onMaterialScaleYChange":
this._setMaterialScale(n.faceTags, {

    scaleY: n.newValue,
    lockRatio: n.lockRatio
});
break;
case "onMaterialPositionReset":
n.faceTags  &&  n.faceTags.length > 0  &&  this._resetMaterialPosition(n.faceTags);
break;
case "onMaterialScaleReset":
n.faceTags  &&  n.faceTags.length > 0  &&  this._resetMaterialScale(n.faceTags)
}
return C(t, "onReceive", this, 3)([e, n])
}
}, {

key: "onParamsChangedCallback",
value: function(e, t) {

    var n = {
    };
n[e.name] = t, p.HSCore.Util.NCustomizedParametricModel.onParamsChangedCallback(this._content.seekId, this._content.id, n)
}
}, {

key: "_setMaterialScale",
value: function(e, t) {

    var n, a = h(e);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o = n.value;
            if (o.isFaceSupportPaintMaterial) {

                var i, r = null   == =  (i = o.entity.facematerialmap.get(o.faceTag))  ||  void 0   == =  i ? void 0 : i.material;
                if (r) {

                    var l = r.clone();
                    if (l  &&  l instanceof p.HSCore.Material.Material  &&  l.mixpaint) {

                        var s = l.mixpaint.mixPave.getUniqueRegion();
                        g.MaterialApi.editScale(s.pattern.patternUnits[0].materials[0], t), s.dirtyMaterial()
                    }
                o.entity.setFaceMaterialByTag(o.faceTag, l)
            }
    } else {

    var c, d = null   == =  (c = o.entity.defaultmaterialmap.get(o.faceTag))  ||  void 0   == =  c ? void 0 : c.material;
    if (d) {

        var u = d.clone();
        if (u  &&  u instanceof p.HSCore.Material.MaterialData) {

            var f = (new HSPaveSDK.Material).setFrom({

                scaleX: u.tileSize_x / u.initTileSize_x,
                scaleY: u.tileSize_y / u.initTileSize_y
            });
        t.scaleX ? HSPaveSDK.MaterialApi.editScale(f, {

            lockRatio: t.lockRatio,
            scaleX: t.scaleX
        }) : t.scaleY  &&  HSPaveSDK.MaterialApi.editScale(f, {

        lockRatio: t.lockRatio,
        scaleY: t.scaleY
    }), u.tileSize_x = u.initTileSize_x * f.scaleX, u.tileSize_y = u.initTileSize_y * f.scaleY
}
o.entity.setMaterialData(o.faceTag, u)
}
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
this._content.dirtyGeometry(), this._content.dirtyChildModels(!0, !0, !0)
}
}, {

key: "_setMaterialPavingOption",
value: function(e, t) {

    var n, a = new g.PavingOptionApi,
    o = h(e);
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i = n.value;
            if (i.isFaceSupportPaintMaterial) {

                var r, l = null   == =  (r = i.entity.facematerialmap.get(i.faceTag))  ||  void 0   == =  r ? void 0 : r.material;
                if (l) {

                    var s = l.clone();
                    if (s  &&  s.mixpaint) {

                        var c = s.mixpaint.mixPave.getUniqueRegion();
                        a.setPavingOptionParams(c, t)
                    }
                i.entity.setFaceMaterialByTag(i.faceTag, s)
            }
    } else {

    var d, u = null   == =  (d = i.entity.defaultmaterialmap.get(i.faceTag))  ||  void 0   == =  d ? void 0 : d.material;
    if (u) {

        var f = u.clone();
        f  &&  f instanceof p.HSCore.Material.MaterialData  &&  (t.rotation  ||  0   == =  t.rotation ? f.rotation = t.rotation : t.sliderOffsetX  ||  0   == =  t.sliderOffsetX ? p.HSCore.Util.NCParametricModelMaterial.isOldVersionByFaceTag(i.entity, i.faceTag) ? f.offsetX = -t.sliderOffsetX : f.offsetX = t.sliderOffsetX : (t.sliderOffsetY  ||  0   == =  t.sliderOffsetY)  &&  (f.offsetY = t.sliderOffsetY)), i.entity.setMaterialData(i.faceTag, f)
    }
}
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
this._content.dirtyGeometry(), this._content.dirtyClipGeometry(), this._content.dirtyChildModels(!0, !0, !0)
}
}, {

key: "onUndo",
value: function() {

    C(t, "onUndo", this, 3)([]), this._contentUpdate()
}
}, {

key: "onRedo",
value: function() {

    C(t, "onRedo", this, 3)([]), this._contentUpdate()
}
}, {

key: "_contentUpdate",
value: function() {

    ["onElevationValueChangeEnd", "onDistanceToWallValueChangeEnd", "onBasicPropertyReset"].includes(this._receiveMsg) ? this._content.initBySize() : (this._content.constructBrep(), this._content.dirtyChildModels(!0))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_getNodeById",
value: function(e) {

    var t, n = function(a) {

        var o, i = h(a);
        try {

            for (i.s(); !(o = i.n()).done;) {

                var r = o.value;
                if (t) return;
                if (r.eId  &&  r.eId   == =  e) return void(t = r);
                r.children  &&  Array.isArray(r.children)  &&  r.children.length > 0  &&  n(r.children)
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
},
a = this._content.parameters.propertytree;
return n(null  ==  a ? void 0 : a.children), t
}
}, {

key: "_resetMaterial",
value: function(e) {

    this._resetMaterialPosition(e), this._resetMaterialScale(e)
}
}, {

key: "_resetMaterialPosition",
value: function(e) {

    var t, n = new g.PavingOptionApi,
    a = {

        rotation: 0,
        sliderOffsetX: 0,
        sliderOffsetY: 0
    },
o = h(e);
try {

    for (o.s(); !(t = o.n()).done;) {

        var i = t.value;
        if (i.isFaceSupportPaintMaterial) {

            var r, l = null   == =  (r = i.entity.facematerialmap.get(i.faceTag))  ||  void 0   == =  r ? void 0 : r.material;
            if (l) {

                var s = l.clone();
                if (s  &&  s.mixpaint) {

                    var c = s.mixpaint.mixPave.getUniqueRegion();
                    n.setPavingOptionParams(c, a)
                }
            i.entity.setFaceMaterialByTag(i.faceTag, s)
        }
} else {

var d, u = null   == =  (d = i.entity.defaultmaterialmap.get(i.faceTag))  ||  void 0   == =  d ? void 0 : d.material;
if (u) {

    var f = u.clone();
    f  &&  f instanceof p.HSCore.Material.MaterialData  &&  (f.rotation = 0, f.offsetX = 0, f.offsetY = 0), i.entity.setMaterialData(i.faceTag, f)
}
}
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
this._content.dirtyGeometry(), this._content.dirtyChildModels(!0)
}
}, {

key: "_resetMaterialScale",
value: function(e) {

    var t, n = {

        scaleX: 1,
        scaleY: 1
    },
a = h(e);
try {

    for (a.s(); !(t = a.n()).done;) {

        var o = t.value;
        if (o.isFaceSupportPaintMaterial) {

            var i, r = null   == =  (i = o.entity.facematerialmap.get(o.faceTag))  ||  void 0   == =  i ? void 0 : i.material;
            if (r) {

                var l = r.clone();
                if (l  &&  l.mixpaint) {

                    var s = l.mixpaint.mixPave.getUniqueRegion();
                    g.MaterialApi.editScale(s.pattern.patternUnits[0].materials[0], n), s.dirtyMaterial()
                }
            o.entity.setFaceMaterialByTag(o.faceTag, l)
        }
} else {

var c, d = null   == =  (c = o.entity.defaultmaterialmap.get(o.faceTag))  ||  void 0   == =  c ? void 0 : c.material;
if (d) {

    var u = d.clone();
    if (u  &&  u instanceof p.HSCore.Material.MaterialData) {

        var f = (new HSPaveSDK.Material).setFrom({

            scaleX: u.tileSize_x / u.initTileSize_x,
            scaleY: u.tileSize_y / u.initTileSize_y
        });
    HSPaveSDK.MaterialApi.editScale(f, {

        lockRatio: !1,
        scaleX: n.scaleX,
        scaleY: n.scaleY
    }), u.tileSize_x = u.initTileSize_x * f.scaleX, u.tileSize_y = u.initTileSize_y * f.scaleY
}
o.entity.setMaterialData(o.faceTag, u)
}
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
this._content.dirtyGeometry(), this._content.dirtyChildModels(!0)
}
}, {

key: "getNCustomizedBackgroundWallByHost",
value: function(e) {

    var t, n, a = p.HSCore.Util.Content.getHostedFace(this._content),
    o = p.HSCore.Doc.getDocManager().geometryManager.getFaceGeomInfo(a),
    i = null   == =  (t = f.Plane.makePlaneByPoints(o.faceInfo.geometry[0].outer))  ||  void 0   == =  t ? void 0 : t.getNorm();
    return e.getUniqueParent().forEachContent((function(e) {

        if (e instanceof p.HSCore.Model.NCustomizedBackgroundWall) {

            var t = e.breps[0].getFaces()[0].getSurface().getNorm();
            i  &&  t.equals(i)  &&  (n = e)
        }
})), n
}
}, {

key: "getDefaultDistanceToWall",
value: function() {

    var e = 0,
    t = this._content.getHost();
    if (!t) return e;
    var n = p.HSCore.Util.Content.getHostedFace(this._content);
    (!n  ||  n instanceof p.HSCore.Model.Floor  ||  n instanceof p.HSCore.Model.Ceiling)  &&  (e = 0);
    var a = this._content.parameters.targetFaceInfo.targetFaceId,
    o = this.getNCustomizedBackgroundWallByHost(t);
    return e = o  &&  a ? o.sketch.getExtrusionValue(a) : 0
}
}, {

key: "getCategory",
value: function() {

    return this._content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall ? HSFPConstants.LogGroupTypes.ParametricBackgroundWall : HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    return this._content instanceof p.HSCore.Model.NCustomizedParametricBackgroundWall ? "编辑参数化背景墙" : "编辑参数化背景墙单元"
}
}], [{

key: "parseReceiveMsgsAsync",
value: (n = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (!Array.isArray(t)) {

            e.next = 3;
            break
        }
    if (0  ! ==   t.length) {

        e.next = 2;
        break
    }
return e.abrupt("return");
case 2:
if (n = JSON.parse(t[0]), a = n.msg, i = n.param, "onValueChange"  ! ==   a) {

    e.next = 3;
    break
}
if ("MATERIIAL"  ! ==   i.node.type) {

    e.next = 3;
    break
}
return e.next = 3, HSApp.App.getApp().catalogManager.getProductBySeekId(i.newValue);
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n
}(p.HSCore.Transaction.Common.StateRequest)
}
