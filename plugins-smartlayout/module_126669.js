/**
 * Module: module_126669
 * Original ID: 126669
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(760712));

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
var p = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                name: "rightmenu plugin",
                description: "right menu for mouse",
                dependencies: []
            }])).handler = new c.default,
    e.signalPopulateMinBar = new HSCore.Util.Signal(e),
    e.signalPopulateCustomizedItems = new HSCore.Util.Signal(e),
    e.signalItemClickEventTrack = new HSCore.Util.Signal(e),
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            this.handler.init(n, t, this)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler.uninit()
}
}, {

key: "showRightMenuBar",
value: function(e, t) {

    this.handler.showRightMenuBar(e, t, !0)
}
}, {

key: "showRightMenu",
value: function() {

    this.handler.showRightMenu()
}
}, {

key: "hideRightMenu",
value: function() {

    this.handler.hideRightMenu()
}
}, {

key: "enableRightMenu",
value: function() {

    this.handler.enableRightmenu()
}
}, {

key: "disableRightMenu",
value: function() {

    this.handler.disableRightmenu()
}
}, {

key: "isRightMenuShowed",
value: function() {

    return this.handler.isRightMenuShowed()
}
}, {

key: "setRightMenuStatusMap",
value: function(e) {

    this.handler.setRightMenuStatusMap(e)
}
}, {

key: "setRightMenuStatus",
value: function(e) {

    this.handler.setRightMenuStatus(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.RightMenu, p)
}
