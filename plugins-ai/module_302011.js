/**
 * Module: module_302011
 * Original ID: 302011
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
l = a(n(136737)),
s = a(n(916746));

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
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, i.default)(this, e), this.app = void 0, this.camera = void 0, this.session = void 0, this.context = void 0, this.auxCanvas = void 0, this.gizmoManager = void 0, this.toolbarPlugin = void 0, this.catalogPlugin = void 0, this.pageHeaderPlugin = void 0, this.viewSwitchPlugin = void 0, this.resizeWidgetPlugin = void 0, this.contextualToolsPlugin = void 0, this.handler = void 0, this.toolbarId = void 0, this.rightPropertyBar = void 0, this.signalHook = void 0, this.selectedEntity = void 0, this.app = t.app, this.handler = t.handler, this.menuPlugin = t.menuPlugin, this.toolbarPlugin = t.toolbarPlugin, this.catalogPlugin = t.catalogPlugin, this.pageHeaderPlugin = t.pageheaderPlugin, this.viewSwitchPlugin = t.viewSwitchPlugin, this.resizeWidgetPlugin = t.resizeWidgetPlugin, this.contextualToolsPlugin = t.contextualToolsPlugin, this.toolbarId = HSFPConstants.Environment.ContentPartMaterialReplace, this.selectedEntity = void 0, this.oldMateriaDataMap = void 0, this.signalHook = new HSCore.Util.SignalHook(this), this.rightPropertyBar = new l.default(t), this.initToolbar()
    }), [{

        key: "enterStyler",
        value: function() {

            this.hideUIView(), this.activateToolbar(), this.rightPropertyBar.init(this.selectedEntity), this.pageHeaderPlugin.beforeEnterEnv(this.getPageHeaderCompleteBtn(), "left"), this.signalHook.listen(this.catalogPlugin.signalItemClicked, this.onCatalogItemClick).listen(this.menuPlugin.signalPopulateCustomizedItems, this.onPopulateLeftMenu)
        }
}, {

key: "exitStyler",
value: function() {

    this.showUIView(), this.pageHeaderPlugin.afterOuterEnv(), this.signalHook.unlistenAll(), this.oldMateriaDataMap = void 0
}
}, {

key: "hideUIView",
value: function() {

    var e;
    $(".dialogToolbarTips").show(), this.viewSwitchPlugin.hide(), this.resizeWidgetPlugin.animateHide(), null   == =  (e = this.app.secondaryActiveView)  ||  void 0   == =  e  ||  e.hide(), this.contextualToolsPlugin.hideStatusBar(), this.catalogPlugin.toggleCatalog(!1)
}
}, {

key: "showUIView",
value: function() {

    var e;
    this.viewSwitchPlugin.show(), null   == =  (e = this.app.secondaryActiveView)  ||  void 0   == =  e  ||  e.show(), this.resizeWidgetPlugin.animateShow(), this.contextualToolsPlugin.showStatusBar(), this.catalogPlugin.toggleCatalog(!0), $(".dialogToolbarTips").hide()
}
}, {

key: "setSelectedEntity",
value: function(e) {

    this.selectedEntity = e, this.recordStartMaterial()
}
}, {

key: "onPopulateLeftMenu",
value: function(e) {

    e.data.defaultItems = []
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

key: "recordStartMaterial",
value: function() {

    this.oldMateriaDataMap = this.getMaterialMap(this.selectedEntity)
}
}, {

key: "onCatalogItemClick",
value: function(e) {

    var t = e.data,
    n = this.app.cmdManager;
    n.current  &&  n.cancel();
    var a = this.handler.getSelectMeshName();
    if (a) {

        var o = HSCore.Material.Util.getMaterialData(t);
        this.commit(a, o)
    } else {

    var i = ResourceManager.getString("material_replace_no_selected_livehint");
    LiveHint.show(i, 3500, void 0, {

        canclose: !0
    })
}
}
}, {

key: "commit",
value: function(e, t) {

    var n = this.app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialReplace, [this.selectedEntity, e, t]);
    if (n) {

        this.app.cmdManager.execute(n);
        this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery"], [!0])
    }
this.app.cmdManager.complete()
}
}, {

key: "resetAll",
value: function() {

    var e = this.getMaterialMap(this.selectedEntity);
    if (e.size   == =  this.oldMateriaDataMap.size) {

        var t, n = !0,
        a = c(this.oldMateriaDataMap);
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
var p = 0  ! ==   this.oldMateriaDataMap.size ? this.oldMateriaDataMap.keys() : e.keys(),
d = this.app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialResetAll, [this.selectedEntity, this.oldMateriaDataMap, p]);
if (d) {

    this.app.cmdManager.execute(d);
    this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery"], [!1])
}
this.app.cmdManager.complete()
}
}, {

key: "resetDefaultMaterial",
value: function(e) {

    var t = new Map,
    n = this.getMaterialMap(this.selectedEntity);
    if (0  ! ==   n.size) {

        var a = e  ||  n.keys(),
        o = this.app.cmdManager.createCommand(HSFPConstants.CommandType.ContentMaterialResetAll, [this.selectedEntity, t, a]);
        if (o) {

            this.app.cmdManager.execute(o);
            n = this.getMaterialMap(this.selectedEntity), this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery"], [!1])
        }
    this.app.cmdManager.complete()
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

        var o = n.toolbarPlugin.getItem(e, n.toolbarId);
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
        }, ""]
],
includeItems: ["toolBar_undo", "toolBar_redo"]
};
this.toolbarPlugin.addLinkedToolbar(this.toolbarId, "default", t)
}
}, {

key: "activateToolbar",
value: function() {

    this.toolbarPlugin.activateToolbar(this.toolbarId), this.updateToolbarResetItems(["plugin_contentmaterialreplace_toobar_all_recovery"], [!1])
}
}, {

key: "getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = {

        envName: ResourceManager.getString("content_contextmenu_part_material_replace_done"),
        secondName: ResourceManager.getString("content_contextmenu_part_material_replace_done_second_name"),
        secondClass: "customized_second_name",
        handleClick: function() {

            e.handler.exitStyler()
        }
};
return {

    getRenderItem: function() {

        return React.createElement(s.default, {

            data: t
        }, " ")
}
}
}
}])
}()
}
