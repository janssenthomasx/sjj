/**
 * Module: module_711277
 * Original ID: 711277
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(769107)),
s = n(12825),
c = d(n(561622)),
u = d(n(654246)),
p = n(81172);

function d(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return (d = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i, r, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
})(e, t)
}
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.app;
            var t = e.dependencies;
            this.registerCommands(), this.registerTransactions(), this.registerEnvironments(t), this._fromEnvironmentId = void 0, this._templateEntity = void 0
        }
}, {

key: "getTemplateEntity",
value: function() {

    return this._templateEntity
}
}, {

key: "setTemplateEntity",
value: function(e) {

    this._templateEntity = e
}
}, {

key: "registerCommands",
value: function() {

    var e = this.app.cmdManager;
    e.register(HSFPConstants.CommandType.ApplyGeometryMaterialToPocket, c.default), e.register(HSFPConstants.CommandType.ApplyGeometryMaterialToOpening, u.default)
}
}, {

key: "registerTransactions",
value: function() {

    var e = this.app.transManager;
    e.register(HSFPConstants.RequestType.ApplyGeometryMaterialToPocket, c.ApplyGeometryMaterialToPocketRequest), e.register(HSFPConstants.RequestType.ApplyGeometryMaterialToSill, p.ApplyGeometryMaterialToSillRequest), e.register(HSFPConstants.RequestType.ApplyGeometryMaterialToOpening, u.ApplyGeometryMaterialToOpeningRequest)
}
}, {

key: "registerEnvironments",
value: function(e) {

    var t = e[HSFPConstants.PluginType.ContextualTools],
    n = e[HSFPConstants.PluginType.PropertyBar],
    a = e[HSFPConstants.PluginType.Toolbar],
    o = e[HSFPConstants.PluginType.Catalog],
    i = e[HSFPConstants.PluginType.LeftMenu],
    r = e[HSFPConstants.PluginType.RightMenu],
    l = e["hsw.plugin.resizewidget.Plugin"],
    c = e[HSFPConstants.PluginType.ViewSwitch],
    u = e[HSFPConstants.PluginType.PageHeader],
    p = new s.OpeningStylerEnv({

        contextualToolsPlugin: t,
        propertyBarPlugin: n,
        toolbarPlugin: a,
        catalogPlugin: o,
        leftMenuPlugin: i,
        rightMenuPlugin: r,
        resizeWidgetPlugin: l,
        viewSwitchPlugin: c,
        pageheaderPlugin: u,
        handler: this,
        app: this.app
    });
this.app.registerEnvironment(HSFPConstants.Environment.OpeningStyler, p)
}
}, {

key: "onPopulateRightPropertyBar",
value: function(e) {

    if (!this.app.is3DViewActive()) {

        var t = this.app.selectionManager.selected();
        if (1   == =  t.length  &&  (t[0] instanceof HSCore.Model.Door  ||  t[0] instanceof HSCore.Model.Window)) {

            var n = e.data.rightPropertyItems,
            a = this.getRightPropertyBarItem(t[0]);
            n.xInsertCollection(n.length, a)
        }
}
}
}, {

key: "getRightPropertyBarItem",
value: function(e) {

    var t = this,
    n = [],
    a = "",
    o = "";
    switch (e.Class) {

        case HSConstants.ModelClass.NgDoor:
        a = "plugin_contentstyler_apply_to_other_door", o = "plugin/contentstyler/res/ImgContentStyler/replacedoors.svg";
        break;
        case HSConstants.ModelClass.NgWindow:
        a = "plugin_contentstyler_apply_to_other_window", o = "plugin/contentstyler/res/ImgContentStyler/replacewindows.svg"
    }
return n.push({

    id: "applyContentStyleBtn",
    label: "",
    className: "applyContent",
    isApplyToAllBtnCard: !0,
    items: [{

            id: "selectConentsToApply",
            type: PropertyBarControlTypeEnum.button,
            order: 100,
            data: {

                className: "applyContent",
                icon: o,
                text: ResourceManager.getString(a),
                disabled: !1,
                onclick: function(n) {

                    t.app.selectionManager.unselect(e), t.setTemplateEntity(e), t.startStyler()
                }
        }
}]
}), n
}
}, {

key: "applyStyle",
value: function(e, t) {

    var n = l.default.createStyler(this._templateEntity, t);
    n  &&  (n.applyStyle(e), n.cleanUp())
}
}, {

key: "startStyler",
value: function() {

    var e = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    e  &&  e.cancelSingleRoom();
    var t = l.default.getStylerEnv(this._templateEntity);
    t  &&  (this._fromEnvironmentId = this.app.activeEnvironmentId, this.app.activateEnvironment(t))
}
}, {

key: "exitStyler",
value: function() {

    this.app.activateEnvironment(this._fromEnvironmentId), this._fromEnvironmentId = void 0
}
}])
}()
}
