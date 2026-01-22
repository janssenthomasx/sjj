/**
 * Module: module_696070
 * Original ID: 696070
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(635589),
c = i(n(85093));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._dependencies = e,
        n.type = "ContentStrategy",
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "isSuckable",
        value: function(e) {

            var t = e.entity,
            n = e.meshName;
            return !(!t  ||  this.isDisabledEnv())  &&  ((!t.instanceOf  ||  !t.instanceOf(HSConstants.ModelClass.NgCornerWindow))  &&  !!(t instanceof u.HSCore.Model.Content  &&  n  &&  (t.getMaterial(n)  ||  t.getMaterialByMeshName(n))))
        }
}, {

key: "suck",
value: function(e) {

    var t = e.entity,
    n = e.meshName;
    if (t instanceof u.HSCore.Model.Content  &&  n) {

        var i = t.getMaterial(n);
        i  ||  (null  !=  (i = t.getMaterialByMeshName(n)).color  &&  i.color, i.textureURI  &&  i.textureURI);
        var a = this._getMaterialData(i);
        return this.setInitTileSizeByMeshUVSize(void 0, a, n), {

            materialData: a
        }
}
}
}, {

key: "isAppliable",
value: function(e, t) {

    var n = e.entity,
    i = e.meshName;
    if (!n  ||  this.isDisabledEnv()) return !1;
    if (n.instanceOf  &&  n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return !1;
    if (!(n instanceof u.HSCore.Model.Content  &&  t)) return !1;
    if (n instanceof u.HSCore.Model.Content  &&  HSApp.Util.Entity.getEntityCustomizeSize(n.metadata)) {

        var a, r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProductPlugin).getContentPartMaterial(n, i),
        o = null  ==  t  ||  null   == =  (a = t.materialData)  ||  void 0   == =  a ? void 0 : a.seekId;
        return !(null  ==  r  ||  !r.find((function(e) {

            return e.materialId   == =  o
        })))
}
if (n instanceof u.HSCore.Model.Content  &&  t.materialData  &&  t.materialData.seekId  &&  t.materialData.seekId.includes(u.HSCore.Material.MaterialIdEnum.modelMaterial)) {

    var s = t.materialData.seekId,
    l = s.substring(0, 36),
    c = s.substring(37, s.length - u.HSCore.Material.MaterialIdEnum.modelMaterial.length - 1);
    if (l   == =  (n  &&  n.seekId)  &&  c   == =  e.meshName) return !1
}
return !(n instanceof u.HSCore.Model.NCustomizedFeatureModel)
}
}, {

key: "isDisabledEnv",
value: function() {

    return [HSFPConstants.Environment.MixPaint, HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform].includes(HSApp.App.getApp().activeEnvironmentId)
}
}, {

key: "apply",
value: function(e, t) {

    var n = e.entity,
    i = e.meshName;
    if (n instanceof u.HSCore.Model.Content  &&  t  &&  t.materialData) {

        var a = this._getMaterialDataFromSuckInfo(t);
        this.setInitTileSizeByMeshUVSize(n, a, i), n.setMaterial(i, a), n.dirtyMaterial()
    }
}
}, {

key: "setInitTileSizeByMeshUVSize",
value: function(e, t, n) {

    var i = null  ==  e ? void 0 : e.metadata;
    if (HSApp.Util.Entity.getEntityCustomizeSize(i)) {

        var a, r = ((null   == =  (a = i.extension)  ||  void 0   == =  a  ||  null   == =  (a = a.objInfo)  ||  void 0   == =  a ? void 0 : a.bounding)  ||  []).find((function(e) {

            return e.obj_name   == =  n
        }))  ||  {
    },
o = r.uSize,
s = void 0   == =  o ? t.tileSize_x : o,
l = r.vSize,
u = void 0   == =  l ? t.tileSize_x : l;
t.initTileSize_x = s, t.initTileSize_y = u
} else t.initTileSize_x = void 0, t.initTileSize_y = void 0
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

    var n = t.target,
    i = t.meshName,
    a = t.material;
    n instanceof u.HSCore.Model.Content  &&  n.setMaterial(i, a)
}
}, {

key: "redo",
value: function(e, t) {

    var n = t.target,
    i = t.meshName,
    a = t.material;
    n instanceof u.HSCore.Model.Content  &&  n.setMaterial(i, a)
}
}, {

key: "_getUndoRedoData",
value: function(e) {

    var t = e.entity,
    n = e.meshName,
    i = t.getMaterial(n);
    return {

        target: t,
        meshName: n,
        material: i
    }
}
}])
}(c.default)
}
