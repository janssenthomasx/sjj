/**
 * Module: module_622130
 * Original ID: 622130
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(203706);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._roof = void 0,
        a._request = void 0,
        a._curve = void 0,
        a._roof = e,
        a._curve = n,
        a
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.UpdateRoofDirection, [this._roof, this._curve]);
            var n = this._request.result,
            a = e.cmdManager.current;
            return a  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.UpdateRoofDirection  &&  a.mgr.complete(a), n
        }
}, {

key: "_commitRequest",
value: function() {

    this._request  &&  this.context.transManager.commit(this._request)
}
}, {

key: "onComplete",
value: function() {

    var e, n, a, r, o, i = this,
    u = c.ClipTaskIntergration.getInstance();
    u.listenClipTaskSignal(), u.runClipTaskDefer((function() {

        return i._commitRequest()
    }), u.isNeedShowUI(this._roof)), (e = t, n = "onComplete", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

    return o.apply(a, e)
} : o)([{
}])
}
}, {

key: "getDescription",
value: function() {

    return "修改参数化屋顶方向"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
