/**
 * Module: OpeningStylerEnv
 * Original ID: 12825
 * Exports: OpeningStylerEnv
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningStylerEnv = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = a(n(828941)),
p = a(n(375483)),
d = a(n(916746));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function m(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.OpeningStylerEnv = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e.app]))._handler = e.handler,
        n._contextualToolsPlugin = e.contextualToolsPlugin,
        n._propertyBarPlugin = e.propertyBarPlugin,
        n._catalogPlugin = e.catalogPlugin,
        n._menuPlugin = e.leftMenuPlugin,
        n._resizeWidgetPlugin = e.resizeWidgetPlugin,
        n._viewSwitchPlugin = e.viewSwitchPlugin,
        n._pageheaderPlugin = e.pageheaderPlugin,
        n._freezeEntities = new Set,
        n._hiddenOpenings = new Set,
        n._targetOpenings = new Set,
        n._unselectableOpenings = new Set,
        n._hiddenContents = new Set,
        n._displayList = new Map,
        n._styler = new u.default({

            app: n._app,
            handler: n._handler,
            toolbarPlugin: e.toolbarPlugin,
            displayList: n._displayList
        }),
    n._maskOptions = {

        type: "rect",
        x: -2e4,
        y: -2e4,
        width: 4e4,
        height: 4e4,
        fill: "#e1e3e4",
        opacity: .7
    },
n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function() {

            m(t, "onActivate", this, 3)([]), this._catalogPlugin.toggleCatalog(!1), this._viewSwitchPlugin.hide(), this._menuPlugin.disableLeftMenu(), this._pageheaderPlugin.beforeEnterEnv(this.getPageHeaderCompleteBtn(), "left"), this._hidePropertyBar(), this._app.hotkey.disable("tab", HSFPConstants.Environment.OpeningStyler), this._hideLayerEditor(), this._prepareContents(), this._styler.enterStyler()
        }
}, {

key: "onDeactivate",
value: function() {

    this._catalogPlugin.toggleCatalog(!0), this._viewSwitchPlugin.show(), this._menuPlugin.enableLeftMenu(), this._pageheaderPlugin.afterOuterEnv(), this._showPropertyBar(), this._showLayerEditor(), this._restoreContents(), this._styler.exitStyler(), m(t, "onDeactivate", this, 3)([])
}
}, {

key: "getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = {

        envName: ResourceManager.getString("plugin_contentstyler_attibutes_done"),
        handleClick: function() {

            var t = e._handler.getTemplateEntity(),
            n = e._styler.getTargetEntities();
            t  &&  n.length ? e._handler.applyStyle(n, {

                entire: !0
            }) : LiveHint.hide(), e._handler.exitStyler()
    }
};
return {

    getRenderItem: function() {

        return React.createElement(d.default, {

            data: t
        })
}
}
}
}, {

key: "_hidePropertyBar",
value: function() {

    this._contextualToolsPlugin.hideStatusBar(), this._propertyBarPlugin.hide(), this._resizeWidgetPlugin.animateHide(!1)
}
}, {

key: "_showPropertyBar",
value: function() {

    this._contextualToolsPlugin.showStatusBar(), this._propertyBarPlugin.show(), this._resizeWidgetPlugin.animateShow(!1)
}
}, {

key: "_hideLayerEditor",
value: function() {

    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    e  &&  e.canShow()  &&  e.hide()
}
}, {

key: "_showLayerEditor",
value: function() {

    var e = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit);
    e  &&  e.canShow()  &&  e.show()
}
}, {

key: "_prepareContents",
value: function() {

    var e = this;
    this._app.floorplan.forEachWall((function(t) {

        t.isFlagOff(HSCore.Model.EntityFlagEnum.freezed)  &&  (t.setFlagOn(HSCore.Model.EntityFlagEnum.freezed, !0), e._freezeEntities.add(t))
    })), this._app.floorplan.forEachOpening((function(t) {

    if (t.isFlagOff(HSCore.Model.EntityFlagEnum.freezed)  &&  (t.setFlagOn(HSCore.Model.EntityFlagEnum.freezed, !0), e._freezeEntities.add(t)), t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  (t.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !1), e._hiddenOpenings.add(t)), e._styler.isOpeningStylerContent(t)) e._replaceDisplayObject(t), e._targetOpenings.add(t);
    else {

        if (t.isFlagOn(HSCore.Model.EntityFlagEnum.unselectable)) return;
        t.setFlagOn(HSCore.Model.EntityFlagEnum.unselectable, !0), e._unselectableOpenings.add(t)
    }
})), this._app.floorplan.forEachContent((function(t) {

t.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  (t.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !0), e._hiddenContents.add(t))
}));
var t = this._handler.getTemplateEntity();
this._replaceDisplayObject(t, !0)
}
}, {

key: "_restoreContents",
value: function() {

    this._freezeEntities.forEach((function(e) {

        e.setFlagOff(HSCore.Model.EntityFlagEnum.freezed, !0)
    })), this._hiddenOpenings.forEach((function(e) {

    e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !1)
})), this._targetOpenings.forEach((function(e) {

e.setFlagOff(HSCore.Model.ContentFlagEnum.replace, !0)
})), this._unselectableOpenings.forEach((function(e) {

e.setFlagOff(HSCore.Model.EntityFlagEnum.unselectable, !0)
})), this._hiddenContents.forEach((function(e) {

e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !0)
}));
var e = this._app.getActive2DView();
this._displayList.forEach((function(t) {

    e.removeElementFromLayer(t), t.clear()
})), this._freezeEntities.clear(), this._hiddenOpenings.clear(), this._unselectableOpenings.clear(), this._hiddenContents.clear(), this._displayList.clear()
}
}, {

key: "_replaceDisplayObject",
value: function(e, t) {

    var n = this._app.getActive2DView(),
    a = new p.default(n.context, void 0, n.displayLayers.temp, e, {

        isTemplate: t
    });
a.init(), a.draw(), this._displayList.set(e.ID, a)
}
}])
}(HSApp.Environment.CanvasMaskEnv)
}
