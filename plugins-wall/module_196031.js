/**
 * Module: module_196031
 * Original ID: 196031
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(669022);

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

                dependencies: [HSFPConstants.PluginType.MarketingBadge]
            }])).handler = void 0,
    e.openUserDropdownMenu = function() {

        e.handler.openUserDropdownMenu()
    },
e.closeUserDropdownMenu = function() {

    e.handler.closeUserDropdownMenu()
},
e.handler = new c.Handler,
e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function() {

            this.handler.init()
        }
}, {

key: "onActive",
value: function() {

    this.init()
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "getUserInfoButton",
value: function() {

    return this.handler.userInfoButton()
}
}, {

key: "getUserInfoDropdown",
value: function() {

    return this.handler.getUserInfoDropDown()
}
}, {

key: "addItem",
value: function(e) {

    return this.handler.addItem(e)
}
}, {

key: "updateItem",
value: function(e) {

    return this.handler.updateItem(e)
}
}, {

key: "hideItem",
value: function(e) {

    return this.handler.hideItem(e)
}
}, {

key: "showItem",
value: function(e) {

    return this.handler.showItem(e)
}
}, {

key: "getUserInfoRedDot",
value: function() {

    return this.handler.getUserInfoRedDot()
}
}, {

key: "getTheme",
value: function() {

    return this.handler.getTheme()
}
}, {

key: "setTheme",
value: function(e) {

    this.handler.setTheme(e)
}
}, {

key: "getUpdateUserInfoSignal",
value: function() {

    return this.handler.getUpdateUserInfoSignal()
}
}, {

key: "showQRCode",
value: function() {

    return this.handler.showQRCode()
}
}, {

key: "jumpVersionToolUrl",
value: function() {

    return this.handler.jumpVersionToolUrl()
}
}, {

key: "setUserInfoEditMode",
value: function() {

    this.handler.setUserInfoEditMode()
}
}, {

key: "setUserInfoReadonlyMode",
value: function(e, t) {

    this.handler.setUserInfoReadonlyMode(e, t)
}
}, {

key: "logOut",
value: function() {

    this.handler.logOut()
}
}, {

key: "getLoginMenuClassNames",
value: function() {

    return this.handler.getLoginMenuClassNames()
}
}, {

key: "addLoginMenuClassName",
value: function(e) {

    this.handler.addLoginMenuClassName(e)
}
}, {

key: "updateLoginMenuClassName",
value: function(e) {

    this.handler.updateLoginMenuClassName(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.UserInfo, p)
}
