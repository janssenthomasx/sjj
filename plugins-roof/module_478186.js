/**
 * Module: module_478186
 * Original ID: 478186
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(771248));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, r.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "ClassName",
        get: function() {

            return "CustomizedModelMoldingStrategy"
        }
}, {

key: "isSuckable",
value: function(e) {

    return e.entity instanceof HSCore.Model.CustomizedModelMolding
}
}, {

key: "suck",
value: function(e) {

    var t = e.entity;
    if (t instanceof HSCore.Model.CustomizedModelMolding) return _.cloneDeep(t.getParameters())
}
}, {

key: "isAppliable",
value: function(e, t) {

    return !!(e.entity instanceof HSCore.Model.CustomizedModelMolding  &&  t)
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity;
    if (n instanceof HSCore.Model.CustomizedModelMolding  &&  t  &&  -1   == =  t.error) {

        t.materialData  &&  (t.profileData.materialData = t.materialData);
        var a = {

            data: t.profileData,
            materialData: t.materialData,
            normalTexture: t.profileData.normalTexture,
            normalTextureHigh: t.profileData.normalTextureHigh,
            considerYRayNegate: !0,
            flipHorizontal: n.flipHorizontal,
            flipVertical: n.flipVertical
        },
    r = n.getParameters().profileData;
    a.data.flip = n.flip, a.data.flipVertical = n.flipVertical, a.data.flipHorizontal = n.flipHorizontal, a.data.offsetY = r.offsetY  ||  0;
    var o = r.profileSizeY > r.profileSizeX,
    i = t.profileData.profileSizeY > t.profileData.profileSizeX;
    o  &&  GeLib.MathUtils.nearlyEqual(100 * r.profileHeight, r.offsetX)  ||  !o  &&  GeLib.MathUtils.nearlyEqual(100 * r.profileWidth, r.offsetX) ? a.data.offsetX = i ? 100 * t.profileData.profileHeight : 100 * t.profileData.profileWidth : a.data.offsetX = r.offsetX  ||  0;
    var s = HSCore.Model.CustomizedModelMolding.constructMetaData(n.path, n.wholePath, a, n.flip, n.flipVertical, n.keepProfileCordinate, n.moldingId, n.options);
    n.updateMetadata(s);
    var l = n.getUniqueParent();
    if (l instanceof HSCore.Model.CustomizedModel) {

        var u = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getProfileTypeByMoldingId(l, n.moldingId).profileType;
        if (l.metadata.parameters  &&  l.metadata.parameters[u]) {

            var c = l.metadata.parameters[u];
            c.seekId = t.profileData.seekId, c.contentType = t.profileData.contentType, c.profile = t.profileData.profile, c.normalTexture = t.profileData.normalTexture, c.thumbnail = t.profileData.thumbnail, c.profileSizeX = t.profileData.profileSizeX, c.profileSizeY = t.profileData.profileSizeY, c.materialData = t.materialData, l.materialManager.setMoldingMaterialDirty(u)
        }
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

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "redo",
value: function(e, t) {

    var n = t.moldingParameters;
    this.apply(e, n)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity;
    return {

        moldingParameters: _.cloneDeep(t.getParameters())
    }
}
}])
}(u.default)
}
