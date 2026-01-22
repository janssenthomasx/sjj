/**
 * Module: module_849934
 * Original ID: 849934
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).app = HSApp.App.getApp(),
        n.savedData = {

            globalWidth: n.app.floorplan.globalWallWidth
        },
    n.restoredData = {

        globalWidth: n.app.floorplan.globalWallWidth
    },
n.width = e,
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_saveToData",
        value: function(e) {

            e.globalWidth = this.app.floorplan.globalWallWidth
        }
}, {

key: "_restoreFromData",
value: function(e) {

    this._changeWidth(e.globalWidth), this._saveToData(e)
}
}, {

key: "onCommit",
value: function() {

    this._changeWidth(this.width), this._saveToData(this.savedData)
}
}, {

key: "_changeWidth",
value: function(e) {

    var t = e;
    isNaN(t)  ||  (t = parseFloat(t.toFixed(8))), this.app.floorplan.globalWallWidth = t, this.app.appSettings.defaultGlobalWallWidth = t, appSettingsUtil.wallWidth = t, appSettingsUtil.save()
}
}, {

key: "onUndo",
value: function() {

    this._restoreFromData(this.restoredData)
}
}, {

key: "onRedo",
value: function() {

    this.onCommit()
}
}, {

key: "getDescription",
value: function() {

    return "修改全局墙宽"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSCore.Transaction.Request)
}
