/**
 * Module: module_536690
 * Original ID: 536690
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(529031),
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

                name: "Resize Widget plugin",
                description: "2d/3d subview and switcher",
                dependencies: []
            }])).handler = void 0,
    e.signalResizeWidgetChanged = void 0,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            this.signalResizeWidgetChanged = new u.HSCore.Util.Signal(this);
            var t = e.app;
            this.handler = new c.Handler({

                signalResizeWidgetChanged: this.signalResizeWidgetChanged
            }), this.handler.init(t)
    }
}, {

key: "animateHide",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.animateHide(e)
}
}, {

key: "animateShow",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.animateShow(e)
}
}, {

key: "enterSimpleMode",
value: function() {

    var e;
    null   == =  (e = this.handler)  ||  void 0   == =  e  ||  e.enterSimpleMode()
}
}, {

key: "exitSimpleMode",
value: function() {

    var e;
    null   == =  (e = this.handler)  ||  void 0   == =  e  ||  e.exitSimpleMode()
}
}, {

key: "getSize",
value: function() {

    var e;
    return null   == =  (e = this.handler)  ||  void 0   == =  e ? void 0 : e.getSize()
}
}, {

key: "updateView",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.updateView(e)
}
}, {

key: "changeZIndex",
value: function(e, t) {

    var n;
    null   == =  (n = this.handler)  ||  void 0   == =  n  ||  n.changeZIndex(e, t)
}
}, {

key: "uiHide",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.uiHide(e)
}
}, {

key: "uiShow",
value: function(e) {

    var t;
    null   == =  (t = this.handler)  ||  void 0   == =  t  ||  t.uiShow(e)
}
}, {

key: "foldResizeWidget",
value: function() {

    return this.handler.foldResizeWidget()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ResizeWidget, g)
}
