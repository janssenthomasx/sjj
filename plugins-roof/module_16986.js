/**
 * Module: module_16986
 * Original ID: 16986
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(416996)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(635589),
d = n(518193);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
}
t.default = function(e) {

    function t(e, n, a) {

        var r;
        return (0, o.default)(this, t),
        (r = p(this, t))._roof = void 0,
        r._meta = void 0,
        r._faceIds = void 0,
        r._roof = e,
        r._meta = n,
        r._faceIds = a,
        r
    }
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._replaceMaterial()
        }
}, {

key: "_replaceMaterial",
value: function() {

    var e = this,
    t = d.HSApp.App.getApp();
    if (this._faceIds.every((function(t) {

        return e._roof.isFaceSupportPaintMaterialByMeshKey(t)  ||  e._roof.isFaceSupportPaintMaterial(t)
    }))) d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(this._roof, this._faceIds, this._meta).then((function(n) {

    var a, r = new Map;
    if (n.forEach((function(e, t) {

        if (e instanceof c.HSCore.Material.Material) {

            var n = e.mixpaint;
            if (e.rotation) {

                var a, o = n.mixPave,
                i = null  ==  o  ||  null   == =  (a = o.getUniqueRegion())  ||  void 0   == =  a  ||  null   == =  (a = a.pattern)  ||  void 0   == =  a ? void 0 : a.pavingOption;
                i  &&  (i.rotation = -e.rotation)
            }
        r.set(t, n)
    } else r.set(t, e)
})), e._roof instanceof c.HSCore.Model.NCustomizedFeatureModel) {

var o = t.transManager.startSession();
a = t.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e._roof, r]), t.transManager.commit(a), o.commit()
} else a = d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(e._roof, n), t.transManager.commit(a);
e._postReplace()
})).catch((function() {

e._postReplace(!0)
}));
else {

    var n = _.cloneDeep(this._meta),
    a = c.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(n),
    o = new Map;
    if (this._faceIds.forEach((function(t) {

        var n = a.clone();
        if (e._meta.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Wallwrap)) {

            var i = e._roof,
            s = i.getFacePaths(t),
            l = i.getFaceProjectionPlane(t);
            if (l  &&  s  &&  s.length) {

                var u = c.HSCore.Util.Math.getPlaneProjectionMatrix(l, l.projectPoint(new THREE.Vector3)),
                d = c.HSCore.Util.Math.getBounds(s[0].map((function(e) {

                    return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(u)
                }))),
            p = (0, r.default)(d, 4),
            f = p[2],
            g = p[3];
            n.tileSize_x = f, n.tileSize_y = g
        }
}
o.set(t, n)
})), this._roof instanceof c.HSCore.Model.NCustomizedModelMolding) {

var i, s = (null   == =  (i = o.values())  ||  void 0   == =  i  ||  null   == =  (i = i.next())  ||  void 0   == =  i ? void 0 : i.value)  ||  {
},
l = t.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, [
    [this._roof], s
]);
return t.transManager.commit(l), void this._postReplace()
}
if (this._roof instanceof c.HSCore.Model.NCustomizedFeatureModel) {

    var u = t.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [this._roof, o]);
    t.transManager.commit(u), this._postReplace()
} else t.transManager.commit(d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(this._roof, o)), this._postReplace()
}
}
}, {

key: "_postReplace",
value: function() {

    var e, t, n, a, r;
    arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0] ? null   == =  (a = this.mgr)  ||  void 0   == =  a  ||  a.cancel() : null   == =  (r = this.mgr)  ||  void 0   == =  r  ||  r.complete();
    var o = d.HSApp.App.getApp();
    null   == =  (e = o.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools))  ||  void 0   == =  e  ||  e.refresh(), null   == =  (t = o.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar))  ||  void 0   == =  t  ||  t.update(), null   == =  (n = o.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialImage))  ||  void 0   == =  n  ||  n.resetMaterialUrlCache()
}
}, {

key: "getDescription",
value: function() {

    return "修改参数化屋顶材质"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(d.HSApp.Cmd.Command)
}
