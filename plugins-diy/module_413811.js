/**
 * Module: module_413811
 * Original ID: 413811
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
r = n(666474),
l = n(402929),
s = n(646874);
n(260797);
var c = n(709394);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init",
        value: function(e, t) {

            this._app = e, this._cmdMgr = e.cmdManager, this._transMgr = e.transManager, this._signalHook = new HSCore.Util.SignalHook(this), this._curtainSignalHook = new HSCore.Util.SignalHook(this), this._toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], this._resizeWidgetPlugin = t[HSFPConstants.PluginType.ResizeWidgetV2], this._catalogPlugin = t[HSFPConstants.PluginType.Catalog], this._contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this.propertyBarPluginV2 = t[HSFPConstants.PluginType.PropertyBar], this._cmdMgr.register(HSFPConstants.CommandType.EditCurtainCloth, r.CmdEditCurtainCloth), this._cmdMgr.register(HSFPConstants.CommandType.EditCurtain, l.CmdEditCurtain), this._signalHook.listen(this._contextualToolsPlugin.signalPopulateCommandStatusBar, this._onPopulateCommandStatusBar).listen(this._contextualToolsPlugin.signalRetiringStatusBar, this._onRetiringStatusBar).listen(this.propertyBarPluginV2.signalPopulatePropertyBar, this._onPopulatePropertyBarV2).listen(this._cmdMgr.signalCommandStarted, this._beginShowCommandDisplay).listen(this._cmdMgr.signalCommandTerminating, this._endShowCommandDisplay).listen(this._cmdMgr.signalCommandStarted, this._beginShowCommandDisplayForPropertyBar).listen(this._cmdMgr.signalCommandTerminating, this._endShowCommandDisplayForPropertyBar), this._materialNoneImgUrl = c, this._imageURI = {

                editCurtain: "res/svgs/edit_material.svg",
                curtain_screen: "plugin/curtain/res/ImgCurtain/curtain_gauze.svg",
                curtain_loop: "plugin/curtain/res/ImgCurtain/curtain_drape.svg",
                curtain_side: "plugin/curtain/res/ImgCurtain/curtain_c.svg",
                curtain_rail: "plugin/curtain/res/ImgCurtain/curtain_pole.svg"
            }, e.transManager.register(HSFPConstants.RequestType.ResetCurtain, s.ResetCurtainRequest).register(HSFPConstants.RequestType.ShowHideCurtainComponent, s.ShowHideCurtainComponentRequest)
    }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll(), this._curtainSignalHook.unlistenAll()
}
}, {

key: "_refreshPopulatePropertyBar",
value: function() {

    this.propertyBarPluginV2.update()
}
}, {

key: "_onPopulatePropertyBarV2",
value: function(e) {

    var t = e.data,
    n = HSApp.App.getApp().selectionManager.selected(!1);
    if (1   == =  n.length) {

        var a = n[0].entity;
        if (this.entity = a, a instanceof HSCore.Model.Curtain) {

            var o = this._populatePropertyBarV2Items(a);
            t.xInsertCollection(1, o)
        }
}
}
}, {

key: "_populatePropertyBarV2Items",
value: function(e) {

    var t = this,
    n = [];
    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace) return [];
    this._signalHook.listen(e.signalMaterialChanged, this._refreshPopulatePropertyBar).listen(e.signalComponentDisabled, this._refreshPopulatePropertyBar).listen(e.signalComponentEnabled, this._refreshPopulatePropertyBar), n.push({

        id: "style-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_style_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 20,
        className: "style-setting-first-level"
    }), n.push({

    id: "baseStyle",
    parentId: "style-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_base_property_style"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    order: 10,
    items: []
});
var a = HSCore.Model.CurtainComponentEnum.Side;
e.isComponentAvailable(a)  &&  e.isComponentEnabled(a)  &&  n.push({

    id: "curtainChangeMaterial",
    parentId: "baseStyle",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_right_propertybar_curtain"),
    order: 10,
    items: [{

            id: "curtainMaterialImageButton",
            parentId: "curtainChangeMaterial",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                meta: this._getComponentMaterialMeta(e, a),
                asyncParam: this._getComponentMaterialThumbnail(e, a),
                onClick: this._onEditMaterialClilckedForPropertyBar.bind(this, a)
            }
    }]
});
var o = HSCore.Model.CurtainComponentEnum.Loop;
e.isComponentAvailable(o)  &&  e.isComponentEnabled(o)  &&  n.push({

    id: "curtain_loopTop",
    parentId: "baseStyle",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_scaling_" + o),
    order: 20,
    items: [{

            id: "curtainLoopTopImageButton",
            parentId: "curtain_loopTop",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                meta: this._getComponentMaterialMeta(e, o),
                asyncParam: this._getComponentMaterialThumbnail(e, o),
                onClick: this._onEditMaterialClilckedForPropertyBar.bind(this, o)
            }
    }]
});
var i = HSCore.Model.CurtainComponentEnum.Screen;
if (e.isComponentAvailable(i)) {

    var r = e.isComponentEnabled(i);
    n.push({

        id: i + "_image_button",
        parentId: "baseStyle",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        label: ResourceManager.getString("plugin_right_propertybar_curtain_screen"),
        order: 30,
        status: r,
        onStatusChange: function(n) {

            var a = t._cmdMgr,
            o = a.createCommand(HSFPConstants.CommandType.EditCurtain, [e, t._catalogPlugin]);
            a.execute(o), n ? t._cmdMgr.receive(l.EditCurtainCommandMessageEnum.ShowComponent, {

                component: i
            }) : t._cmdMgr.receive(l.EditCurtainCommandMessageEnum.HideComponent, {

            component: i
        }), t._cmdMgr.receive(l.EditCurtainCommandMessageEnum.Complete)
},
disableClose: !1,
items: [{

        id: "curtainScreenImageButton",
        parentId: i + "_image_button",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 10,
        data: {

            meta: this._getComponentMaterialMeta(e, i),
            asyncParam: this._getComponentMaterialThumbnail(e, i),
            onClick: this._onEditMaterialClilckedForPropertyBar.bind(this, i)
        }
}]
})
}
var s = HSCore.Model.CurtainComponentEnum.Rail;
return e.isComponentAvailable(s)  &&  e.isComponentEnabled(s)  &&  n.push({

    id: "curtain_rail",
    parentId: "baseStyle",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_scaling_" + s),
    order: 40,
    items: [{

            id: "curtainRailImageButton",
            parentId: "curtain_rail",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                meta: this._getComponentMaterialMeta(e, s),
                asyncParam: this._getComponentMaterialThumbnail(e, s),
                onClick: this._onEditMaterialClilckedForPropertyBar.bind(this, s)
            }
    }]
}), n
}
}, {

key: "_beginShowCommandDisplay",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof r.CmdEditCurtainCloth  &&  (this._app.selectionManager.unselectAll(), this._toolbarPlugin.hide(!0), this._resizeWidgetPlugin.animateHide(), this._catalogPlugin.toggleCatalog(!1), this._app.getActive3DView().setOptions({

        hideCameraMovementIndicators: !0
    }))
}
}, {

key: "_endShowCommandDisplay",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof r.CmdEditCurtainCloth  &&  (t.curtain  &&  this._app.selectionManager.select(t.curtain), this._toolbarPlugin.show(!0), this._resizeWidgetPlugin.animateShow(), this._catalogPlugin.toggleCatalog(!0), this._app.getActive3DView().setOptions({

        hideCameraMovementIndicators: !1
    }))
}
}, {

key: "_beginShowCommandDisplayForPropertyBar",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof l.CmdEditCurtain  &&  this._catalogPlugin.toggleCatalog(!1)
}
}, {

key: "_endShowCommandDisplayForPropertyBar",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof l.CmdEditCurtain  &&  (t.curtain  &&  this._app.selectionManager.select(t.curtain), this._catalogPlugin.toggleCatalog(!0))
}
}, {

key: "_onRetiringStatusBar",
value: function() {

    this._curtainSignalHook.unlistenAll()
}
}, {

key: "_onPopulateCommandStatusBar",
value: function(e) {

    var t = e.data,
    n = t.cmd;
    if (n instanceof r.CmdEditCurtainCloth) {

        var a = n.curtain,
        o = this._populateCommandStatusBarItems(n.curtain);
        t.menuItems.xInsertCollection(0, o), this._curtainSignalHook.listen(a.signalMaterialChanged, this._onCurtainMaterialChanged).listen(a.signalComponentDisabled, this._onComponentDisabled).listen(a.signalComponentEnabled, this._onComponentEnabled)
    }
}
}, {

key: "_populateCommandStatusBarItems",
value: function(e) {

    var t = [{

            type: PropertyBarControlTypeEnum.divider
        }, {

        id: "reset",
        type: PropertyBarControlTypeEnum.linkButton,
        data: {

            text: ResourceManager.getString("plugin_scaling_curtain_reset"),
            onclick: function(e) {

                this._cmdMgr.receive(r.CommandMessageEnum.Reset)
            }.bind(this)
    }
}];
return [HSCore.Model.CurtainComponentEnum.Side, HSCore.Model.CurtainComponentEnum.Loop, HSCore.Model.CurtainComponentEnum.Screen, HSCore.Model.CurtainComponentEnum.Rail].forEach((function(n) {

    if (e.isComponentAvailable(n)) {

        var a = e.isComponentEnabled(n) ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked;
        t.xPushCollection([{

                type: PropertyBarControlTypeEnum.subdivider
            }]), n   == =  HSCore.Model.CurtainComponentEnum.Screen  &&  t.xPushCollection([{

            id: "show_" + n,
            type: PropertyBarControlTypeEnum.checkbox,
            data: {

                status: a,
                disabled: !1,
                onclick: function(e) {

                    e.target.checked ? this._cmdMgr.receive(r.CommandMessageEnum.ShowComponent, {

                        component: n
                    }) : this._cmdMgr.receive(r.CommandMessageEnum.HideComponent, {

                    component: n
                })
        }.bind(this)
}
}]), t.xPushCollection([{

id: n + "_image",
type: PropertyBarControlTypeEnum.image,
data: {

    tooltip: ResourceManager.getString("plugin_scaling_" + n),
    src: this._imageURI[n]
}
}]);
var o = !1;
e.isComponentEnabled(n)  ||  (o = !0), t.xPushCollection([{

        id: n + "_image_button",
        type: PropertyBarControlTypeEnum.imageButton,
        data: {

            asyncParam: this._getComponentMaterialThumbnail(e, n),
            hidden: o,
            onclick: this._onEditMaterialClilcked.bind(this, n)
        }
}])
}
}), this), t.xPushCollection([{

    type: PropertyBarControlTypeEnum.divider
}, {

id: "curtain_complete_button",
type: PropertyBarControlTypeEnum.button,
data: {

    disabled: !1,
    text: ResourceManager.getString("plugin_curtain_cloth_complete"),
    primary: "btn-default",
    onclick: function() {

        this._cmdMgr.receive(r.CommandMessageEnum.Complete)
    }.bind(this)
}
}, {

id: "curtain_cancel_button",
type: PropertyBarControlTypeEnum.button,
data: {

    disabled: !1,
    text: ResourceManager.getString("cancel"),
    primary: "btn-default",
    onclick: function() {

        this._cmdMgr.receive(r.CommandMessageEnum.Cancel)
    }.bind(this)
}
}]), t
}
}, {

key: "_getComponentLabelText",
value: function(e) {

    var t = "";
    switch (e) {

        case HSCore.Model.CurtainComponentEnum.Side:
        t = "plugin_scaling_curtain_side";
        break;
        case HSCore.Model.CurtainComponentEnum.Loop:
        t = "plugin_scaling_curtain_loop";
        break;
        case HSCore.Model.CurtainComponentEnum.Screen:
        t = "plugin_scaling_curtain_screen";
        break;
        case HSCore.Model.CurtainComponentEnum.Rail:
        t = "plugin_scaling_curtain_rail"
    }
return ResourceManager.getString(t)
}
}, {

key: "_getComponentMaterialMeta",
value: function(e, t) {

    var n = e.getMaterial(t);
    return n ? n.metadata : null
}
}, {

key: "_getComponentMaterialThumbnail",
value: function(e, t) {

    var n = e.getMaterial(t);
    return n ? this._app.catalogManager.getProductBySeekId(n.seekId).then((function(e) {

        return {

            imgSrc: e.thumbnail
        }
})) : Promise.resolve({

imgSrc: this._materialNoneImgUrl
})
}
}, {

key: "_onEditMaterialClilcked",
value: function(e) {

    var t, n;
    switch (e) {

        case HSCore.Model.CurtainComponentEnum.Rail:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_rail;
        break;
        case HSCore.Model.CurtainComponentEnum.Screen:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_screen;
        break;
        case HSCore.Model.CurtainComponentEnum.Side:
        t = HSCatalog.CategoryTypeEnum.ext_curtain;
        break;
        case HSCore.Model.CurtainComponentEnum.Loop:
        default:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_cloth
    }
HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((n = [{

        categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
        filters: {
        }
}])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), this._catalogPlugin.openIndependentPanel({

types: t,
optionFilters: n,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
mydata: {

    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
}
}), this._cmdMgr.receive(r.CommandMessageEnum.EditComponent, {

component: e
})
}
}, {

key: "_onEditMaterialClilckedForPropertyBar",
value: function(e) {

    var t, n, a, o = this;
    switch (e) {

        case HSCore.Model.CurtainComponentEnum.Rail:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_rail, n = "07acf354-2510-4b4a-a584-3b6b6bd6d72e";
        break;
        case HSCore.Model.CurtainComponentEnum.Screen:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_screen, n = "082b8cb3-a3f6-45ce-a6bf-6b40ea7c31bd";
        break;
        case HSCore.Model.CurtainComponentEnum.Side:
        t = HSCatalog.CategoryTypeEnum.ext_curtain, n = "5d6bead7-df6b-4e3b-9f64-37b738c2a280";
        break;
        case HSCore.Model.CurtainComponentEnum.Loop:
        default:
        t = HSCatalog.CategoryTypeEnum.ext_curtain_cloth
    }
HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((a = [{

        categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
        filters: {
        }
}])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var i = this.entity.getMaterial(e);
i ? this._app.catalogManager.getProductBySeekId(i.seekId).then((function(e) {

    o._catalogPlugin.openIndependentPanel({

        types: t,
        optionFilters: a,
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    },
query: {

    seekId: i.seekId,
    categoryId: e  &&  e.categories  &&  e.categories.length ? e.categories[0] : ""
}
})
})).catch((function(e) {

o._catalogPlugin.openIndependentPanel({

    types: t,
    optionFilters: a,
    sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
    mydata: {

        modelSearchFilter: {

            sceneType: HSApp.Catalog.DataConfig.SceneType.Material
        }
}
})
})) : this._catalogPlugin.openIndependentPanel({

types: t,
optionFilters: a,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
mydata: {

    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
},
query: {

    categoryId: n  ||  ""
}
}), this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this);
var r = this._cmdMgr,
s = r.createCommand(HSFPConstants.CommandType.EditCurtain, [this.entity, this._catalogPlugin]);
r.execute(s), this._cmdMgr.receive(l.EditCurtainCommandMessageEnum.EditComponent, {

    component: e
})
}
}, {

key: "_onIndependentHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this._catalogPlugin.signalIndependentHidden.unlisten(this._onIndependentHidden, this), this._cmdMgr.receive(l.EditCurtainCommandMessageEnum.Complete))
}
}, {

key: "_onCurtainMaterialChanged",
value: function(e) {

    var t = e.data,
    n = e.target,
    a = t.component,
    o = a + "_image_button",
    i = this._contextualToolsPlugin.getStatusBarControlById(o);
    i  &&  i.update({

        asyncParam: this._getComponentMaterialThumbnail(n, a)
    })
}
}, {

key: "_onRefreshBar",
value: function(e) {

    e.data;
    var t = e.target;
    this._populateCommandStatusBarItems(t)
}
}, {

key: "_onComponentDisabled",
value: function(e) {

    var t = e.data,
    n = (e.target, t.component),
    a = n + "_image_button",
    o = this._contextualToolsPlugin.getStatusBarControlById(a);
    o  &&  o.update({

        hidden: !0
    });
var i = "show_" + n,
r = this._contextualToolsPlugin.getStatusBarControlById(i);
r  &&  r.update({

    status: CCheckBox.StatusEnum.unchecked
})
}
}, {

key: "_onComponentEnabled",
value: function(e) {

    var t = e.data,
    n = (e.target, t.component),
    a = n + "_image_button",
    o = this._contextualToolsPlugin.getStatusBarControlById(a);
    o  &&  o.update({

        hidden: !1
    });
var i = "show_" + n,
r = this._contextualToolsPlugin.getStatusBarControlById(i);
r  &&  r.update({

    status: CCheckBox.StatusEnum.checked
})
}
}])
}()
}
