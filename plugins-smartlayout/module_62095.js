/**
 * Module: module_62095
 * Original ID: 62095
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(8622)),
    u = n(635589);

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "Single room plugin",
                description: "single room mode switch",
                dependencies: [HSFPConstants.PluginType.ResizeWidget]
            }])).handler = void 0,
    e.signalEnterSingleRoomMode = void 0,
    e.signalExitSingleRoomMode = void 0,
    e.signalChangeSingleRoomMode = void 0,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.signalEnterSingleRoomMode = new u.HSCore.Util.Signal(this), this.signalExitSingleRoomMode = new u.HSCore.Util.Signal(this), this.signalChangeSingleRoomMode = new u.HSCore.Util.Signal(this), this.handler = new c.default(t, {

                signalEnterSingleRoomMode: this.signalEnterSingleRoomMode,
                signalExitSingleRoomMode: this.signalExitSingleRoomMode,
                signalChangeSingleRoomMode: this.signalChangeSingleRoomMode
            }), this.handler.init()
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "refreshTargetRoom",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.refreshTargetRoomWithActiveView(e)
}
}, {

key: "cancelSingleRoom",
value: function() {

    var e;
    null   == =  (e = this.handler)  ||  void 0   == =  e  ||  e.cancelSingleRoom()
}
}, {

key: "setTargetRoom",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.setTargetRoom(e)
}
}, {

key: "getTargetRoom",
value: function() {

    var e;
    return null   == =  (e = this.handler)  ||  void 0   == =  e ? void 0 : e.getTargetRoom()
}
}, {

key: "cmdSetTargetRoom",
value: function(e, t, n) {

    var o;
    null   == =  (o = this.handler)  ||  void 0   == =  o  ||  o.cmdSetTargetRoom(e, t, n)
}
}, {

key: "updateSingleRoomMode",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.updateSingleRoomMode(e)
}
}, {

key: "enterSingleRoomMode",
value: function() {

    var e;
    null   == =  (e = this.handler)  ||  void 0   == =  e  ||  e.enterSingleRoomMode()
}
}, {

key: "exitSingleRoomMode",
value: function() {

    var e;
    null   == =  (e = this.handler)  ||  void 0   == =  e  ||  e.exitSingleRoomMode()
}
}, {

key: "switchRoomById",
value: function(e, t) {

    var n;
    null   == =  (n = this.handler)  ||  void 0   == =  n  ||  n.switchRoomById(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.SingleRoom, g)
}
