/**
 * Module: module_918909
 * Original ID: 918909
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243),
    r = i(n(684190)),
    o = i(n(999944)),
    s = i(n(126007)),
    l = i(n(474653)),
    u = i(n(690294)),
    c = n(131495),
    d = n(82652),
    p = h(n(460920)),
    f = h(n(230269));

    function h(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        i = new WeakMap;
        return (h = function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var r, o, s = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
        if (r = t ? i : n) {

            if (r.has(e)) return r.get(e);
            r.set(e, s)
        }
    for (var l in e) "default"  ! ==   l  &&  {
    }.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
})(e, t)
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var v = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = g(this, t, [{

                name: "leftmenu plugin",
                description: "left menu for mouse",
                dependencies: []
            }])).handler = new c.Handler,
    e.signalPopulateMinBar = new HSCore.Util.Signal(e),
    e.signalPopulateCustomizedItems = new HSCore.Util.Signal(e),
    e.signalItemClickEventTrack = new HSCore.Util.Signal(e),
    e.signalLeftMenuItemClick = d.LeftMenuSignal.getInstance(),
    e.itemHandlers = p,
    e.commonItems = f,
    e.ignoreMouseEvent = e.handler.ignoreMouseEvent,
    e
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            var t = e.app;
            this.handler.init(t, this)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler.uninit()
}
}, {

key: "showLeftMenuBar",
value: function(e, t, n) {

    this.handler.showLeftMenuBar(e, t, !0, n)
}
}, {

key: "refreshMenuItems",
value: function() {

    this.handler.refreshMenuItems()
}
}, {

key: "showLeftMenu",
value: function() {

    this.handler.showLeftMenu()
}
}, {

key: "hideLeftMenu",
value: function() {

    this.handler.hideLeftMenu()
}
}, {

key: "displayLeftMenu",
value: function() {

    this.handler.displayLeftMenu()
}
}, {

key: "enableLeftMenu",
value: function() {

    this.handler.enableLeftMenu()
}
}, {

key: "disableLeftMenu",
value: function() {

    this.handler.disableLeftMenu()
}
}, {

key: "isLeftMenuShowed",
value: function() {

    return this.handler.isLeftMenuShowed()
}
}, {

key: "registerMouseEventCallBack",
value: function(e) {

    this.handler.registerMouseEventCallBack(e)
}
}, {

key: "unregisterMouseEventCallBack",
value: function(e) {

    this.handler.unregisterMouseEventCallBack(e)
}
}, {

key: "register3DMouseEventCallBack",
value: function(e) {

    this.handler.register3DMouseEventCallBack(e)
}
}, {

key: "setLeftMenuReadonlyMode",
value: function(e) {

    this.handler.setLeftMenuReadonlyMode(e)
}
}, {

key: "setLeftMenuEditMode",
value: function() {

    this.handler.setLeftMenuEditMode()
}
}, {

key: "registerStrategy",
value: function(e) {

    return this.handler.registerStrategy(e)
}
}, {

key: "unregisterStrategy",
value: function(e) {

    return this.handler.unregisterStrategy(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.LeftMenu, v)
}
