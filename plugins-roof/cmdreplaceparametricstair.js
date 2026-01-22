/**
 * Module: CmdReplaceParametricStair
 * Original ID: 686774
 * Exports: CmdReplaceParametricStair
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdReplaceParametricStair = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
t.CmdReplaceParametricStair = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = d(this, t))._oldStairs = void 0,
        a._meta = void 0,
        a._request = void 0,
        a._newEntity = void 0,
        a._oldStairs = e,
        a._meta = n,
        a
    }
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "onExecute",
        value: (n = (0, o.default)(r.default.mark((function e() {

            var t, n, a;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return t = HSApp.App.getApp(), n = t.transManager, this._request = n.createRequest(HSFPConstants.RequestType.ReplaceParametricStair, [this._oldStairs, this._meta]), e.next = 1, n.commitAsync(this._request);
                    case 1:
                    return this._newEntity = this._request.new, this.context.app.selectionManager.select(this._newEntity), (a = t.cmdManager.current)  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.ReplaceParametricStair  &&  a.mgr.complete(a), e.abrupt("return", this._newEntity);
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "newEntity",
get: function() {

    return this._newEntity
}
}, {

key: "getDescription",
value: function() {

    return "替换参数化楼梯"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.Category
}
}]);
var n
}(HSApp.Cmd.Command)
}
