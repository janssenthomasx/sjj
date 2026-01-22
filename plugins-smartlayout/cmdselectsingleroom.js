/**
 * Module: CmdSelectSingleRoom
 * Original ID: 980958
 * Exports: CmdSelectSingleRoom
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdSelectSingleRoom = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(518193);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.CmdSelectSingleRoom = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._room = e,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._selectRoom(this._room), this.mgr.complete(this)
        }
}, {

key: "_selectRoom",
value: function(e) {

    var t = c.HSApp.App.getApp(),
    n = t.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    n  &&  (t.appSettings.isSingleRoomMode  ||  (n.setTargetRoom(e), t.appSettings.isSingleRoomMode = !0), n.refreshTargetRoom(e))
}
}, {

key: "getDescription",
value: function() {

    return "SelectRoom小窗口 选择单房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ThumbnaiView
}
}])
}(c.HSApp.Cmd.Command)
}
