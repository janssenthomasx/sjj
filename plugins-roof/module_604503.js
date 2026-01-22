/**
 * Module: module_604503
 * Original ID: 604503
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
l = a(n(690294)),
u = n(635589);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, a, o, i) {

        var s;
        return (0, r.default)(this, t),
        (s = c(this, t))._meta = void 0,
        s._layer = void 0,
        s._info = void 0,
        s._roomHeight = void 0,
        s._linkWallIds = void 0,
        s._request = void 0,
        s._meta = e,
        s._layer = n,
        s._info = a,
        s._roomHeight = o,
        s._linkWallIds = i,
        s
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = HSApp.App.getApp(),
            t = e.transManager;
            this._request = t.createRequest(HSFPConstants.RequestType.AddRoof, [{

                    meta: this._meta,
                    layer: this._layer,
                    loop: this._info.loop.loop,
                    roomHeight: this._roomHeight,
                    linkWallIds: this._linkWallIds,
                    generatedType: u.HSCore.Model.ParametricRoofGeneratedTypeEnum.AUTO,
                    isPreview: !0
                }]), t.commit(this._request);
        var n = this._request.result,
        a = e.cmdManager.current;
        return a  &&  a.type  &&  a.type   == =  HSFPConstants.CommandType.AddRoof  &&  a.mgr.complete(a), n
    }
}, {

key: "getDescription",
value: function() {

    return "创建参数化屋顶-预览"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
