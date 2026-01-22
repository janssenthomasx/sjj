/**
 * Module: module_257546
 * Original ID: 257546
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(518193),
p = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._content = e,
        i._newContentMeta = n,
        i.oldContent = e,
        i.depMates = a.depMates,
        (e.instanceOf(p.HSConstants.ModelClass.ParametricOpening)  ||  e.instanceOf(p.HSConstants.ModelClass.NgOpening)  &&  !p.HSCore.Util.Content.isSlabOpening(e))  &&  (i._scale = {

            XScale: i._newContentMeta.XLength ? i.oldContent.XLength * i.oldContent.XScale / i._newContentMeta.XLength : 1,
            YScale: 1,
            ZScale: i._newContentMeta.ZLength ? i.oldContent.ZLength * i.oldContent.ZScale / i._newContentMeta.ZLength : 1
        }),
    i._position = a.position  ||  {

        x: e.x,
        y: e.y,
        z: e.z
    },
i._rotation = a.rotation  ||  e.rotation,
i.isSmartReplace = a.isSmartReplace,
i.metaById = a.metaById,
i.autoBuild = a.autoBuild,
i._removedSoftCloth = [],
i._host = e.getHost(),
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this._content,
            a = this._newContentMeta,
            o = this._position,
            i = this._rotation,
            r = this._scale;
            n.forEachContent((function(t) {

                !t.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)  &&  t instanceof p.HSCore.Model.SoftCloth  &&  (e.append(e.mgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [t])), e._removedSoftCloth.push(t))
            })), n instanceof p.HSCore.Model.NCustomizedStructure ? this.append(this.mgr.createRequest(HSFPConstants.RequestType.DeleteStructure, [n])) : n instanceof p.HSCore.Model.NCustomizedBeam ? this.append(this.mgr.createRequest(HSFPConstants.RequestType.DeleteBeam, [n])) : this.append(this.mgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [n]));
        var c = this.metaById,
        u = {
        };
    a.productType   == =  HSCatalog.ProductTypeEnum.Model  &&  a.contentType  &&  a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening) ? u = {

        oldOpening: p.HSCore.Util.Content.isOpening(n) ? n : void 0,
        autoBuild: this.autoBuild
    } : n instanceof p.HSCore.Model.NCPBackgroundWallBase ? u = {

    distanceToWall: p.HSCore.Util.NCustomizedParametricModel.getDistanceToWall(n)
} : n instanceof p.HSCore.Model.ParametricContentBase ? u = {

isReplace: !0
} : n instanceof p.HSCore.Model.NCustomizedParametricStairs  &&  (u = this._getUpdateNCustomizedParametricStairs());
var d = c ? {

    metaById: c
} : void 0;
p.HSCore.Util.Content.isParametricOpening(a)  &&  (d = {

    depMates: this.depMates
}), this.append(this.mgr.createRequest(HSFPConstants.RequestType.AddProduct, [a, o, i, r, this._host, void 0, d, u])), this.oldContentInfo = this._getOldContentInfo();
var g, f, m, h, y;
this.oldContent.host;
if (this.newEntity = (g = t, f = "onCommit", m = this, h = 3, y = (0, s.default)((0, l.default)(1 & h ? g.prototype : g), f, m), 2 & h  &&  "function"  ==  typeof y ? function(e) {

    return y.apply(m, e)
} : y)([]), this.isSmartReplace)
if (this.oldContentInfo.host instanceof p.HSCore.Model.NCustomizedParametricRoof  &&  (this.newEntity.instanceOf(p.HSConstants.ModelClass.ParametricOpening)  ||  this.newEntity.instanceOf(p.HSConstants.ModelClass.NgOpening))) this._replaceRoofOpening();
else {

    if (this.newEntity.instanceOf(p.HSConstants.ModelClass.ParametricOpening)) this._updateNewParametricOpening();
    else if (this.newEntity.instanceOf(p.HSConstants.ModelClass.NCustomizedParametricBackgroundWall)  ||  this.newEntity.instanceOf(p.HSConstants.ModelClass.NCPBackgroundWallUnit)) {

        var v = this.oldContent.parameters.isAutoFit,
        C = v ? this.oldContent.parameters.targetFaceInfo : this.oldContent.getTargetFaceInfoBySize(this.oldContent.parameters.targetFaceInfo),
        _ = this.oldContent.isScalable;
        this.newEntity.parameters.targetFaceInfo = {

            outer: null  ==  C ? void 0 : C.outer,
            newOuter: v  ||  null  ==  C ? void 0 : C.newOuter,
            targetFaceId: null  ==  C ? void 0 : C.targetFaceId,
            holes: null  ==  C ? void 0 : C.holes,
            D: v  ||  null  ==  C ? void 0 : C.D
        }, this.newEntity.isScalable = _, this.newEntity.parameters.isAutoFit = v
} else this.newEntity instanceof p.HSCore.Model.ParametricContentBase ? this.newEntity.sizeInfo = this.oldContentInfo.sizeInfo : (this._updateNewContentPosition(), this._restoreAttachProperty());
(this.newEntity instanceof p.HSCore.Model.ParametricDoor  ||  this.newEntity instanceof p.HSCore.Model.Door)  &&  (this.newEntity.swing = this.oldContentInfo.swing)
}
return this.newEntity instanceof p.HSCore.Model.Opening  &&  this.newEntity.build(), this.newEntity
}
}, {

key: "getRemovedSoftCloth",
value: function() {

    return this._removedSoftCloth
}
}, {

key: "_getUpdateNCustomizedParametricStairs",
value: function() {

    return {

        length: this._getPropertyValue(this._content, "length"),
        width: this._getPropertyValue(this._content, "width"),
        height: this._getPropertyValue(this._content, "height")
    }
}
}, {

key: "_getPropertyValue",
value: function(e, t) {

    var n = e.getPropertyMap();
    if (n) {

        var a = n.get(t);
        return a  &&  a.value
    }
}
}, {

key: "_replaceRoofOpening",
value: function() {

    if (this.oldContentInfo.host instanceof p.HSCore.Model.NCustomizedParametricRoof) {

        var e = this.oldContentInfo.host,
        t = {

            x: this.oldContentInfo.position.x,
            y: this.oldContentInfo.position.y,
            z: this.oldContentInfo.position.z
        };
    this.oldContent instanceof p.HSCore.Model.Opening  &&  this.newEntity instanceof p.HSCore.Model.ParametricOpening  &&  (t.z = this.oldContentInfo.position.z + this.oldContentInfo.size.ZSize / 2), p.HSCore.Util.Opening.setWindowSillOff(this.newEntity), this.newEntity.setRoofHost(e, this.oldContent.getHostRoofFaceId()), this.newEntity.updateRotationAndPosOnRoof(this.newEntity.getHost(), this.newEntity.getHostRoofFaceId(), t), this._extendOpeningProperty(), this.newEntity.build(), e.dirtyClipGeometry(), e.dirtyFaceMaterials()
}
}
}, {

key: "_extendOpeningProperty",
value: function() {

    var e = this;
    if (this.newEntity instanceof p.HSCore.Model.ParametricOpening) {

        var t = {
        };
    this.oldContentInfo.storeProperty ? this.oldContentInfo.storeProperty.forEach((function(n, a) {

        if (!a.includes("#")  &&  "d"  ! ==   a) {

            if (e.oldContent.metaInfo.dependentMetaDates.find((function(e) {

                return e.id   == =  n
            }))) return;
        t[a] = n
    }
})) : (t[p.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth] = 1e3 * this.oldContentInfo.size.XSize, t[p.HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowHeight] = 1e3 * this.oldContentInfo.size.ZSize, this.newEntity.rotation = this.oldContentInfo.rotation + 180), this.newEntity.setParams(t)
} else this._restoreAttachProperty()
}
}, {

key: "_updateNewParametricOpening",
value: function() {

    this.newEntity.x = this.oldContentInfo.position.x, this.newEntity.y = this.oldContentInfo.position.y, this.newEntity.z = this.oldContentInfo.position.z, new p.HSCore.Util.OpeningSnapHelper(this.newEntity, void 0, !0).snapToWall(), this.newEntity.rotation = this.oldContentInfo.rotation, this._extendOpeningProperty(), this.newEntity.build()
}
}, {

key: "_getOldContentInfo",
value: function() {

    var e = {
    };
if (e.position = {

    x: this.oldContent.x,
    y: this.oldContent.y,
    z: this.oldContent.z
}, e.size = {

XSize: this.oldContent.XSize,
YSize: this.oldContent.YSize,
ZSize: this.oldContent.ZSize
}, e.rotationObj = {

XRotation: this.oldContent.XRotation,
YRotation: this.oldContent.YRotation,
ZRotation: this.oldContent.ZRotation
}, this.oldContent.instanceOf(p.HSConstants.ModelClass.NgCornerWindow)  &&  this.oldContent.parameters ? (e.width = this.oldContent.parameters.sideB, e.height = this.oldContent.parameters.height) : (e.width = this.oldContent.XSize, e.height = this.oldContent.ZSize), e.rotation = this.oldContent.rotation, e.host = this.oldContent.getHost(), e.parent = this.oldContent.getUniqueParent(), this.oldContent.instanceOf(p.HSConstants.ModelClass.NgOpening)) {

var t = {

    isDoorStoneMaterialEnabled: this.oldContent.isDoorStoneMaterialEnabled(),
    doorstoneMaterial: this.oldContent.getBottomFaceMaterial()
};
e.doorstoneMaterialInfo = t
}
if (this.oldContent.instanceOf(p.HSConstants.ModelClass.ParametricOpening)  &&  (e._wallParam = this.oldContent._wallParam, e.relatedWalls = this.oldContent.relatedWalls, e.storeProperty = this.oldContent.storeProperty), this.oldContent instanceof p.HSCore.Model.NCustomizedParametricModel) {

    var n = this.oldContent,
    a = n.XSize,
    o = n.YSize,
    i = n.ZSize;
    e.sizeInfo = {

        W: 1e3 * a,
        D: 1e3 * o,
        H: 1e3 * i
    }
}
return (this.oldContent.instanceOf(p.HSConstants.ModelClass.NgDoor)  ||  this.oldContent.instanceOf(p.HSConstants.ModelClass.ParametricDoor))  &&  (e.swing = this.oldContent.swing), e
}
}, {

key: "_restoreAttachProperty",
value: function() {

    var e = this.oldContentInfo.doorstoneMaterialInfo;
    e  &&  this.newEntity.instanceOf(p.HSConstants.ModelClass.NgOpening)  &&  (e.doorstoneMaterial  &&  this.newEntity.setBottomFaceMaterial(e.doorstoneMaterial), this.newEntity.setDoorStoneMaterialStatus(e.isDoorStoneMaterialEnabled))
}
}, {

key: "_initNewContentSizeAndPosition",
value: function(e) {

    if (e  &&  this.oldContentInfo  &&  (this.oldContent.instanceOf(p.HSConstants.ModelClass.NgOpening)  ||  this.oldContent.instanceOf(p.HSConstants.ModelClass.NgPOrdinaryWindow)  ||  this.oldContent.instanceOf(p.HSConstants.ModelClass.NgBayWindow))  &&  (e.instanceOf(p.HSConstants.ModelClass.NgOpening)  ||  e.instanceOf(p.HSConstants.ModelClass.NgPOrdinaryWindow)  ||  e.instanceOf(p.HSConstants.ModelClass.NgBayWindow))) {

        var t = this.oldContentInfo.position;
        if (t  &&  (e.x = t.x, e.y = t.y, e.z = t.z), e.instanceOf(p.HSConstants.ModelClass.NgCornerWindow)) {

            if (e.parameters) {

                var n = _.cloneDeep(e.parameters);
                e.parameters.sideB = this.oldContentInfo.width, e.parameters.height = this.oldContentInfo.height, e.parameters.elevation = t.z, e.parameters = n
            }
    } else e.resize  &&  e.resize(this.oldContentInfo.width, e.YSize, this.oldContentInfo.height)
}
}
}, {

key: "_updateNewContentPosition",
value: function() {

    var e = this.newEntity,
    t = p.HSCore.Util.Room.getRoomContentIn(this.newEntity);
    this._initNewContentSizeAndPosition(e), this.oldContentInfo.parent  &&  e.replaceParent(this.oldContentInfo.parent), this._setHost(e, t), this._updateElevation(e, t), this._doSnapping(e)
}
}, {

key: "_setHost",
value: function(e, t) {

    var n, a = this.oldContentInfo.host,
    o = a instanceof p.HSCore.Model.Face  &&  (null  ==  a  ||  null   == =  (n = a.getMaster)  ||  void 0   == =  n ? void 0 : n.call(a))  ||  a;
    if (o instanceof p.HSCore.Model.Wall)
    if ((this._getDefAutoFit(e)  ||  e.instanceOf(p.HSConstants.ModelClass.NgOpening))  &&  p.HSCore.Util.Content.autoFitToWall(o, e), e.assignTo(a), e.refreshBoundInternal(), e.instanceOf(p.HSConstants.ModelClass.NgOpening)) e.z = this.oldContentInfo.position.z, this.oldContentInfo.storeProperty ? e.rotation = this.oldContentInfo.rotation + 180 : e.rotation = this.oldContentInfo.rotation;
    else {

        var i = this._getMinMoveVecToWall(e, o);
        e.x  +=  i.x, e.y  +=  i.y
    }
else e.assignTo(a  ||  t)
}
}, {

key: "_updateElevation",
value: function(e, t) {

    var n = this.oldContentInfo.position;
    if (e.z = n.z, !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  !e.contentType.isTypeOf("curtain")  &&  500  ! ==   e.zIndex  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_ForceKeepZAxis)) {

        var a = e.ZSize + e.z;
        t  &&  a > t.ceilingHeight3d ? e.z = t.ceilingHeight3d - e.ZSize : e.z < 0  &&  (e.z = 0)
    } else {

    var o = this.oldContentInfo.size;
    e.z = n.z + o.ZSize - e.ZSize
}
}
}, {

key: "_doSnapping",
value: function(e) {

    var t;
    if (!(e instanceof p.HSCore.Model.Opening  ||  null   == =  (t = u.HSApp.Snapping)  ||  void 0   == =  t)  &&  t.Helper) {

        var n = new u.HSApp.Snapping.Helper(e),
        a = this._getSnappingStrategies(n, e);
        n.strategies = a, n.doSnapping({

            snapOffset: .1,
            autoFitEnable: this._getDefAutoFit(e)
        })
}
}
}, {

key: "_getMinMoveVecToWall",
value: function(e, t) {

    var n, a, o = function(e) {

        var n = p.HSCore.Util.Math.getClosestSegmentPoint(e, t.from, t.to);
        return new p.HSCore.Util.Math.Vec2(n.x - e.x, n.y - e.y)
    },
i = o(e);
if (p.HSCore.Util.Math.isZero(i.magnitude())) return {

    x: 0,
    y: 0
};
e.outline.forEach((function(e) {

    var t = o(e),
    r = p.HSCore.Util.Math.Vec2.dot(t, i);
    n ? r < a  &&  (a = r, n = t) : (a = Number.MAX_VALUE, n = t)
}));
var r = i.normalize().scale(t.width / 2);
return n.subtract(r)
}
}, {

key: "_getDefAutoFit",
value: function(e) {

    if (e.instanceOf(p.HSConstants.ModelClass.NgCustomizedModel)) return !0;
    var t = e.contentType;
    return t  &&  t.isTypeOf(HSCatalog.ContentTypeEnum.ext_AutoRotate)
}
}, {

key: "_getSnappingStrategies",
value: function(e, t) {

    var n = {
    };
return u.HSApp.Snapping.getContentSnappingStrategies(t, "2d").map((function(a) {

    var o = n[a.ClassName] ? n[a.ClassName].doSnappingCallback : void 0,
    i = n[a.ClassName] ? n[a.ClassName].vialidatorCallback : void 0;
    return new a(t, e, o, i)
}))
}
}, {

key: "getDescription",
value: function() {

    return "替换物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSCore.Transaction.Common.CompositeRequest)
}
