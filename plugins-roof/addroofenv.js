/**
 * Module: AddRoofEnv
 * Original ID: 207983
 * Exports: ENAddRoofStatus, AddRoofEnv
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ENAddRoofStatus = t.AddRoofEnv = void 0;
var r = a(n(797560)),
o = a(n(126007)),
i = a(n(474653)),
s = a(n(713688)),
l = a(n(690294)),
u = a(n(684190)),
c = a(n(999944)),
d = n(635589),
p = n(518193),
f = a(n(864193)),
g = a(n(624969));

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function m(e, t, n) {

    return t = (0, i.default)(t),
    (0, o.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}

function S(e, t, n, a) {

    var r = (0, s.default)((0, i.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var b = t.ENAddRoofStatus = function(e) {

    return e.Beginning = "beginning",
    e.Preview = "preview",
    e.Generated = "generated",
    e
}({
}),
_ = "NOT_TIP_CREATE_ROOF_SUCCESS",
C = "NOT_TIP_VIEW_HIDE_AFTER_ROOF_CREATED",
k = function() {

    return (0, c.default)((function e() {

        (0, u.default)(this, e), this._status = b.Beginning, this._roof = void 0
    }), [{

        key: "getStatus",
        value: function() {

            return this._status
        }
}, {

key: "setStatus",
value: function(e) {

    this._status = e
}
}, {

key: "getRoof",
value: function() {

    return this._roof
}
}, {

key: "setRoof",
value: function(e) {

    this._roof = e
}
}, {

key: "clear",
value: function() {

    this._status = b.Beginning, this._roof = void 0
}
}])
}();
t.AddRoofEnv = function(e) {

    function t(e) {

        var n;
        (0, u.default)(this, t);
        var a = e.app,
        r = e.handler,
        o = e.dependencies;
        return (n = m(this, t, [a])).handler = void 0,
        n.status = new k,
        n._transMgr = void 0,
        n._signalHook = void 0,
        n._plugins = {
        },
    n._hiddenEntities = [],
    n._session = void 0,
    n._isAutoSaveOn = void 0,
    n._cancel = function() {

        n.status.getStatus()   == =  b.Preview  &&  n.status.clear(),
        n._complete()
    },
n.handler = r,
n._signalHook = new d.HSCore.Util.SignalHook(n),
n._initPlugins(o),
n._transMgr = n._app.transManager,
n
}
return (0, l.default)(t, e),
(0, c.default)(t, [{

        key: "_bindHooks",
        value: function() {

            this._signalHook.listen(this._transMgr.signalUndone, this._onUndone).listen(this._transMgr.signalRedone, this._onRedone)
        }
}, {

key: "_unbindHooks",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_registerHotkey",
value: function() {

    this._app.hotkey.registerHotkey("esc", this._cancel)
}
}, {

key: "_unregisterHotkey",
value: function() {

    this._app.hotkey.registerHotkey("esc", this._cancel)
}
}, {

key: "_onUndone",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.request)  ||  void 0   == =  t ? void 0 : t.type;
    if (n   == =  HSFPConstants.RequestType.AddRoof) this.status.setStatus(b.Beginning), this.status.setRoof(), this.handler.getViewController().showGizmo();
    else if (n   == =  HSFPConstants.RequestType.ReplaceRoof) {

        var a = e.data.request.oldRoof;
        this.status.setRoof(a)
    }
}
}, {

key: "_onRedone",
value: function(e) {

    var t, n = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.request)  ||  void 0   == =  t ? void 0 : t.type;
    if (n   == =  HSFPConstants.RequestType.AddRoof) {

        this.status.setStatus(b.Preview);
        var a = e.data.request.roof;
        this.status.setRoof(a), this.handler.getViewController().hideGizmo()
    } else if (n   == =  HSFPConstants.RequestType.ReplaceRoof) {

    var r = e.data.request.roof;
    this.status.setRoof(r)
}
}
}, {

key: "onActivate",
value: function(e) {

    this._app.selectionManager.unselectAll(), this._session = this._transMgr.startSession(), this._registerHotkey(), this._bindHooks(), this._handleRelativePlugins(), this._hideEntities(), this.handler.showGenerativeLoops(e)
}
}, {

key: "onDeactivate",
value: function() {

    var e, t;
    (updateMouseTips(""), this._app.selectionManager.unselectAll(), this.status.getStatus()   == =  b.Generated) ? null   == =  (e = this._session)  ||  void 0   == =  e  ||  e.commit({

        mergeRequest: !0
    }): null   == =  (t = this._session)  ||  void 0   == =  t  ||  t.abort();
this.status.clear(), this._unregisterHotkey(), this._unbindHooks(), this._resetRelativePlugins(), this._resetHiddenEntities(), this.handler.hideGenerativeLoops()
}
}, {

key: "_initPlugins",
value: function(e) {

    var t = this;
    [HSFPConstants.PluginType.LayerEdit, HSFPConstants.PluginType.StatusBar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.ViewSwitch, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Persistence, HSFPConstants.PluginType.Feedback, HSFPConstants.PluginType.Toolbar].forEach((function(n) {

        t._plugins[n] = e[n]
    }))
}
}, {

key: "_handleRelativePlugins",
value: function() {

    var e, t;
    (this._isAutoSaveOn = null   == =  (e = this._plugins[HSFPConstants.PluginType.Persistence])  ||  void 0   == =  e ? void 0 : e.getAutoSaveOn(), this._isAutoSaveOn)  &&  (null   == =  (t = this._plugins[HSFPConstants.PluginType.Persistence])  ||  void 0   == =  t  ||  t.setAutoSaveOn(!1))
}
}, {

key: "_resetRelativePlugins",
value: function() {

    var e;
    this._isAutoSaveOn  &&  (null   == =  (e = this._plugins[HSFPConstants.PluginType.Persistence])  ||  void 0   == =  e  ||  e.setAutoSaveOn(!0))
}
}, {

key: "_hideEntities",
value: function() {

    var e = this;
    if (this.handler.isShowAllLayer()) {

        var t = {
        };
    d.HSCore.Util.Roof.getOvergroundLayers().forEach((function(e) {

        t = v(v({
        }, t), e.slabs)
})), Object.values(t).forEach((function(t) {

t.forEachFace((function(t) {

    t instanceof d.HSCore.Model.Floor  ||  t.isFlagOn(d.HSCore.Model.EntityFlagEnum.hidden)  ||  (t.setFlagOn(d.HSCore.Model.EntityFlagEnum.hidden), e._hiddenEntities.push(t))
}))
}))
}
}
}, {

key: "_resetHiddenEntities",
value: function() {

    this._hiddenEntities.forEach((function(e) {

        return e.setFlagOff(d.HSCore.Model.EntityFlagEnum.hidden)
    })), this._hiddenEntities = []
}
}, {

key: "_isOnTriangleGizmo",
value: function(e) {

    return e  &&  e[0]  &&  e[0].viewObject instanceof g.default
}
}, {

key: "_isOnLoopGizmo",
value: function(e) {

    return e  &&  e[0]  &&  e[0].viewObject instanceof f.default
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        var a = n.pickResults;
        if (this._isOnTriangleGizmo(a)) return !1;
        var r = this.status.getStatus(),
        o = "";
        return this._app.is3DViewActive()  &&  (r   == =  b.Beginning ? o = this._isOnLoopGizmo(a) ? ResourceManager.getString("roof_created_to_preview_tip") : ResourceManager.getString("roof_created_to_choice_area") : r   == =  b.Preview  &&  (o = ResourceManager.getString("roof_created_to_confirm"))), updateMouseTips(o, {

            x: n.event.clientX,
            y: n.event.clientY
        }), !1;
    case "mouseout":
    return updateMouseTips("", {

        x: n.event.clientX,
        y: n.event.clientY
    }), !1;
case "click":
if (n.event  &&  2   == =  n.event.button) this._cancel();
else {

    var i = n.pickResults,
    s = i  &&  i[0]  &&  i[0].viewObject;
    if (s instanceof f.default) {

        var l = i[0].viewObject;
        this._createPreviewRoof(l)
    } else if (!(s instanceof g.default)) {

    this.status.getStatus()   == =  b.Preview  &&  this._endPreview()
}
}
return !0;
default:
return !!S(t, "onReceive", this, 3)([e, n])
}
}
}, {

key: "_complete",
value: function() {

    this.handler.closeAddEnv()
}
}, {

key: "_createPreviewRoof",
value: function(e) {

    if (this.handler.getResource().defaultRoofMeta) {

        var t = e.getLevelLayer(),
        n = e.getLoopInfo(),
        a = 1e3 * e.getRelativeHeight(),
        r = n.loop.linkWallIds,
        o = this._app.cmdManager,
        i = o.createCommand(HSFPConstants.CommandType.AddRoof, [this.handler.getResource().defaultRoofMeta.meta, t, n, a, r]);
        this.status.setRoof(o.execute(i)), this.status.setStatus(b.Preview), this.handler.getViewController().hideGizmo()
    }
}
}, {

key: "_showSuccessTip",
value: function() {

    var e, t = this;
    localStorage.getItem(C)  ||  (null   == =  (e = this._plugins[HSFPConstants.PluginType.Toolbar])  ||  void 0   == =  e  ||  e.toolTipSignalHook.dispatch({

        closeCallBack: function() {

            localStorage.setItem(C, "true")
        },
    tips: ResourceManager.getString("roof_created_to_bubble_tip"),
    showTips: !0
}));
localStorage.getItem(_)  ||  LiveHint.show(ResourceManager.getString("toast_roof_created"), 3e3, (function() {

    t._plugins[HSFPConstants.PluginType.Feedback].showFeedbackEntry()
}), {

status: "completed",
append: "<span class='action'>".concat(ResourceManager.getString("toast_roof_created_feedback"), "</span>"),
canclose: !0,
closeCallback: function() {

    localStorage.setItem(_, "true")
}
})
}
}, {

key: "_endPreview",
value: function() {

    var e = this.status.getRoof();
    if (e) {

        var t = this._app.cmdManager,
        n = t.createCommand(HSFPConstants.CommandType.EndRoofPreview, [e]);
        t.execute(n), this.status.setStatus(b.Generated), this._complete(), this._showSuccessTip()
    }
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
    } : null
}
}, {

key: "get2DViewOptions",
value: function() {

    var e = S(t, "get2DViewOptions", this, 3)([]);
    return e.forEach((function(e) {

        e.type = "nottoplevel"
    })), e
}
}])
}(p.HSApp.Environment.CommonEnvironment)
}
