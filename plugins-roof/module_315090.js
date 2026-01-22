/**
 * Module: module_315090
 * Original ID: 315090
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
        (a = u(this, t))._productMeta = void 0,
        a._data = void 0,
        a._productMeta = e,
        a._data = n,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager,
            n = t.createRequest(HSFPConstants.RequestType.AddProduct, [this._productMeta, null, null, null, null, null, null, this._data]);
            t.commit(n);
            var a = n.result,
            r = e.cmdManager.current;
            return r  &&  r.type  &&  r.type   == =  HSFPConstants.CommandType.CreateRoof  &&  r.mgr.complete(r), a
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "创建参数化屋顶"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
