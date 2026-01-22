/**
 * Module: module_892013
 * Original ID: 892013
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

    function t(e, n, a, o, i, s) {

        var l;
        return (0, r.default)(this, t),
        (l = u(this, t))._oldRoof = void 0,
        l._meta = void 0,
        l._layer = void 0,
        l._info = void 0,
        l._roomHeight = void 0,
        l._linkWallIds = void 0,
        l._request = void 0,
        l._oldRoof = e,
        l._meta = n,
        l._layer = a,
        l._info = o,
        l._roomHeight = i,
        l._linkWallIds = s,
        l
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.ToggleGenerateRoof, [this._oldRoof, this._meta, this._layer, this._info, this._roomHeight, this._linkWallIds]), t.commit(this._request);
            var n = this._request.result,
            a = e.cmdManager.current;
            return a  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.ToggleGenerateRoof  &&  a.mgr.complete(a), n
        }
}, {

key: "getDescription",
value: function() {

    return "创建参数化屋顶-切换区域预览"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
