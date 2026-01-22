/**
 * Module: module_59104
 * Original ID: 59104
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(455497));

    function u(e, t, n) {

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
var d = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = u(this, t, [{

                name: "Content Manipulation plugin",
                description: "Content manipulation functions: move, resize, rotate",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu]
            }])).signalContextualtoolElevationRefresh = new HSCore.Util.Signal(e),
    e._handler = new c.default,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init_(e, t)
        }
}, {

key: "showSizecard",
value: function() {

    this._handler.showsizecard_()
}
}, {

key: "hideSizecard",
value: function() {

    this._handler.hidesizecard_()
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "replaceCustomizedMoldingType",
value: function(e, t) {

    this._handler.getPropertyBarV2Handlers().replaceCustomizedMoldingType(e, t)
}
}, {

key: "replaceNCustomizedMoldingType",
value: function(e) {

    this._handler.getPropertyBarV2Handlers().replaceNCustomizedMoldingType(e)
}
}, {

key: "registerGizmo",
value: function(e) {

    return this._handler._registerGizmo(e)
}
}, {

key: "unregisterGizmo",
value: function(e, t) {

    this._handler._unregisterGizmo(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ContentManipulation, d)
}
