/**
 * Module: module_386757
 * Original ID: 386757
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
l = a(n(215750)),
s = n(881551);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var p = "plugin_contentmaterialreplace_toobar_origin_material/plugin_item_recovery_selected_part_material";
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, i.default)(this, e), this._handler = t.handler, this._app = t.app, this._contextualToolsPlugin = t.contextualToolsPlugin, this._catalogPlugin = t.catalogPlugin, this._toolbarPlugin = t.toolbarPlugin, this._resizeWidgetPlugin = t.resizeWidgetPlugin, this._viewSwitchPlugin = t.viewSwitchPlugin, this._toolbarId = "contentmaterialreplace", this.isShow = !0, this.initToolbar(), this._selectedEntity = void 0, this._oldMaterialdataMap = void 0, this._oldRightPropertyBarMap = void 0, this.isMaterialReplaceByDragging = !0, this._signalHook = new HSCore.Util.SignalHook(this), this._rightPropertyBar = new l.default(t), this.contentPBRMaterialReplaceStyler = new s.ContentPBRMaterialReplaceStyler
    }), [{

        key: "enterStyler",
        value: function() {

            var e;
            this.activateToolbar(), $(".dialogToolbarTips").show();
            var t = HSApp.Catalog.CatalogSignalManager.getInstance();
            if (this._signalHook.listen(t.signalItemClicked, this.onCatalogItemClick), this._signalHook.listen(t.signalIndependentPanelShow, this._onMaterialReplace), this._signalHook.listen(this._app.selectionManager.signalSelectionChanged, this._onSelectionChanged), this.initRightBar(), !((null   == =  (e = adskUser.checkBenefit("whiteLabel", "oldMaterialReplace"))  ||  void 0   == =  e ? void 0 : e.useful)  ||  "A"   == =  HSApp.ABManager.getBucket("abROldMaterialReplace"))  &&  "fp"   == =  HSApp.Config.TENANT) {

                var n, a = (null   == =  (n = this._selectedEntity)  ||  void 0   == =  n  ||  null   == =  (n = n.metadata)  ||  void 0   == =  n ? void 0 : n.attributes)  ||  [];
                this.isPBRModel(a)  &&  this.contentPBRMaterialReplaceStyler.init(this._selectedEntity)
            }
    }
}, {

key: "exitStyler",
value: function() {

    $(".dialogToolbarTips").hide(), this._signalHook.unlistenAll(), this._oldMaterialdataMap = void 0, this.contentPBRMaterialReplaceStyler  &&  this.contentPBRMaterialReplaceStyler.destroy()
}
}, {

key: "_setSelectedEntity",
value: function(e) {

    this._selectedEntity = e, this.recoreStartMaterial()
}
}, {

key: "_onMaterialReplace",
value: function(e) {

    e  &&  e.data  &&  (this.isMaterialReplaceByDragging = !e.data.isShowIndependent)
}
}, {

key: "getMaterialMap",
value: function(e) {

    var t = new Map;
    return e.getMaterialList().forEach((function(e) {

        t.set(e[0], e[1]  &&  e[1].clone())
    })), t
}
}, {

key: "recoreStartMaterial",
value: function() {

    this._oldMaterialdataMap = this.getMaterialMap(this._selectedEntity)
}
}, {

key: "onCatalogItemClick",
value: function(e) {

    var t = e.data,
    n = this._app.cmdManager;
    if (n.current  &&  n.cancel(), this.isMaterialReplaceByDragging) {

        this._app.selectionManager.unselectAll();
        var a = n.createCommand(HSFPConstants.CommandType.ContentMaterialMoveReplace, [this._selectedEntity, t, this]);
        n.execute(a)
    } else {

    var o = this._app.selectionManager.selected(!1)[0];
    if (!o) {

        var i = ResourceManager.getString("material_replace_no_selected_livehint");
        return void LiveHint.show(i, 4500, void 0, {

            canclose: !0
        })
}
var r = o.meshName;
if (r) {

    var l = HSCore.Material.Util.getMaterialData(t);
    this.commit(r, l)
}
}
}
}, {

key: "initRightBar",
value: function() {

    this._rightPropertyBar.init(this._selectedEntity)
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    var t = this._app.selectionManager.selected(!1)[0];
    if (this.updateToolbarResetItems([p], [!(!t  ||  !t.meshName)]), t) {

        var n = t.meshName;
        if (n) {

            var a = this._selectedEntity.getMaterial(n);
            a  &&  a.seekId  &&  this._app.pluginManager.getPlugin(HSFPConstants.PluginType.ContentMaterialReplace).signalContentMeshSelected.dispatch({

                seekId: a.seekId
            })
    }
}
}
}, {

key: "commit",
value: function(e, t) {

    var n = this._app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialReplace, [this._selectedEntity, e, t]);
    if (n) {

        this._app.cmdManager.execute(n);
        var a = ["plugin_contentmaterialreplace_toobar_all_recovery", "plugin_contentmaterialreplace_toobar_origin_material", p];
        this.updateToolbarResetItems(a, [!0, !0])
    }
this._app.cmdManager.complete()
}
}, {

key: "resetAll",
value: function() {

    var e = this.getMaterialMap(this._selectedEntity);
    if (e.size   == =  this._oldMaterialdataMap.size) {

        var t, n = !0,
        a = c(this._oldMaterialdataMap);
        try {

            for (a.s(); !(t = a.n()).done;) {

                var i = (0, o.default)(t.value, 2),
                r = i[0],
                l = i[1],
                s = e.get(r);
                if (!s) {

                    n = !1;
                    break
                }
            if (l.seekId  ! ==   s.seekId) {

                n = !1;
                break
            }
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
if (n) {

    var u = ResourceManager.getString("material_replace_no_changed_livehint");
    return void LiveHint.show(u, 4500, void 0, {

        canclose: !0
    })
}
}
var p = 0  ! ==   this._oldMaterialdataMap.size ? this._oldMaterialdataMap.keys() : e.keys(),
d = this._app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialResetAll, [this._selectedEntity, this._oldMaterialdataMap, p]);
if (d) {

    this._app.cmdManager.execute(d);
    this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery", "plugin_contentmaterialreplace_toobar_origin_material"], [!1, !0])
}
this._app.cmdManager.complete()
}
}, {

key: "resetDefaultMaterial",
value: function(e) {

    var t = new Map,
    n = this.getMaterialMap(this._selectedEntity);
    if (0  ! ==   n.size) {

        var a = e  ||  n.keys(),
        o = this._app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialResetAll, [this._selectedEntity, t, a]);
        if (o) {

            this._app.cmdManager.execute(o);
            n = this.getMaterialMap(this._selectedEntity), this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery", "plugin_contentmaterialreplace_toobar_origin_material"], [!0, n.size > 0])
        }
    this._app.cmdManager.complete()
} else {

var i = ResourceManager.getString("material_replace_default_material_livehint");
LiveHint.show(i, 4500, void 0, {

    canclose: !0
})
}
}
}, {

key: "updateToolbarResetItems",
value: function(e, t) {

    var n = this;
    e.forEach((function(e, a) {

        var o = n._toolbarPlugin.getItem(e, n._toolbarId);
        o  &&  (t[a] ? o.enable() : o.disable())
    }))
}
}, {

key: "initToolbar",
value: function() {

    var e = this,
    t = {

        addItems: [
            [{

                    name: "plugin_layeredit_toolbar_divider_1",
                    type: "divider",
                    order: 101
                }, ""],
        [{

                type: "divider",
                name: "toolbar_content_styler_divider_2",
                order: 250
            }, ""],
    [{

            type: "button",
            label: ResourceManager.getString("plugin_contentmaterialreplace_toobar_all_recovery"),
            name: "plugin_contentmaterialreplace_toobar_all_recovery",
            icon: "hs_toolbar_quanbuhuifu",
            tooltip: ResourceManager.getString("plugin_contentmaterialreplace_toobar_all_recovery"),
            order: 500,
            onclick: function(t) {

                e.resetAll()
            }
    }, ""],
[{

        type: "folder",
        label: ResourceManager.getString("plugin_contentmaterialreplace_toobar_origin_material"),
        name: "plugin_contentmaterialreplace_toobar_origin_material",
        icon: "hs_toolbar_chushisucai",
        order: 550,
        submenu: [{

                type: "button",
                label: ResourceManager.getString("plugin_item_recovery_all_material"),
                name: "plugin_item_recovery_all_material",
                onclick: function(t) {

                    e.resetDefaultMaterial()
                }
        }, {

        type: "button",
        label: ResourceManager.getString("plugin_item_recovery_selected_part_material"),
        name: "plugin_item_recovery_selected_part_material",
        onclick: function(t) {

            var n = e._app.selectionManager.selected(!1)[0];
            n  &&  n.meshName  &&  e.resetDefaultMaterial([n.meshName])
        }
}]
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("toolBar_material_brush"),
        name: "toolBar_material_brush",
        icon: "hs_toolbar_caizhishua",
        tooltip: ResourceManager.getString("toolBar_material_brush"),
        order: 600,
        command: HSFPConstants.CommandType.MaterialBrush,
        hotkey: {

            win: ["b", "ctrl+b"],
            mac: ["b", "meta+b"]
        },
    onclick: function() {

        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).enterMaterialBrush()
    }.bind(this)
}, ""]
],
includeItems: ["toolBar_undo", "toolBar_redo"]
};
this._toolbarPlugin.addLinkedToolbar(this._toolbarId, "default", t)
}
}, {

key: "showRightBar",
value: function() {

    this.isShow = !0
}
}, {

key: "hideRightBar",
value: function() {

    this.isShow = !1
}
}, {

key: "activateToolbar",
value: function() {

    this._toolbarPlugin.activateToolbar(this._toolbarId);
    var e = [!1, !0, !1];
    0   == =  this._oldMaterialdataMap.size  &&  (e[1] = !1);
    var t = this._app.selectionManager.selected(!1)[0];
    t  &&  t.meshName  &&  (e[2] = !0), this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery", "plugin_contentmaterialreplace_toobar_origin_material", "plugin_contentmaterialreplace_toobar_origin_material/plugin_item_recovery_selected_part_material"], e)
}
}, {

key: "isPBRModel",
value: function(e) {

    var t, n = e.find((function(e) {

        return "attr-gltf-app-status"   == =  e.id
    }));
if (n  &&  (null  ==  n  ||  null   == =  (t = n.values)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

    return "attr-gltf-app-status-active"   == =  e.id
})))) {

var a, o = e.find((function(e) {

    return "attr-mdl-app-status"   == =  e.id
}));
if (o)
if (null  ==  o  ||  null   == =  (a = o.values)  ||  void 0   == =  a ? void 0 : a.find((function(e) {

    return "attr-mdl-app-status-active"   == =  e.id
}))) return !0
}
return !1
}
}])
}()
}
