/**
 * Module: module_832120
 * Original ID: 832120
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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = u(this, t))._oldRoof = void 0,
        a._meta = void 0,
        a._request = void 0,
        a._oldRoof = e,
        a._meta = n,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.ReplaceRoof, [this._oldRoof, this._meta]), t.commit(this._request);
            var n = this._request.result,
            a = e.cmdManager.current;
            return a  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.ReplaceRoof  &&  a.mgr.complete(a), n
        }
}, {

key: "getDescription",
value: function() {

    return "替换参数化屋顶"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
