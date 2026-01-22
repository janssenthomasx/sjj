/**
 * Module: ChangeParametricStairPropertyCmd
 * Original ID: 980820
 * Exports: ChangeParametricStairPropertyCmd
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeParametricStairPropertyCmd = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.ChangeParametricStairPropertyCmd = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = u(this, t))._request = void 0,
        o._stair = void 0,
        o._propertyName = void 0,
        o._propertyValue = void 0,
        o._stair = e,
        o._propertyName = n,
        o._propertyValue = a,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.ChangeParametricStairProperty, [this._stair, this._propertyName, this._propertyValue]), t.commit(this._request);
            var n = this._request.result,
            a = e.cmdManager.current;
            return a  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.ChangeParametricStairProperty  &&  a.mgr.complete(a), n
        }
}, {

key: "getDescription",
value: function() {

    return "修改参数化楼梯参数"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
