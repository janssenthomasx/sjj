/**
 * Module: module_884786
 * Original ID: 884786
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
u = a(n(104499)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = n(835458);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t, [e])).infoData = void 0,
        n.moreData = void 0,
        n.enableDetailsInfo = void 0,
        n.customizedLargeViewData = void 0,
        n.getCustomizedLargeViewData = void 0,
        n.floatItems = void 0,
        n.type = void 0,
        n.maxLength = void 0,
        n.editable = void 0,
        n.onTitleChange = void 0,
        n.customizedProductPlugin = void 0,
        n.type = HSFPConstants.PropertyBarType.PropertyBar,
        n.enableDetailsInfo = e.enableDetailsInfo  ||  !1,
        n.floatItems = e.floatItems  ||  [],
        n.infoData = e.infoData  ||  {
        },
    n.editable = e.editable  ||  !1,
    n.maxLength = e.maxLength  ||  1 / 0,
    n.onTitleChange = e.onTitleChange,
    n.customizedProductPlugin = HSApp.App.getApp().pluginManager.plugins[HSFPConstants.PluginType.CustomizedProductPlugin],
    n.customizedLargeViewData = e.customizedLargeViewData,
    n.getCustomizedLargeViewData = e.getCustomizedLargeViewData,
    n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "setFloatItems",
        value: function(e) {

            this.floatItems = e
        }
}, {

key: "initData",
value: function() {

    this.initId(), this.initLabel(), this.enableDetailsInfo  &&  this.initDetailsInfo()
}
}, {

key: "initId",
value: function() {

    var e = HSApp.App.getApp().selectionManager.selected(),
    t = this.id  ||  "propertybar";
    1   == =  e.length  &&  e[0].id  &&  (t  +=  e[0].id), this.id = t
}
}, {

key: "initLabel",
value: function() {

    if (!this.label) {

        var e, t = HSApp.App.getApp().selectionManager.selected()[0];
        if (t) !(e = t instanceof c.HSCore.Model.CustomizedCeilingModel  ||  t instanceof c.HSCore.Model.NCustomizedCeilingModel ? ResourceManager.getString("plugin_catalog_diyceilings_mycustome") : t instanceof c.HSCore.Model.CustomizedBackgroundWall  ||  t instanceof c.HSCore.Model.NCustomizedBackgroundWall ? ResourceManager.getString("catalog_feature_wall_advanced") : t instanceof c.HSCore.Model.CustomizedPlatform  ||  t instanceof c.HSCore.Model.NCustomizedPlatform ? ResourceManager.getString("catalog_platform_advanced") : t instanceof c.HSCore.Model.Group  &&  t.displayName  ||  t.metadata  &&  t.metadata.name)  &&  (t instanceof c.HSCore.Model.CustomizedModel  ||  t instanceof c.HSCore.Model.CustomizedPMInstanceModel)  &&  (e = ResourceManager.getString("catalog_customized_model")), this.label = e
    }
this.label  ||  (this.label = ResourceManager.getString("plugin_right_propertybar_attribute_bar"))
}
}, {

key: "setLabel",
value: function(e) {

    e  &&  (this.label = e)
}
}, {

key: "setEnableDetailsInfo",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this.enableDetailsInfo = e
}
}, {

key: "initDetailsInfo",
value: function() {

    var e = this.setSelectedMeta();
    Object.assign(this.infoData, {

        metadata: e
    })
}
}, {

key: "setSelectedMeta",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.selectionManager.selected(),
    n = e.activeEnvironmentId,
    a = null  ==  t ? void 0 : t[0];
    if (n   == =  HSFPConstants.Environment.ContentPartMaterialReplace  &&  (a = this.customizedProductPlugin.getSelectedEntity()), a) {

        if ([HSFPConstants.Environment.ContentMaterialReplace, HSFPConstants.Environment.ContentPartMaterialReplace].includes(n)  &&  a.getMaterial) {

            var r = this.getHightMeshName(),
            o = a.getMaterial(r);
            return this.setMaterialMeta(o)
        }
    if (a instanceof c.HSCore.Model.CustomizedModelMolding) {

        var i = a.getParameters(),
        s = i.profileData;
        return !s  ||  s.contentType instanceof c.HSCatalog.ContentType  ||  (s.contentType = new c.HSCatalog.ContentType(s.contentType)), i.profileData
    }
if (a.metadata) {

    if ((a instanceof c.HSCore.Model.Group  ||  a instanceof c.HSCore.Model.CustomizedModel)  &&  (!a.metadata.images  ||  Array.isArray(a.metadata.images)  &&  0   == =  a.metadata.images.length)  &&  (a.metadata.images = [f]), a.metadata.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.CrownMolding)) return Object.values(a.children)[0].metadata;
    if (a.metadata.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf)) {

        var l = Object.values(a.children)[0];
        return Object.values(l.children)[0].metadata
    }
return a.metadata
}
if (a.instanceOf(HSConstants.ModelClass.NgWall)) {

    var u = a.getMaterial(c.HSCore.Model.WallFaceType.right);
    return this.setMaterialMeta(u)
}
if (a.getMaterial) {

    var d = a.getMaterial();
    return this.setMaterialMeta(d)
}
}
}
}, {

key: "setMaterialMeta",
value: function(e) {

    var t = HSApp.App.getApp();
    if (e) {

        var n = null;
        if (e  &&  (n = e.seekId), c.HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

            var a = e.mixpaint.mixPave.regions[0].pattern;
            a instanceof c.HSPaveSDK.PavePattern ? n = a.templateSeekId : a instanceof c.HSPaveSDK.DefaultPattern  &&  (n = a.material.seekId)
        }
    if (n  &&  "generated"  ! ==   n) {

        var r = t.materialManager.getMetaData(n);
        return r  ||  void 0
    }
}
}
}, {

key: "getHightMeshName",
value: function() {

    var e, t = HSApp.App.getApp(),
    n = null   == =  (e = t.selectionManager.selected(!1)[0])  ||  void 0   == =  e ? void 0 : e.meshName;
    if (t.activeEnvironmentId  ! ==   HSFPConstants.Environment.ContentPartMaterialReplace) return n;
    var a = this.customizedProductPlugin.getContentPartIds();
    return n  &&  a.includes(n)  ||  (n = this.customizedProductPlugin.getSelectedMeshName()), n
}
}])
}(u.default)
}
