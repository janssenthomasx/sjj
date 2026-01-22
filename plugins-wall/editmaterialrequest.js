/**
 * Module: EditMaterialRequest
 * Original ID: 130387
 * Exports: EditMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditMaterialRequest = void 0;
var a = i(n(797560)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(857121);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var v = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".req")),
y = HSApp.Util.Core.define("hsw.plugin.doorstone"),
A = t.EditMaterialRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t)).entity = void 0,
        a.faceType = void 0,
        a.options = void 0,
        a.PaintCmdMessageEnum = void 0,
        a.PaintService = void 0,
        a.signalTextureLoadSuccess = void 0,
        a._material = void 0,
        a._materialData = void 0,
        a._mixPaintData = void 0,
        a._linkMaterial = void 0,
        a.entity = e,
        a.faceType = n,
        a.options = i,
        a._material = d.HSCore.Material.Util.getEntityMaterial(a.entity, a.faceType),
        a.PaintCmdMessageEnum = HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum,
        a.PaintService = HSApp.PaintPluginHelper.Util.PaintService,
        a._materialData = a.PaintService.getNormalPaintData(e, {

            face: n
        }),
    a._mixPaintData = a.PaintService.getMixPaintData(e, {

        face: n
    }),
a.signalTextureLoadSuccess = i.signalTextureLoadSuccess,
a._linkMaterial = new Set([a._material]),
a.entity instanceof d.HSCore.Model.CustomizedModel  &&  HSApp.PaintPluginHelper.Util.MixPaintUtil.collectCustomizedModelGroupFaceIds(a.entity, [a.faceType]).forEach((function(e) {

    a._linkMaterial.add(a.entity.getFaceMaterial(e))
})),
a
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this.options.msg) {

                var e, n, i, a, o, r = this.options,
                l = r.msg,
                u = r.data;
                switch (l) {

                    case this.PaintCmdMessageEnum.material:
                    this.applyMaterial(u);
                    break;
                    case this.PaintCmdMessageEnum.rotation:
                    this.applyMaterialRotation(u);
                    break;
                    case this.PaintCmdMessageEnum.backgroundMaterial:
                    this.applySeamParams(u);
                    break;
                    case this.PaintCmdMessageEnum.editMaterial:
                    this.applyPictureMaterial(u);
                    break;
                    case this.PaintCmdMessageEnum.clearMaterial:
                    this.clearMaterial();
                    break;
                    case y.EditDoorStoneMessageEnum.resetDoorStone:
                    this.resetDoorStone(u);
                    break;
                    case this.PaintCmdMessageEnum.colorMode:
                    this.applyColorInfo({

                        colorMode: u
                    });
                break;
                case this.PaintCmdMessageEnum.blendColor:
                this.applyColorInfo(u);
                break;
                case this.PaintCmdMessageEnum.resetPavingPoint:
                case this.PaintCmdMessageEnum.offset:
                console.error("this.PaintCmdMessageEnum.resetPavingPoint invalid")
            }
        this.entity  &&  this.entity.dirtyMaterial(), this._linkMaterial.forEach((function(e) {

            return e.dirty()
        })), (e = t, n = "onCommit", i = this, a = 3, o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(i, e)
    } : o)([])
}
}
}, {

key: "isValidNewMaterial",
value: function(e) {

    return !(!e  ||  !e.seekId)  &&  (!this._materialData  ||  (e.textureURI  ! ==   this._materialData.textureURI  ||  (e.color  ! ==   this._materialData.color  ||  (!!this._mixPaintData  ||  e.seekId  ! ==   this._materialData.seekId))))
}
}, {

key: "firstLoadUpdateMaterial",
value: function(e, t, n) {

    if (void 0  ! ==   e  &&  void 0  ! ==   t  &&  void 0  ! ==   n) {

        var i, a;
        if (e instanceof d.HSCore.Model.Face) {

            var o = p.MathService.ins.getBoxFromPath(e.rawPath2d);
            i = o.max.x - o.min.x, a = o.max.y - o.min.y
        } else {

        var r = e.getUniqueParent();
        e instanceof d.HSCore.Model.Floor  ||  e instanceof d.HSCore.Model.Ceiling ? (i = r.bound.width, a = r.bound.height) : (i = r.length - r.width, a = r.height3d)
    }
if (void 0  ! ==   t.tileSize_x  &&  void 0  ! ==   t.tileSize_y) {

    var l = 1 * t.tileSize_x / t.tileSize_y,
    s = i,
    c = i / l,
    u = a,
    g = a * l;
    c > a  ||  c   == =  a ? (t.tileSize_x = s, t.tileSize_y = c) : (t.tileSize_x = g, t.tileSize_y = u)
}
}
}
}, {

key: "applyMaterial",
value: function(e) {

    if (e) {

        var t = d.HSCore.Material.Util.getMaterialData(e);
        this.isValidNewMaterial(t)  &&  (e  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.Paint)  &&  (this.entity.material.colorMode = d.HSCore.Material.ColorModeEnum.color), this._materialMeta = e, this._materialData = t, e  &&  e.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.Wallwrap)  &&  this.firstLoadUpdateMaterial(this.entity, t, this.faceType), t.textureURIDefault = t.textureURI, this.PaintService.normalPaint(this.entity, t, {

            face: this.faceType
        }), HSApp.App.getApp().signalContextualtoolRefresh.dispatch())
}
}
}, {

key: "applyMaterialRotation",
value: function(e) {

    this._materialData ? (this._materialData.rotation = e, this.PaintService.normalPaint(this.entity, this._materialData, {

        face: this.faceType
    })) : this._mixPaintData.paints[0].pavingOption  &&  (this._applyMaterialPavingRotation(e), this.PaintService.amendPaintData(this._mixPaintData), this.PaintService.mixPaint(this.entity, this._mixPaintData, {

    face: this.faceType
}))
}
}, {

key: "applySeamParams",
value: function(e) {

    this.PaintService.isMixPainted(this.entity, this.faceType) ? (this._mixPaintData.paints[0].material.seamColor = e.seamColor, this._mixPaintData.paints[0].material.seamWidth = e.seamWidth, this._mixPaintData.paints[0].material.textureURIClip = e.textureURIClip, this._mixPaintData.backgroundMaterial.seamColor = e.seamColor, this._mixPaintData.backgroundMaterial.seamWidth = e.seamWidth, this._mixPaintData.backgroundMaterial.textureURIClip = e.textureURIClip, this._mixPaintData.backgroundMaterial.textureURI = e.textureURI, this._mixPaintData.paints[0].material.textureURI = this._mixPaintData.backgroundMaterial.textureURI, this.PaintService.amendPaintData(this._mixPaintData), this.PaintService.mixPaint(this.entity, this._mixPaintData, {

        face: this.faceType
    })) : (this._materialData = h(h({
}, this._materialData), e), this.PaintService.normalPaint(this.entity, this._materialData, {

face: this.faceType
}))
}
}, {

key: "resetDoorStone",
value: function(e) {

    this._materialData = h(h({
    }, this._materialData), e), this.PaintService.normalPaint(this.entity, this._materialData, {

    face: this.faceType
})
}
}, {

key: "applyPictureMaterial",
value: function(e) {

    var t = this._material.getUniquePolygon();
    t  &&  (void 0  ! ==   e.tileSize_x  &&  (t.material.tileSize_x = e.tileSize_x), void 0  ! ==   e.tileSize_y  &&  (t.material.tileSize_y = e.tileSize_y), void 0  ! ==   e.flipX  &&  (t.material.flipX = e.flipX), void 0  ! ==   e.flipY  &&  (t.material.flipY = e.flipY), this._material.dirty())
}
}, {

key: "applyColorInfo",
value: function(e) {

    var t = !this._materialData  &&  this._material.mixpaint.polygons.length > 0 ? this._material.mixpaint.polygons[0].material : this._materialData;
    if (t) {

        e.colorMode  &&  (t.colorMode = e.colorMode), void 0  ! ==   e.blendColor  &&  (t.blendColor = e.blendColor);
        var n = this._material;
        n  ||  (n = d.HSCore.Paint.PaintsUtil.getMaterial(this.entity, this.faceType)), n  &&  n.set(t), this.entity.dirtyMaterial()
    }
}
}, {

key: "clearMaterial",
value: function() {

    var e = function(e) {

        return {

            contentType: new d.HSCatalog.ContentType(d.HSCatalog.ContentTypeEnum.Material),
            productType: d.HSCatalog.ProductTypeEnum.Material,
            id: e.id  ||  e.seekId  ||  "local",
            textureUrl: e.textureURI  ||  "",
            color: void 0   == =  e.color ? 16777215 : e.color,
            tileSize_x: e.tileSize_x  ||  e.tileSize  ||  1,
            tileSize_y: e.tileSize_y  ||  e.tileSize  ||  1,
            rotation: e.rotation  ||  0
        }
},
t = e(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL);
this.entity instanceof d.HSCore.Model.Floor  &&  "top"   == =  this.faceType ? (t = e(HSConstants.Constants.DEFAULT_FLOOR_MATERIAL), this.entity.getUniqueParent()   == =  d.HSCore.Util.Layer.getOutdoorLayer()  &&  (t = e(HSConstants.Constants.DEFAULT_OUTDOORFLOOR_MATERIAL))) : this.entity instanceof d.HSCore.Model.Ceiling  &&  "bottom"   == =  this.faceType  &&  (t = e(HSConstants.Constants.DEFAULT_CEILING_MATERIAL)), this.applyMaterial(t)
}
}, {

key: "_applyMaterialPavingRotation",
value: function(e) {

    var t = e;
    t  >=  360  &&  (t  -=  360), this._mixPaintData.paints[0].pavingOption = this._mixPaintData.paints[0].pavingOption.clone({

        rotation: t
    })
}
}, {

key: "_applyMaterialPavingOffset",
value: function(e) {

    switch (e.type) {

        case "right":
        case "left":
        this._mixPaintData.paints[0].pavingOption.point.x  -=  e.x;
        break;
        case "up":
        case "down":
        this._mixPaintData.paints[0].pavingOption.point.y  +=  e.y;
        break;
        case "sliderHor":
        this._mixPaintData.paints[0].pavingOption.point.x = this._mixPaintData.paints[0].pavingOption.originPoint.x + e.x;
        break;
        case "sliderVer":
        this._mixPaintData.paints[0].pavingOption.point.y = this._mixPaintData.paints[0].pavingOption.originPoint.y + e.y
    }
}
}, {

key: "_applyMaterialPavingAlign",
value: function(e) {

    var t = this.PaintService.getPaintBoundingSize(this.entity),
    n = this._mixPaintData.backgroundMaterial.clone();
    d.HSCore.Material.Util.quickAlignMaterial(n, {

        min: {

            x: 0,
            y: 0
        },
    max: {

        x: t.width,
        y: t.height
    }
}, e), this._mixPaintData.paints[0].pavingOption.point.x = n.offsetX, this._mixPaintData.paints[0].pavingOption.point.y = n.offsetY
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "编辑材质"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest);
v.EditMaterialRequest = A
}
