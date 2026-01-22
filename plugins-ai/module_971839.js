/**
 * Module: module_971839
 * Original ID: 971839
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(430368)),
c = n(63497),
u = a(n(313414)),
p = a(n(68526)),
d = a(n(412438)),
g = n(678926),
f = a(n(3154)),
m = a(n(229728)),
h = a(n(485639)),
y = a(n(31839));
n(48787);
var v = n(518193),
C = n(635589);

function _(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return S(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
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

function S(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.default = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this._applyMaterialsToModels = function(e) {

            var n = t.app.cmdManager,
            a = n.createCommand(HSFPConstants.CommandType.CmdContentsMaterialReplaceAll, [e, t._currMatMap]);
            n.execute(a), n.complete()
        }, this.hasPocket = function() {

        if ((t._selectedEntity instanceof C.HSCore.Model.Door  ||  t._selectedEntity instanceof C.HSCore.Model.Hole  ||  t._selectedEntity instanceof C.HSCore.Model.Window)  &&  (t._selectedEntity.getPocket ? t._selectedEntity.getPocket() : null)) return !0;
        return !1
    }, this.getPocketMaterialComponent = function() {

    if (t._selectedEntity.metadata  &&  t._selectedEntity.metadata.extension  &&  t._selectedEntity.metadata.extension.objInfo) {

        var e = t._selectedEntity.metadata.extension.objInfo;
        if (e.pocketMaterial) return e.pocketMaterial.refNodeName;
        if (e.bounding) {

            var n, a = 0;
            return e.bounding.forEach((function(e) {

                if ("maxMinPoint"  !=  e.obj_name) {

                    var t = new THREE.Box3((new THREE.Vector3).copy(e.min_vertex), (new THREE.Vector3).copy(e.max_vertex)).getSize().length();
                    t > a  &&  (a = t, n = e.obj_name)
                }
        })), n
}
}
}, this.getMessageData = function() {

var e = t.app.floorplan.scene.activeLayer,
n = t._selectedEntity.seekId,
a = Object.values(e.children  ||  []).filter((function(e) {

    return e.seekId   == =  n
})),
o = t._selectedEntity.id,
i = a.filter((function(e) {

    return e.id  ! ==   o
})),
r = i.length > 0  &&  t._isEntityMaterialChange(),
l = t.getPocketMaterialComponent(),
s = t._selectedEntity._materialByComponent.get(l),
c = t.isMaterialChange(l, s),
u = t.hasPocket()  &&  s  &&  c;
if (r  &&  !u) return {

    title: ResourceManager.getString("plugin_material_replace_apply_current_material_to_same_models"),
    content: ResourceManager.getString("plugin_material_replace_apply_current_material_to_same_models_tips"),
    enableCheckbox: !1,
    okButtonContent: ResourceManager.getString("setting_ok"),
    cancelButtonContent: ResourceManager.getString("cancel"),
    hideCancelButton: !1,
    mask: !1,
    onOk: function() {

        return t._applyMaterialsToModels(i)
    }
};
if (u) {

    var p;
    t._selectedEntity instanceof C.HSCore.Model.Door  ||  t._selectedEntity instanceof C.HSCore.Model.Hole ? p = 0 : t._selectedEntity instanceof C.HSCore.Model.Window  &&  (p = 1);
    var d = [ResourceManager.getString("plugin_contentmaterialreplace_openingTypes_1"), ResourceManager.getString("plugin_contentmaterialreplace_openingTypes_2")],
    g = "".concat(d[p]),
    f = "".concat(ResourceManager.getString("plugin_contentmaterialreplace_replace_simultaneously")).replace("{
        material
    }", g);
if (r) {

    var m = !1;
    return {

        title: ResourceManager.getString("plugin_material_replace_apply_current_material_to_same_models"),
        content: ResourceManager.getString("plugin_material_replace_apply_current_material_to_same_models_tips"),
        enableCheckbox: !0,
        checkbox: {

            checkboxText: f,
            callback: function(e) {

                m = e
            }
    },
okButtonContent: ResourceManager.getString("confirm"),
cancelButtonContent: ResourceManager.getString("cancel"),
hideCancelButton: !1,
mask: !1,
onOk: function() {

    var e = t.app.transManager.startSession();
    m  &&  t._applyPocketToModels(a), t._applyMaterialsToModels(i), e.commit()
}
}
}
return {

    title: f,
    enableCheckbox: !1,
    okButtonContent: "".concat(ResourceManager.getString("new_catalog_replace")).concat(d[p]),
    cancelButtonContent: ResourceManager.getString("plugin_contentmaterialreplace_not_replace"),
    hideCancelButton: !1,
    mask: !1,
    onOk: function() {

        return t._applyPocketToModels([t._selectedEntity])
    },
onCancel: function() {

    var e = v.HSApp.Util.EventTrack.instance(),
    n = t._selectedEntity instanceof C.HSCore.Model.Window ? "window" : "door";
    e.track(v.HSApp.Util.EventGroupEnum.Edit, "edit_dont_replace_opening_pocket_material_event", {

        openingType: n
    })
}
}
}
}, this.isMaterialChange = function(e, n) {

var a;
return !t.matMap.has(e)  ||  (null   == =  (a = t.matMap.get(e))  ||  void 0   == =  a ? void 0 : a.seekId)  !=  (null  ==  n ? void 0 : n.seekId)
}, this._applyPocketToModels = function(e) {

var n = t.getPocketMaterialComponent(),
a = t._selectedEntity._materialByComponent.get(n),
o = t.app.transManager;
e.forEach((function(e) {

    var n = e.getPocket();
    if (n) {

        var i = HSCatalog.Util.createMetaFromMaterial(a),
        r = o.createRequest(HSFPConstants.RequestType.ChangePocketMaterial, [n, i]);
        o.commit(r), t.app.signalContextualtoolRefresh.dispatch()
    }
}));
var i = v.HSApp.Util.EventTrack.instance(),
r = t._selectedEntity instanceof C.HSCore.Model.Window ? "window" : "door";
i.track(v.HSApp.Util.EventGroupEnum.Edit, "edit_replace_opening_pocket_material_event", {

    openingType: r
})
}, this.signalHook = new C.HSCore.Util.SignalHook(this)
}), [{

    key: "init",
    value: function(e) {

        this.app = e.app, this.context = e.context;
        var t = e.dependencies;
        this._catalogPlugin = e.dependencies[HSFPConstants.PluginType.Catalog], this.registerCommands(), this.registerTransactions(), this.registerEnvironments(t), this._fromEnvironmentId = void 0, this._selectedEntity = void 0;
        var n = t[HSFPConstants.PluginType.LeftMenu];
        this.signalHook.listen(n.signalPopulateCustomizedItems, this.onPopulateRightmenu), this._singleRoomPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom), this._isSingleRoomMode = !1, this._singleRoom = void 0, this._currMatMap = new Map, this._getOldMaterialReplaceABTest()
    }
}, {

key: "_getOldMaterialReplaceABTest",
value: function() {

    v.HSApp.ABManager.register({

        scene: "abROldMaterialReplace",
        buckets: ["A", "B"],
        notFetch: "fp"  ! ==   v.HSApp.Config.TENANT,
        describe: "Old Material Replace",
        default: "B",
        onLoad: function() {
        }
})
}
}, {

key: "dispose",
value: function() {

    this.signalHook.dispose()
}
}, {

key: "setSelectedEntity",
value: function(e) {

    this._selectedEntity = e
}
}, {

key: "registerCommands",
value: function() {

    var e = this.app.cmdManager;
    e.register(HSFPConstants.CommandType.ContentMaterialMoveReplace, c.CmdContentMaterialMoveReplace), e.register(HSFPConstants.CommandType.ContentMaterialReplace, u.default), e.register(HSFPConstants.CommandType.ContentMaterialResetAll, p.default), e.register(HSFPConstants.CommandType.CmdContentMaterialChangeUV, h.default), e.register(HSFPConstants.CommandType.CmdContentsMaterialReplaceAll, d.default)
}
}, {

key: "registerTransactions",
value: function() {

    var e = this.app.transManager;
    e.register(HSFPConstants.RequestType.ContentMaterialReplaceRequest, g.ContentMaterialReplaceRequest), e.register(HSFPConstants.RequestType.ContentMaterialResetAllRequest, m.default), e.register(HSFPConstants.RequestType.ContentMaterialChangeUVRequest, y.default), e.register(HSFPConstants.RequestType.ContentsMaterialReplaceAllRequest, f.default)
}
}, {

key: "registerEnvironments",
value: function(e) {

    var t = e[HSFPConstants.PluginType.ContextualTools],
    n = e[HSFPConstants.PluginType.Toolbar],
    a = e[HSFPConstants.PluginType.Catalog],
    o = e[HSFPConstants.PluginType.LeftMenu],
    i = e["hsw.plugin.resizewidget.Plugin"],
    r = e["hsw.plugin.viewswitch.Plugin"],
    l = e[HSFPConstants.PluginType.PageHeader],
    c = e[HSFPConstants.PluginType.PropertyBar];
    this._contextualToolsPlugin = t, this._menuPlugin = o;
    var u = new s.default({

        contextualToolsPlugin: t,
        toolbarPlugin: n,
        catalogPlugin: a,
        menuPlugin: o,
        resizeWidgetPlugin: i,
        rightPropertybarPlugin: c,
        viewSwitchPlugin: r,
        pageheaderPlugin: l,
        handler: this,
        app: this.app,
        context: this.context
    });
this.app.registerEnvironment(HSFPConstants.Environment.ContentMaterialReplace, u)
}
}, {

key: "_isCabinetorWardrobe",
value: function(e) {

    var t, n = [].concat(HSCatalog.ContentTypeEnum.ext_CabinetComponent).concat(HSCatalog.ContentTypeEnum.ext_CustomizedFurniture).concat(HSCatalog.ContentTypeEnum.ext_WardrobeComponent);
    return e._host  &&  e._host instanceof C.HSCore.Model.PAssembly  &&  e._host.metadata  &&  e._host.metadata.contentType.isTypeOf(n)  &&  (e = e._host), t = e, C.HSCore.Util.PAssemblyBody.isContentHasPAssemblyParent(t)  ||  t.metadata  &&  n.find((function(e) {

        return t.metadata.contentType.isTypeOf(e)
    }))  &&  ![HSCatalog.ContentTypeEnum.CabinetHandleType0, HSCatalog.ContentTypeEnum.CabinetHandleType1].find((function(e) {

    return t.metadata.contentType.isTypeOf(e)
}))
}
}, {

key: "_canReplace",
value: function(e) {

    if (!e) return !1;
    if (!!(!(e instanceof C.HSCore.Model.Content)  ||  e instanceof C.HSCore.Model.Group  ||  e instanceof C.HSCore.Model.Hole  ||  e instanceof C.HSCore.Model.POrdinaryWindow  ||  e instanceof C.HSCore.Model.CornerWindow  ||  e instanceof C.HSCore.Model.BayWindow  ||  e instanceof C.HSCore.Model.CornerFlatWindow  ||  e instanceof C.HSCore.Model.DAssembly  ||  e instanceof C.HSCore.Model.MeshContent  ||  e instanceof C.HSCore.Model.NCustomizedFeatureModel)) return !1;
    if (this._isCabinetorWardrobe(e)) return !1;
    if (e instanceof C.HSCore.Model.CustomizedModel  ||  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)) return !1;
    var t = v.HSApp.App.getApp();
    return !!(t.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  t.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  !e.metadata  ||  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ceiling)  &&  !t.is2DViewActive())
}
}, {

key: "onPopulateRightPropertyBar",
value: function(e) {

    var t = e.data,
    n = t.selection.length > 0 ? t.selection[0].entity : void 0;
    if (this._canReplace(n)  &&  this._contextualToolsPlugin.willShowPropertyBarItemsForWeb()) {

        var a, o = this.initPropertyBarItems(n);
        t.rightPropertyItems.length > 0  &&  t.rightPropertyItems.forEach((function(e) {

            ""  ==  e.label  &&  (a = e)
        })), a.items.length > 0 ? a.items = a.items.concat(o) : a.items = o
}
}
}, {

key: "getSelectedEntity",
value: function() {

    return this._selectedEntity
}
}, {

key: "initPropertyBarItems",
value: function(e) {

    return [{

            type: PropertyBarControlTypeEnum.divider,
            order: 255,
            data: {

                className: "customModel_thirdRow"
            }
    }, {

    id: "contentmaterialreplace",
    type: PropertyBarControlTypeEnum.linkButton,
    order: 256,
    data: {

        tooltip: ResourceManager.getString("plugin_right_propertybar_material_replace"),
        text: ResourceManager.getString("plugin_right_propertybar_material_replace"),
        className: "contentmaterialreplace",
        onclick: function() {

            v.HSApp.Util.EventTrack.instance().track(v.HSApp.Util.EventGroupEnum.Rightmenu, "contextmenu_material_replace_event"), this.setSelectedEntity(e), this.startStyler()
        }.bind(this)
}
}]
}
}, {

key: "onPopulateRightmenu",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected(),
    a = 1   == =  n.length ? n[0] : void 0;
    if (this._canReplace(a)) {

        var o = this.initRightmenuItems(n[0]),
        r = t.defaultItems;
        this._menuPlugin.enable  &&  o  &&  r.push.apply(r, (0, i.default)(o))
    }
}
}, {

key: "initRightmenuItems",
value: function(e) {

    var t = this,
    n = e instanceof C.HSCore.Model.NCustomizedStructure  ||  e instanceof C.HSCore.Model.NCustomizedBeam  ||  e instanceof C.HSCore.Model.Curtain  ||  e instanceof C.HSCore.Model.CustomizedPMModel  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace;
    return n ? [] : (v.HSApp.Util.Entity.getEntityCustomizeSize(e.metadata)  &&  (n = !0), [{

            label: ResourceManager.getString("content_contextmenu_material_replace"),
            id: "contentmaterialreplace",
            disable: n,
            src: "edit_material",
            order: 105,
            onClick: function() {

                v.HSApp.Util.EventTrack.instance().track(v.HSApp.Util.EventGroupEnum.Rightmenu, "contextmenu_material_replace_event"), t.setSelectedEntity(e), t.startStyler()
            }
    }])
}
}, {

key: "startStyler",
value: function() {

    var e;
    this._fromEnvironmentId = this.app.activeEnvironmentId, this.app.selectionManager.unselectAll(), null   == =  (e = this._menuPlugin)  ||  void 0   == =  e  ||  e.disableLeftMenu(), this.app.environmentManager.isWallCeilingPlatformEnv(this._fromEnvironmentId)  &&  this.app.suspendActiveEnvironment(), this.app.getActive3DView().gizmoManager.endShowSelectionGizmo(), this._singleRoomPlugin  &&  this.app.appSettings.isSingleRoomMode  &&  (this._isSingleRoomMode = this.app.appSettings.isSingleRoomMode, this._singleRoom = this._singleRoomPlugin.getTargetRoom(), this._singleRoomPlugin.cancelSingleRoom()), this.app.activateEnvironment(HSFPConstants.Environment.ContentMaterialReplace), this.app.getAux3DView().unfreeze(), this.matMap = this.getMaterialMap(this._selectedEntity)
}
}, {

key: "exitStyler",
value: function() {

    var e, t = this;
    ! function() {

        if (t.app.getPendingSuspendedEnvironment() ? t.app.resumeSuspendedEnvironment() : t.app.activateEnvironment(t._fromEnvironmentId, {

            keepCamera: !0
        }), t._catalogPlugin.closeIndependent(), t.app.transManager.canUndo()) {

        t._currMatMap = t.getMaterialMap(t._selectedEntity);
        var e = t.getMessageData();
        if (e) MessageBox.create().show(void 0, e)
    }
t._fromEnvironmentId = void 0
}(), null   == =  (e = this._menuPlugin)  ||  void 0   == =  e  ||  e.enableLeftMenu(), this._singleRoomPlugin  &&  this._singleRoom  &&  (this._singleRoomPlugin.cmdSetTargetRoom(this._singleRoom, !1, "contentmaterialreplace"), this._singleRoom = void 0, this._isSingleRoomMode = !1, this.app.selectionManager.unselectAll(), this.app.selectionManager.select(this._selectedEntity))
}
}, {

key: "_isEntityMaterialChange",
value: function() {

    if (this._currMatMap.size  ! ==   this.matMap.size) return !0;
    var e, t = _(this._currMatMap);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = (0, o.default)(e.value, 2),
            a = n[0],
            i = n[1],
            r = this.matMap.get(a);
            if (!r  ||  r.seekId  ! ==   i.seekId) return !0;
            if (r.colorMode  ! ==   i.colorMode  ||  r.blendColor  ! ==   i.blendColor  ||  r.rotation  ! ==   i.rotation  ||  r.percentOffsetX  ! ==   i.percentOffsetX  ||  r.percentOffsetY  ! ==   i.percentOffsetY  ||  r.scalingTileSize_x  ! ==   i.scalingTileSize_x  ||  r.scalingTileSize_y  ! ==   i.scalingTileSize_y) return !0
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
return !1
}
}, {

key: "getMaterialMap",
value: function(e) {

    var t = new Map;
    return e.getMaterialList().forEach((function(e) {

        t.set(e[0], e[1]  &&  e[1].clone())
    })), t
}
}])
}()
}
