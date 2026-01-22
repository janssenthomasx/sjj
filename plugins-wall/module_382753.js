/**
 * Module: module_382753
 * Original ID: 382753
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(713688)),
    c = i(n(690294)),
    u = i(n(638716)),
    d = i(n(689066)),
    p = i(n(932959)),
    g = i(n(172820)),
    h = i(n(425466)),
    f = i(n(639785)),
    m = i(n(840577));

    function v(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var A = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = v(this, t, [{

                name: "UserInput Plugin",
                description: "Manage mouse/keyboard events",
                dependencies: []
            }]))._prefix = "application/juran-",
    e.signalCopyOccurred = new HSCore.Util.Signal(e),
    e.signalPasteOccurred = new HSCore.Util.Signal(e),
    e.signalCutOccurred = new HSCore.Util.Signal(e),
    e.signalItemDeleting = new HSCore.Util.Signal(e),
    e.signalActionQuitting = new HSCore.Util.Signal(e),
    HSApp.Util.UserAgent.isIE() ? e._handler = new d.default : e._handler = new u.default,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, o, r, c;
            (i = t, a = "onActive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(o, e)
            } : c)([e]), this.actions = new p.default({

            signalItemDeleting: this.signalItemDeleting,
            signalActionQuitting: this.signalActionQuitting
        }), this._handler.init({

        app: e.app,
        dependencies: n,
        signalCopyOccurred: this.signalCopyOccurred,
        signalPasteOccurred: this.signalPasteOccurred,
        signalCutOccurred: this.signalCutOccurred,
        prefix: this._prefix,
        userInputPlugin: this,
        actions: this.actions
    }), e.app.cmdManager.register([
    [HSFPConstants.CommandType.CmdClearFurniture, g.default],
    [HSFPConstants.CommandType.CmdClearHardDecorations, h.default],
    [HSFPConstants.CommandType.CmdClearDecorations, f.default],
    [HSFPConstants.CommandType.CmdClearView, m.default]
])
}
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "setIsReplaceable",
value: function(e) {

    return this._handler.setIsReplaceable_(e)
}
}, {

key: "setIsDeletable",
value: function(e) {

    return this._handler.setIsDeletable_(e)
}
}, {

key: "setIsCopyPasteEnable",
value: function(e) {

    this._handler.setCopyPasteEnable(e)
}
}, {

key: "getMousePosition",
value: function() {

    return Object.assign({
    }, this._handler.mousePosition_)
}
}, {

key: "getJSON",
value: function(e) {

    return this._handler.getJSON(e)
}
}, {

key: "setJSON",
value: function(e, t) {

    return this._handler.setJSON(e, t)
}
}, {

key: "fireCopy",
value: function() {

    return this._handler.fireCopy()
}
}, {

key: "fireCut",
value: function() {

    return this._handler.fireCut()
}
}, {

key: "firePaste",
value: function() {

    return this._handler.firePaste()
}
}, {

key: "registerHotkey",
value: function(e, t, n) {

    return this._handler.hotkey.registerHotkey(e, t, n)
}
}, {

key: "unregisterHotkey",
value: function(e, t, n) {

    return this._handler.hotkey.unregisterHotkey(e, t, n)
}
}, {

key: "duplicateMaterialAndDraw",
value: function() {

    this._handler.duplicateMaterialAndDraw()
}
}, {

key: "fitDes",
value: function() {

    this.actions.fitDes()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.UserInput, A)
}
