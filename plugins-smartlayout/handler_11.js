/**
 * Module: Handler
 * Original ID: 74730
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(336664)),
s = o(n(705499)),
c = o(n(73006)),
u = o(n(294474)),
d = o(n(392213)),
p = n(313676),
g = o(n(621560)),
m = o(n(196444)),
h = n(518193),
f = ReactDOM.render;
t.Handler = function() {

    return (0, r.default)((function e() {

        var t = this;
        (0, i.default)(this, e), this.showToolTipForToolbarItem = function(e, n) {

            var o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 5e3,
            a = arguments.length > 3 ? arguments[3] : void 0,
            i = arguments.length > 4 ? arguments[4] : void 0;
            a  ||  (a = new h.HSApp.Util.Storage(HSFPConstants.PluginType.Toolbar)), i  ||  (i = new Date);
            var r = t.getItem_(e);
            if (r) {

                r.setPressed(!0), r.setShowDynamicTooltip({

                    placement: "bottom",
                    title: n,
                    trigger: "new",
                    delayClose: o,
                    isShow: !0,
                    type: "darkly"
                });
            var l = new Date(i);
            l.setDate(i.getDate() + 30), a.set(e, l.getTime()), setTimeout((function() {

                r.setPressed(!1), r.setShowDynamicTooltip({

                    isShow: !1
                })
        }), o)
}
}
}), [{

    key: "init_",
    value: function(e, t) {

        var n = this;
        this._app = e, this._isShowing = !1, this._isReadOnlyDesign = !1, this.activeToolbar = null, this.activeEnv = void 0, this._toolbars = [], this._linkedToolbarsBySourceId = new Map, this._toolbarItemByCommandType = new Map, this._hotkeysByToolbarId = new Map, this._signalHook = new HSCore.Util.SignalHook(this), this._userInputPlugin = t.dependencies[HSFPConstants.PluginType.UserInput], this._signalToolbarChanging = t.signalToolbarChanging, this._signalToolbarChanged = t.signalToolbarChanged, this._signalToolbarHover = t.signalToolbarHover, this._toolTipSignalHook = t.toolTipSignalHook;
        var o = document.querySelector("#plugin-container"),
        a = document.createElement("div");
        this._containerNode = a, a.className = "fptoolbar noprint fptoolbarv2", o.appendChild(a);
        var i = this._containerNode = document.createElement("div");
        i.className = "toolbarcontainer", a.appendChild(i);
        var r = this._viewswitchcontainerNode = document.createElement("div");
        r.className = "viewswitchcontainer", a.appendChild(r), this._initDefaultToolbars(), this.transactionHandler = new m.default(this), this.transactionHandler.init(), this._originTop = parseFloat($(".fptoolbar").offset().top), this._moveOffset = this._originTop - 50;
        var l = e.cmdManager;
        this._showSecondToolbar = !0;
        var s = function() {

            n.activeToolbar, f(React.createElement(c.default, {

                activeToolbar: n.activeToolbar,
                toolbars: n._toolbars,
                visible: n._isShowing,
                showSecondToolbar: n._showSecondToolbar,
                signalToolbarHover: n._signalToolbarHover,
                toolTipSignalHook: n._toolTipSignalHook
            }), n._containerNode)
    };
this._signalHook.listen(e.signalAppReady, this._onAppReady).listen(l.signalCommandStarted, this._onCommandStart).listen(l.signalCommandTerminated, this._onCommandEnd).listen(e.signalNewAnimationFrame, (function() {

    n._dirty  &&  (n._dirty = !1, window.runInUIThread ? runInUIThread(s, {

        overridable: !0,
        taskId: "renderToolbar",
        delayLimits: 100
    }) : s())
})).listen(this._signalToolbarHover, this.onToolbarHover)
}
}, {

key: "_initDefaultToolbars",
value: function() {

    this.defaultToolbar = new p.DefaultToolbar({

        userInputPlugin: this._userInputPlugin
    }), this.addToolbar_(d.default.DEFAULT_TOOLBAR_ID, this.defaultToolbar.getDefaultToolbarItems()), this.activateToolbar_(d.default.DEFAULT_TOOLBAR_ID), (new g.default).init_(this._app, this.addLinkedToolbar_.bind(this), this.getItem_.bind(this))
}
}, {

key: "show_",
value: function() {

    var e = this,
    t = Promise.resolve();
    return this._isShowing ? t : (this._isShowing = !0, this._render(), t = t.then((function() {

        return new Promise((function(t) {

            $(".fptoolbar").css({

                top: e._originTop,
                display: "flex"
            })
    }))
})))
}
}, {

key: "hide_",
value: function() {

    var e = this,
    t = Promise.resolve();
    return this._isShowing ? t = t.then((function() {

        e._isShowing = !1, e._render(), $(".fptoolbar").css({

            top: e._originTop,
            display: "none"
        })
})) : t
}
}, {

key: "onToolbarHover",
value: function(e) {

    e.data.isHover ? LiveHint.changeZIndex(1e3) : LiveHint.changeZIndex(6011)
}
}, {

key: "getItem_",
value: function(e, t) {

    var n = this._getToolbarById(t)  ||  this.activeToolbar;
    if (n) return n.getItem(e)
}
}, {

key: "getItemBySettingKey",
value: function(e, t) {

    var n = this._getToolbarById(t)  ||  this.activeToolbar;
    if (n) return n.getItemBySettingKey(e)
}
}, {

key: "setViewOptionStatus",
value: function(e, t) {

    var n, o = h.HSApp.App.getApp(),
    a = t;
    void 0   == =  a  &&  (a = o.appSettings.getViewItem(e)), null   == =  (n = this.getItemBySettingKey(e))  ||  void 0   == =  n  ||  n.setChecked(a)
}
}, {

key: "setViewOptionsStatus",
value: function(e) {

    var t = this;
    Array.isArray(e)  &&  e.forEach((function(e) {

        t.setViewOptionStatus(e)
    }))
}
}, {

key: "addItem_",
value: function(e, t, n) {

    var o = this._getToolbarById(n)  ||  this.activeToolbar;
    if (o) return o.addItem(e, t)
}
}, {

key: "removeItem_",
value: function(e, t) {

    var n = this._getToolbarById(t)  ||  this.activeToolbar;
    n  &&  n.removeItem(e)
}
}, {

key: "addToolbar_",
value: function(e, t) {

    var n = new l.default(e, this._onToolbarItemChanged.bind(this), this.getItem_.bind(this), t);
    this._handleToolbarAdded(n)
}
}, {

key: "updateToolbar_",
value: function(e, t) {

    var n = this._getToolbarById(e);
    n.getRoot().getAllChildren().slice().forEach((function(e) {

        n.removeItem(e.getFullPath())
    }));
var o = new l.default(e, this._onToolbarItemChanged.bind(this), this.getItem_.bind(this), t);
o.getRoot().getAllChildren().slice().forEach((function(e) {

    var a = t.find((function(t) {

        return t.name   == =  e.name
    }));
a  &&  n.addItem(a, e.parent.getFullPath()), o.removeItem(e.getFullPath())
})), o = void 0
}
}, {

key: "addLinkedToolbar_",
value: function(e, t, n) {

    var o = this._getToolbarById(t);
    if (o) {

        var a = new s.default(e, o, this._onToolbarItemChanged.bind(this), this.getItem_.bind(this), n);
        this._handleToolbarAdded(a)
    }
}
}, {

key: "activateToolbar_",
value: function(e) {

    var t = this,
    n = this._getToolbarById(e);
    if (n  &&  this._toBeActivatedToolbar  ! ==   n) {

        var o = this._toBeActivatedToolbar  &&  this._toBeActivatedToolbar.name;
        this._signalToolbarChanging.dispatch({

            oldId: o,
            newId: e
        }), this._isReadOnlyDesign ? this._candidateToolbar = n : (this._toBeActivatedToolbar = n, this._isShowing ? this.hide_().then((function() {

        t._toBeActivatedToolbar   == =  n  &&  (t._onActivateToolbar(n), t.transactionHandler.onToolbarUpdated())
    })).then((function() {

    t.show_(), t._signalToolbarChanged.dispatch({

        oldId: o,
        newId: e
    })
})) : this._onActivateToolbar(n))
}
}
}, {

key: "getActiveToolbarId_",
value: function() {

    var e = this.activeToolbar;
    if (e) return e.name
}
}, {

key: "getActiveToolbar",
value: function() {

    return this.activeToolbar
}
}, {

key: "updateItems_",
value: function(e, t, n) {

    var o = this;
    e.forEach((function(e) {

        var a = o.getItem_(e, n);
        a  &&  a.setData(t)
    }))
}
}, {

key: "updateItemsByOptions_",
value: function(e, t) {

    var n = this,
    o = this._getToolbarById(e);
    if (o  &&  t) {

        var a = t.showItems  ||  [];
        o._root.childItems.forEach((function(e) {

            a.includes(e.name)  ||  (e.hide(), e.data.hotkey  &&  n._handleItemHotKeyRemove(e, o))
        }))
} else o  &&  o._root.childItems.forEach((function(e) {

e.show(), e.data.hotkey  &&  n._handleItemHotKeyAdd(e, o)
}))
}
}, {

key: "_handleItemHotKeyRemove",
value: function(e, t) {

    var n = this._hotkeysByToolbarId.get(t.name),
    o = n.findIndex((function(t) {

        return t.item   == =  e
    }));
if (-1  ! ==   o) {

    if (this.activeToolbar   == =  t) {

        var a = n[o];
        this._unregisterHotkey(a)
    }
n.splice(o, 1)
}
}
}, {

key: "_itemHotKeyHasAdded",
value: function(e, t) {

    return !!e.find((function(e) {

        if (t.item  &&  e.item  &&  "string"  ==  typeof t.item.name  &&  "string"  ==  typeof e.item.name  &&  e.item.name   == =  t.item.name) return !0
    }))
}
}, {

key: "_handleItemHotKeyAdd",
value: function(e, t) {

    var n = this._getHotkeyDef(e),
    o = this._hotkeysByToolbarId.get(t.name);
    this._itemHotKeyHasAdded(o, n)  ||  o.push(n), this.activeToolbar   == =  t  &&  this._registerHotkey(n)
}
}, {

key: "_render",
value: function() {

    this._dirty = !0
}
}, {

key: "_getToolbarById",
value: function(e) {

    return this._toolbars.find((function(t) {

        return t.name   == =  e
    }))
}
}, {

key: "_getToolbarsInDefaultEnv",
value: function() {

    return this._toolbars.filter((function(e) {

        return e.isInDefaultEnv()
    }))
}
}, {

key: "_onActivateToolbar",
value: function(e) {

    this.activeToolbar  ! ==   e  &&  (this.activeToolbar  &&  this._unregisterHotkeyForToolbar(this.activeToolbar, this.activeEnv), this.activeToolbar = e, this.activeEnv = this._app.activeEnvironmentId   == =  HSFPConstants.Environment.Empty ? HSFPConstants.Environment.Default : this._app.activeEnvironmentId, e  &&  this._registerHotkeyForToolbar(e))
}
}, {

key: "_onToolbarItemAdded",
value: function(e) {

    this._handleItemAdded(e.data.addedItem, e.target)
}
}, {

key: "_onToolbarItemRemoved",
value: function(e) {

    this._handleItemRemoved(e.data.removedItem, e.target)
}
}, {

key: "_handleItemAdded",
value: function(e, t) {

    var n = this,
    o = e.data,
    a = o.command,
    i = o.hotkey,
    r = o.registerHotkey;
    a  &&  a.split(", ").forEach((function(t) {

        var o = n._toolbarItemByCommandType.get(t.trim());
        o  ||  (o = []), o.push(e), n._toolbarItemByCommandType.set(t.trim(), o)
    })), i  &&  !1  ! ==   r  &&  this._handleItemHotKeyAdd(e, t)
}
}, {

key: "_handleItemRemoved",
value: function(e, t) {

    var n = this,
    o = e.data,
    a = o.command,
    i = o.hotkey;
    a  &&  a.split(", ").forEach((function(t) {

        var o = n._toolbarItemByCommandType.get(t.trim());
        if (o  &&  o.length) {

            var a = o.findIndex((function(t) {

                return t.name   == =  e.name
            })); - 1  ! ==   a  &&  o.splice(a, 1)
    }
o  &&  !o.length  &&  n._toolbarItemByCommandType.delete(t.trim())
})), i  &&  this._handleItemHotKeyRemove(e, t)
}
}, {

key: "_handleToolbarAdded",
value: function(e) {

    var t = this,
    n = e.name;
    this._hotkeysByToolbarId.set(n, []), this._forEachItem(e.getRoot(), (function(n) {

        t._handleItemAdded(n, e)
    })), this._signalHook.listen(e.signalItemAdded, this._onToolbarItemAdded).listen(e.signalItemRemoved, this._onToolbarItemRemoved);
for (var o = this._toolbars.length, a = 0; a < o; a++)
if (n   == =  this._toolbars[a].name) {

    this._toolbars.splice(a, 1);
    break
}
this._toolbars.push(e)
}
}, {

key: "_onToolbarItemChanged",
value: function() {

    var e;
    this._isShowing  &&  this.activeToolbar  &&  (this._showSecondToolbar = !(null   == =  (e = this.activeToolbar)  ||  void 0   == =  e  ||  !e.getRoot().childItems.find((function(e) {

        return "second"   == =  e.data.lineType
    }))), this._render())
}
}, {

key: "_getItemOnDefaultToolbar",
value: function(e) {

    return this.getItem_(e, d.default.DEFAULT_TOOLBAR_ID)
}
}, {

key: "_getItemBySettingKeyOnDefaultToolbar",
value: function(e) {

    return this.getItemBySettingKey(e, d.default.DEFAULT_TOOLBAR_ID)
}
}, {

key: "_forEachItem",
value: function(e, t, n) {

    var o = this;
    e.childItems.forEach((function(e) {

        t.call(n, e), e.type   == =  u.default.folder  &&  o._forEachItem(e, t, n)
    }))
}
}, {

key: "_getHotkeyDef",
value: function(e) {

    return {

        item: e,
        hotkey: e.data.hotkey,
        handler: function(t) {

            e.click(), t.stopPropagation(), t.preventDefault()
        }
}
}
}, {

key: "_registerHotkeyForToolbar",
value: function(e) {

    var t = this;
    this._hotkeysByToolbarId.get(e.name).forEach((function(e) {

        return t._registerHotkey(e)
    }))
}
}, {

key: "_unregisterHotkeyForToolbar",
value: function(e, t) {

    var n = this;
    this._hotkeysByToolbarId.get(e.name).forEach((function(e) {

        return n._unregisterHotkey(e, t)
    }))
}
}, {

key: "_registerHotkey",
value: function(e) {

    var t = this._app.hotkey,
    n = function() {

        var t = e.item  &&  e.item.data,
        n = t  &&  t.hotkeyOptions,
        o = t  &&  t.logGroup;
        return n  &&  !n.group  &&  o  &&  (n.group = o), n
    },
o = function(e, o, a) {

    if (!a  ||  !t.hasRegistered(e))
    if ("string"  ==  typeof e) t.registerHotkey(e, o, n());
    else if (Array.isArray(e))
    for (var i = e.length, r = 0; r < i; r++) t.registerHotkey(e[r], o, n())
};
if (e.hotkey.win  ||  e.hotkey.mac) {

    var a = h.HSApp.Util.UserAgent;
    a.isWINDOWS()  ||  a.isLINUX() ? o(e.hotkey.win, e.handler, e.hotkey.isSoloHandler) : a.isMAC()  &&  o(e.hotkey.mac, e.handler, e.hotkey.isSoloHandler)
} else o(e.hotkey, e.handler, e.isSoloHandler)
}
}, {

key: "_unregisterHotkey",
value: function(e, t) {

    var n = this._app.hotkey,
    o = function(e, o) {

        if ("string"  ==  typeof e) n.unregisterHotkey(e, o, void 0, t);
        else if (Array.isArray(e))
        for (var a = e.length, i = 0; i < a; i++) n.unregisterHotkey(e[i], o, void 0, t)
    };
if (e.hotkey.win  ||  e.hotkey.mac) {

    var a = h.HSApp.Util.UserAgent;
    a.isWINDOWS()  ||  a.isLINUX() ? o(e.hotkey.win, e.handler) : a.isMAC()  &&  o(e.hotkey.mac, e.handler)
} else o(e.hotkey, e.handler)
}
}, {

key: "_onFloorplanFlagChanged",
value: function(e) {

    var t = e.target;
    e.data.flag   == =  HSCore.Model.EntityFlagEnum.freezed  &&  (t.isFlagOn(HSCore.Model.EntityFlagEnum.freezed) ? (this.hide_(), this._isReadOnlyDesign = !0, this._candidateToolbar = this.activeToolbar, this._toBeActivatedToolbar = null, this._onActivateToolbar()) : (this._isReadOnlyDesign = !1, this._candidateToolbar ? (this._onActivateToolbar(this._candidateToolbar), this._candidateToolbar = null) : this.activateToolbar_(d.default.DEFAULT_TOOLBAR_ID), this.show_()))
}
}, {

key: "_onAppReady",
value: function() {

    this.activateToolbar_(d.default.PLANE_TOOLBAR_ID), this._app.floorplan.isFlagOn(HSCore.Model.EntityFlagEnum.freezed) ? (this.hide_(), this._isReadOnlyDesign = !0, this._onActivateToolbar()) : (this._isReadOnlyDesign = !1, this.show_())
}
}, {

key: "_onCommandEnd",
value: function(e) {

    var t = e.data.cmd;
    if (t  &&  t.type  ! ==   HSFPConstants.CommandType.PointSelect) {

        var n = this._toolbarItemByCommandType.get(t.type);
        n  &&  n.length  &&  n.forEach((function(e) {

            e.setPressed(!1)
        }))
}
}
}, {

key: "_onCommandStart",
value: function(e) {

    var t = e.data.cmd;
    if (t) {

        var n = this._toolbarItemByCommandType.get(t.type);
        n  &&  n.length  &&  n.forEach((function(e) {

            e.setPressed(!0)
        }))
}
}
}, {

key: "_setToolbarItemisPressed",
value: function(e) {

    var t = this._toolbarItemByCommandType.get(e.type);
    t  &&  t.length  &&  t.forEach((function(t) {

        t.setPressed(e.isPressed)
    }))
}
}, {

key: "getItemProperty",
value: function(e, t, n) {

    return this.getItem_(e, t)  &&  this.getItem_(e, t)[n]
}
}, {

key: "setItemData",
value: function(e, t, n) {

    this.getItem_(e, t)  &&  this.getItem_(e, t).setData(n)
}
}, {

key: "setBadgeCount",
value: function(e, t, n) {

    this.setItemData(e, n, {

        count: t
    })
}
}, {

key: "showSecondToolbar",
value: function(e) {

    this._showSecondToolbar = e, this._render()
}
}, {

key: "getToolbarHeight",
value: function() {

    return this._showSecondToolbar ? 100 : 50
}
}, {

key: "enableAllItems",
value: function() {

    var e, t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0],
    n = null   == =  (e = this.activeToolbar)  ||  void 0   == =  e ? void 0 : e._root;
    n  &&  n.childItems.forEach((function(e) {

        e.setData({

            enable: t
        }), e.childItems  &&  e.childItems.forEach((function(e) {

        e.setData({

            enable: t
        })
}))
}))
}
}, {

key: "setToolbarEditModel",
value: function() {

    this.enableAllItems()
}
}, {

key: "setToolbarReadonlyModel",
value: function(e, t) {

    var n = this;
    this.setToolbarViewerModel();
    var o, i = ["toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_export"];
    Array.isArray(e)  &&  (t ? (o = i).push.apply(o, (0, a.default)(e)) : i = e);
    i.forEach((function(e) {

        var t = n.getItem_(e);
        t.setData({

            enable: !0
        }), t.childItems  &&  t.childItems.forEach((function(e) {

        e.setData({

            enable: !0
        })
}))
}))
}
}, {

key: "setToolbarViewerModel",
value: function(e, t) {

    var n = this;
    this.enableAllItems(!1);
    var o, i = ["toolBar_assistant", "toolBar_assistant/toolBar_measure", "toolbar_viewOptions", "toolBar_view_render_results"];
    Array.isArray(e)  &&  (t ? (o = i).push.apply(o, (0, a.default)(e)) : i = e);
    i.forEach((function(e) {

        n.getItem_(e).setData({

            enable: !0
        })
}))
}
}, {

key: "getChildItem",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "default",
    n = this.getItem_(e, t),
    o = (null  ==  n ? void 0 : n.getAllChildren())  ||  [];
    return (0, a.default)(o)
}
}, {

key: "getChildrenItems",
value: function() {

    var e = this,
    t = arguments.length > 1 ? arguments[1] : void 0;
    return (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).reduce((function(n, o) {

        var i = [];
        return o  &&  (i = e.getChildItem(o, t)), [].concat((0, a.default)(n), (0, a.default)(i))
    }), [])
}
}])
}()
}
