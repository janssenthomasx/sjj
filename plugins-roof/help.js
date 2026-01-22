/**
 * Module: Help
 * Original ID: 100766
 * Exports: Help
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Help = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(811914)),
s = a(n(271e3)),
l = a(n(681226)),
u = a(n(685966));
t.Help = function() {

    return (0, o.default)((function e(t, n) {

        (0, r.default)(this, e), this.order = 900, this._app = t, this._isShowing = !0, this._helpbar = null, this._dirty = !1, this._hotkeysByHelpbarId = new Map, this._helpbarItemByCommandType = new Map, this._signalHook = new HSCore.Util.SignalHook(this), this._signalRefreshHelpUi = new HSCore.Util.Signal(this), this._userInputPlugin = n[HSFPConstants.PluginType.UserInput], this.init()
    }), [{

        key: "init",
        value: function() {

            var e = new u.default({

                userInputPlugin: this._userInputPlugin
            });
        this.addHelpbar_("default", e.getDefaultHelpbarItems())
    }
}, {

key: "getItem_",
value: function(e) {

    var t = this._helpbar;
    if (t) return t.getItem(e)
}
}, {

key: "addItem_",
value: function(e, t) {

    var n = this._helpbar;
    if (n) return n.addItem(e, t)
}
}, {

key: "removeItem_",
value: function(e) {

    var t = this._helpbar;
    t  &&  t.removeItem(e)
}
}, {

key: "updateItems_",
value: function(e, t) {

    var n = this;
    e.forEach((function(e) {

        var a = n.getItem_(e);
        a  &&  a.setData(t)
    }))
}
}, {

key: "addHelpbar_",
value: function(e, t) {

    var n = new s.default(e, this._onHelpbarItemChanged.bind(this), this.getItem_.bind(this), t);
    this._handleHelpbarAdded(n)
}
}, {

key: "_handleHelpbarAdded",
value: function(e) {

    var t = this;
    this._hotkeysByHelpbarId.set(e.name, []), this._forEachItem(e.getRoot(), (function(n) {

        t._handleItemAdded(n, e)
    })), this._signalHook.listen(e.signalItemAdded, this._onHelpbarItemAdded).listen(e.signalItemRemoved, this._onHelpbarItemRemoved), this._helpbar = e
}
}, {

key: "_forEachItem",
value: function(e, t, n) {

    var a = this;
    e.childItems.forEach((function(e) {

        t.call(n, e), e.type   == =  l.default.folder  &&  a._forEachItem(e, t, n)
    }))
}
}, {

key: "_onHelpbarItemAdded",
value: function(e) {

    this._handleItemAdded(e.data.addedItem, e.target)
}
}, {

key: "_onHelpbarItemRemoved",
value: function(e) {

    this._handleItemRemoved(e.data.removedItem, e.target)
}
}, {

key: "_handleItemAdded",
value: function(e, t) {

    var n = this,
    a = e.data,
    r = a.command,
    o = a.hotkey,
    i = a.registerHotkey;
    r  &&  r.split(", ").forEach((function(t) {

        var a = n._helpbarItemByCommandType.get(t.trim());
        a  ||  (a = []), a.push(e), n._helpbarItemByCommandType.set(t.trim(), a)
    })), o  &&  !1  ! ==   i  &&  this._handleItemHotKeyAdd(e, t)
}
}, {

key: "_handleItemRemoved",
value: function(e, t) {

    var n = this,
    a = e.data,
    r = a.command,
    o = a.hotkey;
    r  &&  r.split(", ").forEach((function(t) {

        var a = n._helpbarItemByCommandType.get(t.trim());
        if (a  &&  a.length) {

            var r = a.findIndex((function(t) {

                return t.name   == =  e.name
            })); - 1  ! ==   r  &&  a.splice(r, 1)
    }
a  &&  !a.length  &&  n._helpbarItemByCommandType.delete(t.trim())
})), o  &&  this._handleItemHotKeyRemove(e, t)
}
}, {

key: "_handleItemHotKeyAdd",
value: function(e, t) {

    var n = this._getHotkeyDef(e),
    a = this._hotkeysByHelpbarId.get(t.name);
    this._itemHotKeyHasAdded(a, n)  ||  a.push(n), this._registerHotkey(n)
}
}, {

key: "_handleItemHotKeyRemove",
value: function(e, t) {

    var n = this._hotkeysByHelpbarId.get(t.name),
    a = n.findIndex((function(t) {

        return t.item   == =  e
    }));
- 1  ! ==   a  &&  n.splice(a, 1)
}
}, {

key: "_itemHotKeyHasAdded",
value: function(e, t) {

    return !!e.find((function(e) {

        if (t.item  &&  e.item  &&  "string"  ==  typeof t.item.name  &&  "string"  ==  typeof e.item.name  &&  e.item.name   == =  t.item.name) return !0
    }))
}
}, {

key: "_registerHotkey",
value: function(e) {

    this._app.hotkey.registerHotkey(e.hotkey, e.handler)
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

key: "_onHelpbarItemChanged",
value: function() {

    this._isShowing  &&  this._helpbar  &&  this._render()
}
}, {

key: "_render",
value: function() {

    this._signalRefreshHelpUi  &&  this._signalRefreshHelpUi.dispatch  &&  this._signalRefreshHelpUi.dispatch()
}
}, {

key: "getRenderItem",
value: function() {

    return React.createElement(i.default, {

        helpbar: this._helpbar,
        visible: this._isShowing,
        signalRefreshHelpUi: this._signalRefreshHelpUi
    })
}
}])
}()
}
