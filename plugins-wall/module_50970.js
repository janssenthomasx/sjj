/**
 * Module: module_50970
 * Original ID: 50970
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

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

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t)).walls = e,
        i.isAutoConnect = n,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWallAutoConnect, [this.walls, this.isAutoConnect]);
            this.context.transManager.commit(e)
        }
}, {

key: "isInteractive",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "".concat(this.isAutoConnect ? "开启墙体自动连接" : "关闭墙体自动连接")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeWallAutoConnect",
            name: "自动链接"
        },
    isAutoConnect: this.isAutoConnect ? "true" : "false"
}
}
}])
}(HSApp.Cmd.Command)
}
