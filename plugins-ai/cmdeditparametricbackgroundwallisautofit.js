/**
 * Module: CmdEditParametricBackgroundWallIsAutoFit
 * Original ID: 518313
 * Exports: CmdEditParametricBackgroundWallIsAutoFit
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditParametricBackgroundWallIsAutoFit = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdEditParametricBackgroundWallIsAutoFit = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._content = void 0,
        a._request = void 0,
        a._isAutoFit = void 0,
        a._content = e,
        a._request = void 0,
        a._isAutoFit = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this._request  &&  this.context.transManager.commit(this._request)
        }
}, {

key: "onComplete",
value: function() {

    var e, n, a, o, i;
    this._commitRequest(), (e = t, n = "onComplete", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([])
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    if (this._request = e.createRequest(HSFPConstants.RequestType.EditParametricBackgroundWallIsAutoFit, [this._content, this._isAutoFit]), this._isAutoFit) {

        var t = this._content.parameters.targetFaceInfo;
        if (!t) return;
        this._showLimitTip(t)
    }
}
}, {

key: "_showLimitTip",
value: function(e) {

    HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  ||  e  &&  e.outer  &&  (this._content.isSizeInRangeByTargetFaceInfo(e)  ||  LiveHint.show(ResourceManager.getString("plugin_parametric_background_limittip"), 5e3, void 0, {

        canclose: !0,
        status: LiveHint.statusEnum.warning
    }))
}
}, {

key: "getDescription",
value: function() {

    return "编辑参数化背景墙适配状态"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWall
}
}])
}(HSApp.Cmd.Command)
}
