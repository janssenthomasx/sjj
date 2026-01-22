/**
 * Module: module_251766
 * Original ID: 251766
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294));

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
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

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e, n, a, o, r, l, s, c) {

    var u;
    (0, i.default)(this, t), (u = g(this, t))._meta = e;
    var p = HSCore.Doc.getDocManager().activeDocument;
    u._layer = c  ||  p.scene.activeLayer;
    var d = e  &&  e.defaultHeight  ||  0,
    f = e  &&  e.contentType;
    return HSCore.Util.Math.nearlyEquals(0, d)  &&  f  &&  (f.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ventilation) ? d = HSConstants.Constants.DEFAULT_VENTILATION_Z : f.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (d = u._layer.height - e.ZLength)), u._position = n  ||  {

        x: 0,
        y: 0,
        z: d
    }, u._rotation = a  ||  0, u._host = r, u._scale = o, u._flip = l  ||  0, u._materialMap = s  ||  new Map, u
}
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i;
            return this._content = this.createContent(), (e = t, n = "onCommit", a = this, o = 3, i = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([]), this._content
    }
}, {

key: "createContent",
value: function() {

    var e = HSCore.Doc.getDocManager().activeDocument,
    t = this._meta,
    n = new(this._getContentClass(this._meta))("", e);
    n.initByMeta(t);
    var a = this._layer;
    if (this._materialMap.size > 0) {

        var i, r = p(this._materialMap);
        try {

            for (r.s(); !(i = r.n()).done;) {

                var l = (0, o.default)(i.value, 2),
                s = l[0],
                c = l[1];
                n.setMaterial(s, c)
            }
    } catch (e) {

    r.e(e)
} finally {

r.f()
}
} else n.setDefaultMaterial();
n.x = this._position.x, n.y = this._position.y, this._scale  &&  (n.XScale = this._scale.XScale, n.YScale = this._scale.YScale, n.ZScale = this._scale.ZScale), this._flip  &&  (n.flip = this._flip), t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_opening)  ||  (n.z = this._position.z), t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  (n.z = .08), "number"  ==  typeof this._rotation ? n.ZRotation = this._rotation : (n.XRotation = this._rotation.x, n.YRotation = this._rotation.y, n.ZRotation = this._rotation.z);
var u = a,
d = this._spec = {

    content: n,
    host: this._host,
    parent: u
};
return HSCore.Util.Content.addContent(d), n instanceof HSCore.Model.Obstacle  &&  (n.setHeight(a.height), n.initialZLength = a.height), n instanceof HSCore.Model.CustomizedModel  &&  HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(n), n
}
}, {

key: "content",
get: function() {

    return this._content
}
}, {

key: "_getContentClass",
value: function(e) {

    var n = t._CONTENT_CLASSNAME_BY_CONTENT_TYPE.find((function(t) {

        var n = t[0];
        return e.contentType.isTypeOf(n)
    })),
a = n  &&  n[1]  ||  HSConstants.ModelClass.NgContent;
return a   == =  HSConstants.ModelClass.NgCurtain ? e.components.some((function(e) {

    return Object.values(HSCore.Model.CurtainComponentEnum).some((function(t) {

        return e.includes(t)
    }))
}))  ||  (a = HSConstants.ModelClass.NgContent) : a   == =  HSConstants.ModelClass.NgBeam ? e.webCADDocument  ||  e.customizedProductUrl  ||  e.parameters  ||  (a = HSConstants.ModelClass.NgContent) : e.productType   == =  HSCatalog.ProductTypeEnum.PAssembly  &&  (a = HSConstants.ModelClass.NgPAssembly), HSCore.Model.Entity.getClass(a)
}
}, {

key: "getComposeSpec",
value: function() {

    return [this._meta, this._position, this._rotation, this._scale, this._host, this._flip]
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest))._CONTENT_CLASSNAME_BY_CONTENT_TYPE = [
[HSCatalog.ContentTypeEnum.AdjustableArchWallOpening,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.AdjustableArchWallNiche,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.WallOpening,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.SlabOpening,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.WallNiche,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.SlabNiche,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.AirConditionHoleOpening,
    HSConstants.ModelClass.NgHole],
[HSCatalog.ContentTypeEnum.Door,
    HSConstants.ModelClass.NgDoor],
[HSCatalog.ContentTypeEnum.Window,
    HSConstants.ModelClass.NgWindow],
[HSCatalog.ContentTypeEnum.CustomizedFeaturewall,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedCeiling,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.SoftCloth,
    HSConstants.ModelClass.NgSoftCloth],
[HSCatalog.ContentTypeEnum.SmartCustomizedCeiling,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.Beam,
    HSConstants.ModelClass.NgBeam],
[HSCatalog.ContentTypeEnum.ColumnDiyRound,
    HSConstants.ModelClass.NgColumn],
[HSCatalog.ContentTypeEnum.ColumnDiySquare,
    HSConstants.ModelClass.NgColumn],
[HSCatalog.ContentTypeEnum.Flue,
    HSConstants.ModelClass.NgFlue],
[HSCatalog.ContentTypeEnum.Riser,
    HSConstants.ModelClass.NgFlue],
[HSCatalog.ContentTypeEnum.CustomizedPlatform,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFixedFurniture,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFloor,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedFurniture,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedWainscot,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.CustomizedBackgroundModel,
    HSConstants.ModelClass.NgCustomizedModel],
[HSCatalog.ContentTypeEnum.Curtain,
    HSConstants.ModelClass.NgCurtain],
[HSCatalog.ContentTypeEnum.SewerPipeRound,
    HSConstants.ModelClass.NgSewerPipe],
[HSCatalog.ContentTypeEnum.SewerPipeSquare,
    HSConstants.ModelClass.NgSewerPipe],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedBackgroundWall,
    HSConstants.ModelClass.CustomizedBackgroundWall],
[HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel,
    HSConstants.ModelClass.CustomizedCeilingModel]
]
}
