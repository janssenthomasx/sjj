/**
 * Module: module_75047
 * Original ID: 75047
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = o(n(797560)),
d = o(n(304883)),
p = o(n(916746)),
g = o(n(155906)),
m = o(n(739227)),
h = n(518193);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function y(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var b = (0, u.default)((0, u.default)((0, u.default)({
}, LiveHint.statusEnum.loading, (function() {

var e = ResourceManager.getString("plugin_spacerebuild_save_origin_design_inprogress");
LiveHint.show(e, void 0, void 0, {

    status: LiveHint.statusEnum.loading
})
})), LiveHint.statusEnum.completed, (function() {

var e = ResourceManager.getString("plugin_spacerebuild_save_origin_design_success");
LiveHint.show(e, 3e3, void 0, {

    status: LiveHint.statusEnum.completed
})
})), LiveHint.statusEnum.warning, (function() {

var e = ResourceManager.getString("plugin_spacerebuild_save_origin_design_fail");
LiveHint.show(e, 5e3, void 0, {

    status: LiveHint.statusEnum.warning
})
}));
t.default = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = f(this, t, [e])).menuIdEnum = h.HSApp.Catalog.DataConfig.MenuIdEnum,
        o.toolbarPlugin = void 0,
        o.appCatalogManager = void 0,
        o.toolbarId = void 0,
        o.originalAccessoryAssetId = void 0,
        o.preEnvironmentId = void 0,
        o.preAssetId = void 0,
        o.escEnvironment = void 0,
        o.executeSaveOriginExtend = void 0,
        o.toolbarCreated = void 0,
        o.toolbarPlugin = n[HSFPConstants.PluginType.Toolbar],
        o.appCatalogManager = h.HSApp.Catalog.Manager,
        o.toolbarId = o.id,
        o.save = o.save.bind(o),
        o
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function(e) {

            var n = e.originalAccessoryAssetId,
            o = e.preEnvironmentId,
            a = e.preAssetId,
            i = e.escEnvironment,
            r = e.executeSaveOriginExtend;
            y(t, "onActivate", this, 3)([]), n  &&  (this.originalAccessoryAssetId = n), o  &&  (this.preEnvironmentId = o), a  &&  (this.preAssetId = a), i  &&  (this.escEnvironment = i), r  &&  (this.executeSaveOriginExtend = r), this._actiateAfterOpen()
        }
}, {

key: "_actiateAfterOpen",
value: function() {

    this.id   == =  this._app.activeEnvironmentId  &&  (this.initToolbar(), this.initCatalog(), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).beforeEnterEnv(this._getPageHeaderCompleteBtn(), "left"), this.toolbarPlugin.activateToolbar(this.toolbarId))
}
}, {

key: "initCatalog",
value: function() {

    var e = this.id;
    this.appCatalogManager.registerEnv(e)  ||  (this.appCatalogManager.registerPageMap(this._getCatalogPageMap()), this.appCatalogManager.setMenuData(this._getEntryData()));
    var t = document.querySelector(".catalogLibContainer");
    this.appCatalogManager.showCatalog(t)
}
}, {

key: "initToolbar",
value: function() {

    if (!this.toolbarCreated) {

        var e = {

            excludeItems: ["toolBar_file", "toolBar_save", "toolBar_root_divider1", "toolBar_material_brush", "toolBar_assistant", "toolBar_create_room", "toolBar_root_divider2", "toolBar_construction", "toolBar_export", "toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_root_divider_render", "toolbar_viewOptions/toolBar_toggle2DPrecisionLocationMode", "toolbar_viewOptions/toolBar_toggle3DPrecisionLocationMode"],
            addItems: [
                [{

                        name: "toolBar_origin_design_save",
                        type: "button",
                        order: 150,
                        label: ResourceManager.getString("toolBar_save"),
                        icon: "hs_toolbar_baocun",
                        hotkey: {

                            win: "ctrl+s",
                            mac: "meta+s"
                        },
                    onclick: this.save
                }, ""],
        [{

                name: "toolBar_origin_design_save",
                type: "button",
                order: 600,
                label: ResourceManager.getString("toolBar_save"),
                icon: "hs_toolbar_baocun",
                hotkey: {

                    win: "ctrl+s",
                    mac: "meta+s"
                },
            onclick: this.save
        }, "toolBar_file"]
]
};
this.toolbarPlugin.addLinkedToolbar(this.toolbarId, this.toolbarPlugin.ToolbarIdEnum.DEFAULT_TOOLBAR_ID, e), this.toolbarCreated = !0
}
}
}, {

key: "save",
value: function() {

    this.executeSaveOriginExtend(this.originalAccessoryAssetId, this.saveOriginDesgin.bind(this))
}
}, {

key: "onDeactivate",
value: function() {

    y(t, "onDeactivate", this, 3)([]), this._app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin").setAutoSaveOn(!0), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).afterOuterEnv()
}
}, {

key: "saveOriginDesgin",
value: function() {

    var e = this;
    return this.showLiveHint(LiveHint.statusEnum.loading), new Promise((function(t, n) {

        m.default.save(e.originalAccessoryAssetId).then((function(n) {

            n.isSave ? e.showLiveHint(LiveHint.statusEnum.completed) : e.showLiveHint(LiveHint.statusEnum.warning), t({

                saveOK: !0
            })
    })).catch((function() {

    e.showLiveHint(LiveHint.statusEnum.warning), n({

        saveOK: !1
    })
}))
}))
}
}, {

key: "filterLeftItems",
value: function(e) {

    var t = {

        platformAdvanced: !0,
        contentmaterialreplace: !0,
        ceilingAdvanced: !0,
        editMaterialButton: !0,
        customizedFeatureModel: !0,
        walldecorationAdvanced: !0,
        applystyle: !0,
        replace: !0
    };
return e.filter((function(e) {

    return !0  ! ==   t[e.id]
}))
}
}, {

key: "esc",
value: function() {

    var e = this,
    t = ResourceManager.getString("load_product_start");
    LiveHint.show(t, 6e3, void 0, {

        status: LiveHint.statusEnum.loading
    }), setTimeout((function() {

    e._app.activateEnvironment(e.preEnvironmentId), e.escEnvironment  &&  e.escEnvironment(), LiveHint.hide()
}), 20)
}
}, {

key: "_getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = {

        envName: ResourceManager.getString("plugin_spacerebuild_menuitem_edit_origin_design_done"),
        handleClick: function() {

            e.executeSaveOriginExtend(e.originalAccessoryAssetId, (function() {

                e.saveOriginDesgin().then((function() {

                    e.esc()
                }))
        }), (function() {

        e.esc()
    }))
}
};
return {

    getRenderItem: function() {

        return d.default.createElement(p.default, {

            data: t
        }, " ")
}
}
}
}, {

key: "showLiveHint",
value: function(e) {

    var t = b[e];
    t  &&  t()
}
}, {

key: "_getCatalogPageMap",
value: function() {

    var e = new Map;
    return e.set(this.menuIdEnum.draw, d.default.createElement(g.default, null)), e
}
}, {

key: "_getEntryData",
value: function() {

    return [{

            id: this.menuIdEnum.draw,
            icon: "hs_catalog_cebianlan_huahuxing1",
            text: ResourceManager.getString("catalog_draw_room"),
            data: [{

                    id: this.menuIdEnum.draw,
                    name: ""
                }],
        selectCategoryId: this.menuIdEnum.draw,
        isSelected: !0
    }]
}
}, {

key: "getViewOptions",
value: function() {

    return this.active ? {

        viewOptions2D: this.get2DViewOptions(),
        viewOptions3D: this.get3DViewOptions(),
        secondaryViewOptions: this.getSecondaryViewOptions(),
        showTip: !0,
        showPopOver: !0
    } : []
}
}, {

key: "get2DViewOptions",
value: function() {

    var e = this,
    t = this._app.appSettings,
    n = this._app.primaryViewMode,
    o = [{

            id: h.HSApp.View.ViewModeEnum.Plane,
            enableSwitchTip: n   == =  h.HSApp.View.ViewModeEnum.Plane,
            icons: [{

                    id: "planeIcon",
                    fieldName: "icon"
                }, {

                id: "planeActiveIcon",
                fieldName: "iconActive"
            }],
    strings: [{

            id: "contextmenu_viewmode_plane",
            fieldName: "label",
            hotKey: "1"
        }, {

        id: "contextmenu_switch_viewmode_plane",
        fieldName: "autoSwitchTip"
    }]
}, {

id: h.HSApp.View.ViewModeEnum.RCP,
enableSwitchTip: n   == =  h.HSApp.View.ViewModeEnum.RCP,
icons: [{

        id: "rcpIcon",
        fieldName: "icon"
    }, {

    id: "rcpActiveIcon",
    fieldName: "iconActive"
}],
strings: [{

        id: "contextmenu_viewmode_rcp",
        fieldName: "label",
        hotKey: "2"
    }, {

    id: "contextmenu_switch_viewmode_rcp",
    fieldName: "autoSwitchTip"
}]
}, {

id: h.HSApp.View.ViewModeEnum.Elevation,
enableSwitchTip: n   == =  h.HSApp.View.ViewModeEnum.Elevation,
view: "3D",
strings: [{

        id: "contextmenu_viewmode_elevation",
        fieldName: "label",
        hotKey: "5"
    }, {

    id: "contextmenu_switch_viewmode_elevation",
    fieldName: "autoSwitchTip"
}]
}].filter((function(e) {

return t.viewModeOptions.includes(e.id)
})),
a = {
};
return this._app.is3DViewActive()  &&  n  ! ==   h.HSApp.View.ViewModeEnum.Elevation ? a[this.laster2DdefaultKey] = 1 : (a[n] = 1, this.laster2DdefaultKey = n), o.sort((function(e, t) {

    return a[t.id]  ||  0 - a[e.id]  ||  0
})), [{

    type: "nottoplevel",
    id: "viewModeDropdown",
    order: 50,
    data: {

        options: o,
        defaultKey: n,
        onchange: function(t, n, o) {

            if (n  !=  h.HSApp.View.ViewModeEnum.Elevation) return o(t, n);
            e.toElevation(t, n, o)
        },
    isExtendsChange: !0
}
}]
}
}, {

key: "get3DViewOptions",
value: function() {

    var e = this._app.primaryViewMode,
    t = {

        id: h.HSApp.View.ViewModeEnum.FirstPerson,
        enableSwitchTip: e   == =  h.HSApp.View.ViewModeEnum.FirstPerson,
        icons: [{

                id: "roamingIcon",
                fieldName: "icon"
            }, {

            id: "roamingActiveIcon",
            fieldName: "iconActive"
        }],
strings: [{

        id: "view_resizeWidget_roam",
        fieldName: "label",
        hotKey: "4"
    }, {

    id: "view_switch_firstperson_tooltip",
    fieldName: "autoSwitchTip"
}]
},
n = {

    id: h.HSApp.View.ViewModeEnum.OrbitView,
    enableSwitchTip: e   == =  h.HSApp.View.ViewModeEnum.OrbitView,
    icons: [{

            id: "firstpersonIcon",
            fieldName: "icon"
        }, {

        id: "firstpersonActiveIcon",
        fieldName: "iconActive"
    }],
strings: [{

        id: "view_resizeWidget_resize_3D",
        fieldName: "label",
        hotKey: "3"
    }, {

    id: "view_switch_orbitview_tooltip",
    fieldName: "autoSwitchTip"
}]
},
o = this.viewMode3D;
return o   == =  h.HSApp.View.ViewModeEnum.Elevation ? o = this.lasterViewMode3D  ||  o : this.lasterViewMode3D = this.viewMode3D, [{

        type: "nottoplevel",
        id: "viewModeDropdown",
        order: 55,
        data: {

            options: o   == =  h.HSApp.View.ViewModeEnum.OrbitView ? [n, t] : [t, n],
            defaultKey: e
        }
}]
}
}])
}(h.HSApp.Environment.CommonEnvironment)
}
