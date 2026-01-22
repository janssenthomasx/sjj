/**
 * Module: XScale
 * Original ID: 939955
 * Exports: XScale, YScale, ZScale, ZRotation, XRotation, YRotation, Class
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(416996)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
u = a(n(474653)),
p = a(n(690294)),
d = n(635589);
n(937011);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e, n, a, o, i, r, s, c, u) {

    var p;
    (0, l.default)(this, t), (p = m(this, t))._meta = e;
    var g = d.HSCore.Doc.getDocManager().activeDocument;
    p._layer = c  ||  g.scene.activeLayer;
    var f = e  &&  e.defaultHeight  ||  0,
    h = e  &&  e.contentType;
    return d.HSCore.Util.Math.nearlyEquals(0, f)  &&  h  &&  (h.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ventilation) ? f = d.HSConstants.Constants.DEFAULT_VENTILATION_Z : h.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (f = p._layer.height - e.ZLength)), p._position = n  ||  {

        x: 0,
        y: 0,
        z: f  ||  0
    }, p._rotation = a  ||  0, p._host = i, p._scale = o, p._flip = r  ||  0, p._materialMap = s  ||  new Map, p._addedContentData = {
}, p._extraData = u, p
}
return (0, p.default)(t, e), (0, s.default)(t, [{

        key: "onCommit",
        value: function() {

            return this.createContent()
        }
}, {

key: "createContent",
value: function() {

    var e = this._meta,
    t = new(this._getContentClass(this._meta));
    t.initByMeta(e), e  &&  e.contentType  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BackgroundWallUnit) ? (log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).time("add customized parametric background"), log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).time("add customized parametric background total time"), this.initBackgroundWallAsync(t, e).then((function() {

        log.logger(HSFPConstants.LogGroupTypes.ParametricBackgroundWall).timeEnd("add customized parametric background", !0)
    }))) : e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ParametricCurtain, HSCatalog.ContentTypeEnum.ParametricBathroomCabinet]) ? this.initParametricContentAsync(t, e) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling) ? this.initParametricCeilingAsync(t, e) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMRoof) ? this.initParametricRoofAsync(t, e) : (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStep))  &&  this.initParametricStairAsync(t, e));
var n = this._layer;
if (this._materialMap.size > 0) {

    var a, o = g(this._materialMap);
    try {

        for (o.s(); !(a = o.n()).done;) {

            var i = (0, r.default)(a.value, 2),
            l = i[0],
            s = i[1];
            t.setMaterial(l, s)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
} else t.setDefaultMaterial();
t.x = this._position.x, t.y = this._position.y, this._scale  &&  (t instanceof d.HSCore.Model.Opening  &&  t.supportPM() ? (t.XLength  *=  this._scale.XScale, t.YLength  *=  this._scale.YScale, t.ZLength  *=  this._scale.ZScale, t.updateByPM()) : (t.XScale = this._scale.XScale, t.YScale = this._scale.YScale, t.ZScale = this._scale.ZScale)), this._flip  &&  (t.flip = this._flip), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening)  &&  !e.content.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMRoof)  ||  (t.z = this._position.z), e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (t.z = .08), "number"  ==  typeof this._rotation ? t.ZRotation = this._rotation : (t.XRotation = this._rotation.x, t.YRotation = this._rotation.y, t.ZRotation = this._rotation.z);
var c = n,
u = this._spec = {

    content: t,
    host: this._host,
    parent: c
};
return d.HSCore.Util.Content.addContent(u), t.instanceOf(d.HSConstants.ModelClass.NgObstacle)  &&  (t.setHeight(n.height), t.initialZLength = n.height), t.Class   == =  d.HSConstants.ModelClass.NgCustomizedModel  &&  d.HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(t), t instanceof d.HSCore.Model.NCustomizedStructure  &&  (t.syncLayerHeight(), t.isWallPart() ? t.parent.roomBuilder.build() : t.refreshFaces(), t.dirtyGeometry()), this.content = t, t
}
}, {

key: "initBackgroundWallAsync",
value: (h = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.preFetchDependentMeta(n);
            case 1:
            return e.next = 2, HSApp.Util.ParametricModelHelper.getInstance().preFetchDefaultMolding();
            case 2:
            i = t.parameters.targetFaceInfo, t.initBackgroundWallDocument(i), t.parameters.targetFaceInfo = t.getTargetFaceInfoBySize(i), this._extraData  &&  void 0  ! ==   this._extraData.distanceToWall  &&  (r = d.HSCore.Util.NCustomizedParametricModel.getPosByDistanceToWall(t, this._extraData.distanceToWall))  &&  (t.x = r.x, t.y = r.y, t.z = r.z), null   == =  (a = HSApp.App.getApp().signalPropertyBarRefresh)  ||  void 0   == =  a  ||  a.dispatch();
            case 3:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t) {

return h.apply(this, arguments)
})
}, {

key: "initParametricCeilingAsync",
value: (f = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return (a = n.userFreeData.parametricMeta)  ||  (a = JSON.stringify(n.userFreeData)), i = JSON.parse(JSON.parse(a).doc), e.next = 1, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(i);
            case 1:
            return e.next = 2, HSApp.Util.ParametricModelHelper.getInstance().preFetchDefaultMolding();
            case 2:
            t.initCeiling();
            case 3:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, t) {

return f.apply(this, arguments)
})
}, {

key: "initParametricRoofAsync",
value: (u = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return (l = n.userFreeData.parametricMeta)  ||  (l = JSON.stringify(n.userFreeData)), s = JSON.parse(JSON.parse(l).doc), e.next = 1, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(s);
            case 1:
            t.initRoof(null   == =  (a = this._extraData)  ||  void 0   == =  a ? void 0 : a.pmPolygon, void 0, {

                roomHeight: null   == =  (i = this._extraData)  ||  void 0   == =  i ? void 0 : i.roomHeight,
                linkWallIds: null   == =  (r = this._extraData)  ||  void 0   == =  r ? void 0 : r.linkWallIds
            });
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function(e, t) {

return u.apply(this, arguments)
})
}, {

key: "initParametricStairAsync",
value: (c = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return (a = n.userFreeData.parametricMeta)  ||  (a = JSON.stringify(n.userFreeData)), i = JSON.parse(JSON.parse(a).doc), e.next = 1, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(i);
            case 1:
            t.initStairs(), this._extraData  &&  t.setParamsToStairs(this._extraData);
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t) {

return c.apply(this, arguments)
})
}, {

key: "initParametricContentAsync",
value: (a = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s, c, u, p, g;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.preFetchDependentMeta(n);
            case 1:
            return e.next = 2, HSApp.Util.ParametricModelHelper.getInstance().preFetchDefaultMolding();
            case 2:
            i = t.sizeInfo, t.initParametricContentDocument(i), t.isScalable = !0, this._extraData  &&  this._extraData.isReplace  &&  (s = this._host instanceof d.HSCore.Model.Face  &&  (null   == =  (r = this._host)  ||  void 0   == =  r  ||  null   == =  (l = r.getMaster)  ||  void 0   == =  l ? void 0 : l.call(r))  ||  this._host) instanceof d.HSCore.Model.Wall  &&  (c = new d.HSCore.Model.ParametricModelDecorator(t).getMinMoveVecToWall(s), t.x  +=  c.x, t.y  +=  c.y, u = new HSApp.Snapping.Helper(t), p = function(e, t) {

                var n = {
                };
            return HSApp.Snapping.getContentSnappingStrategies(t, "2d").map((function(a) {

                var o = n[a.ClassName] ? n[a.ClassName].doSnappingCallback : void 0,
                i = n[a.ClassName] ? n[a.ClassName].vialidatorCallback : void 0;
                return new a(t, e, o, i)
            }))
    }, g = p(u, t), u.strategies = g, u.doSnapping({

    snapOffset: .1,
    autoFitEnable: !1
})), null   == =  (a = HSApp.App.getApp().signalPropertyBarRefresh)  ||  void 0   == =  a  ||  a.dispatch();
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return a.apply(this, arguments)
})
}, {

key: "preFetchDependentMeta",
value: (n = (0, i.default)(o.default.mark((function e(t) {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t  &&  t.seekId) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return e.next = 2, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(t.seekId);
        case 2:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "onUndo",
value: function() {

    var e = this._getContentSpec();
    this.content instanceof d.HSCore.Model.Content  &&  d.HSCore.Util.Transaction.saveEntityToData(this.content, this._addedContentData), d.HSCore.Util.Content.removeContent(this._spec.content), this._spec = e
}
}, {

key: "onRedo",
value: function() {

    var e = this._getContentSpec();
    this.content instanceof d.HSCore.Model.Content  &&  d.HSCore.Util.Transaction.restoreEntityFromData(this.content, this._addedContentData), d.HSCore.Util.Content.addContent(this._spec), this._spec = e
}
}, {

key: "_getContentSpec",
value: function() {

    var e = HSApp.App.getApp().floorplan,
    t = this.content.getUniqueParent()  ||  e.scene.activeLayer;
    return {

        content: this.content,
        host: this.content.getHost(),
        parent: t
    }
}
}, {

key: "_getContentClass",
value: function(e) {

    var n = d.HSConstants.ModelClass.NgContent;
    return t._CONTENT_CLASSNAME_BY_CONTENT_TYPE.some((function(t) {

        var a = t[0];
        return !!e.contentType.isTypeOf(a)  &&  (n = t[1], !0)
    })), n   == =  d.HSConstants.ModelClass.NgCurtain  &&  (e.components.some((function(e) {

    return Object.values(d.HSCore.Model.CurtainComponentEnum).some((function(t) {

        return e.includes(t)
    }))
}))  ||  (n = d.HSConstants.ModelClass.NgContent)), n   == =  d.HSConstants.ModelClass.NgBeam  &&  (e.webCADDocument  ||  e.customizedProductUrl  ||  e.parameters  ||  (n = d.HSConstants.ModelClass.NgContent)), e.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  &&  (n = d.HSConstants.ModelClass.NgPAssembly), d.HSCore.Model.Entity.getClass(n)
}
}, {

key: "getComposeSpec",
value: function() {

    return [this._meta, this._position, this._rotation, this._scale, this._host, this._flip]
}
}]);
var n, a, c, u, f, h
}(d.HSCore.Transaction.Request))._CONTENT_CLASSNAME_BY_CONTENT_TYPE = [
[HSCatalog.ContentTypeEnum.AdjustableArchWallOpening,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.AdjustableArchWallNiche,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.WallOpening,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.SlabOpening,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.WallNiche,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.SlabNiche,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.AirConditionHoleOpening,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.Door,
    d.HSConstants.ModelClass.NgDoor],
[HSCatalog.ContentTypeEnum.ArchWallOpening,
    d.HSConstants.ModelClass.NgDoor],
[HSCatalog.ContentTypeEnum.RoundWallNiche,
    d.HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.Window,
    d.HSConstants.ModelClass.NgWindow],
[HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedCeiling,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedPMCeiling,
    d.HSConstants.ModelClass.NCustomizedParametricCeiling],
[HSCatalog.ContentTypeEnum.ext_SoftCloth,
    d.HSConstants.ModelClass.NgSoftCloth],
[HSCatalog.ContentTypeEnum.SmartCustomizedCeiling,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling,
    d.HSConstants.ModelClass.NCustomizedParametricCeiling],
[HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall,
    d.HSConstants.ModelClass.NCustomizedParametricBackgroundWall],
[HSCatalog.ContentTypeEnum.BackgroundWallUnit,
    d.HSConstants.ModelClass.NCPBackgroundWallUnit],
[HSCatalog.ContentTypeEnum.ParametricCurtain,
    d.HSConstants.ModelClass.ParametricCurtain],
[HSCatalog.ContentTypeEnum.ParametricBathroomCabinet,
    d.HSConstants.ModelClass.ParametricBathroomCabinet],
[HSCatalog.ContentTypeEnum.Beam,
    d.HSConstants.ModelClass.NgBeam],
[HSCatalog.ContentTypeEnum.ColumnDiyRound,
    d.HSConstants.ModelClass.NCustomizedCircleColumn],
[HSCatalog.ContentTypeEnum.ColumnDiySquare,
    d.HSConstants.ModelClass.NCustomizedSquareColumn],
[HSCatalog.ContentTypeEnum.Flue,
    d.HSConstants.ModelClass.NCustomizedFlue],
[HSCatalog.ContentTypeEnum.Riser,
    d.HSConstants.ModelClass.NCustomizedRiser],
[HSCatalog.ContentTypeEnum.CustomizedPlatform,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFixedFurniture,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFloor,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFurniture,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedWainscot,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedBackgroundModel,
    d.HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.Curtain,
    d.HSConstants.ModelClass.NgCurtain],
[HSCatalog.ContentTypeEnum.SewerPipeRound,
    d.HSConstants.ModelClass.NgSewerPipe],
[HSCatalog.ContentTypeEnum.SewerPipeSquare,
    d.HSConstants.ModelClass.NgSewerPipe],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedBackgroundWall,
    d.HSConstants.ModelClass.CustomizedBackgroundWall],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel,
    d.HSConstants.ModelClass.CustomizedCeilingModel],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedPlatform,
    d.HSConstants.ModelClass.CustomizedPlatform],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMBackgroundWall,
    d.HSConstants.ModelClass.NCustomizedBackgroundWall],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMCeilingModel,
    d.HSConstants.ModelClass.NCustomizedCeilingModel],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMPlatform,
    d.HSConstants.ModelClass.NCustomizedPlatform],
[HSCatalog.ContentTypeEnum.SmartCustomizedPMRoof,
    d.HSConstants.ModelClass.NCustomizedParametricRoof],
[HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs,
    d.HSConstants.ModelClass.NCustomizedParametricStairs],
[HSCatalog.ContentTypeEnum.SmartCustomizedPMStep,
    d.HSConstants.ModelClass.NCustomizedParametricStairs]
]
}
