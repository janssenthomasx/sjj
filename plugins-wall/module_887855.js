/**
 * Module: module_887855
 * Original ID: 887855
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
    u = n(506034);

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

                name: "UserSetting Plugin",
                description: "provide Usertting for setting parameters"
            }]))._handler = void 0,
    e._handler = new u.Handler,
    e.signalUserSettingToLog = e._handler.signalUserSettingToLog,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, o, r, c;
            (i = t, a = "onActive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(o, e)
            } : c)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "initSettingStatus",
value: function(e) {

    this._handler.initSettingStatus(e)
}
}, {

key: "getSettingStatus",
value: function() {

    return this._handler.getSettingStatus()
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "showViewSetting",
value: function() {

    this._handler.showViewSetting()
}
}, {

key: "hideViewSetting",
value: function() {

    this._handler.hideViewSetting()
}
}, {

key: "show",
value: function(e, t) {

    this._handler.show(e, t)
}
}, {

key: "hide",
value: function() {

    this._handler.hide()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.UserSetting, g)
}
