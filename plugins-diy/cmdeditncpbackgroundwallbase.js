/**
 * Module: CmdEditNCPBackgroundWallBase
 * Original ID: 714962
 * Exports: CmdEditNCPBackgroundWallBase
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditNCPBackgroundWallBase = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589),
u = n(518193),
p = n(203706);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function h(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdEditNCPBackgroundWallBase = function(e) {

    function t(e) {

        var n,
        a = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

            clip: !1
        };
    return (0, o.default)(this, t),
    (n = g(this, t))._content = void 0,
    n._requestType = void 0,
    n._request = void 0,
    n._options = void 0,
    n._content = e,
    n._requestType = HSFPConstants.RequestType.EditNCPBackgroundWallBase,
    n._request = void 0,
    n._options = a,
    n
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

    var e = this,
    n = p.ClipTaskIntergration.getInstance();
    this._options.clip ? (n.listenClipTaskSignal(), n.runClipTaskDefer((function() {

        return e._commitRequest()
    }), n.isNeedShowUI(this._content))) : (n.unlistenClipTaskSignal(), this._commitRequest()), h(t, "onComplete", this, 3)([{
    }])
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._request = e.createRequest(this._requestType, [this._content])
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o = this,
    i = p.ClipTaskIntergration.getInstance();
    return i.unlistenClipTaskSignal(), i.listenClipTaskSignal(), "onReset"   == =  e ? (u.HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(this._content.seekId).then((function() {

        var t;
        null   == =  (t = o._request)  ||  void 0   == =  t  ||  t.receive(e, n)
    })), !0) : (null   == =  (a = this._request)  ||  void 0   == =  a  ||  a.receive(e, n), !!h(t, "onReceive", this, 3)([e, n]))
}
}, {

key: "getCategory",
value: function() {

    return this._content instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall ? HSFPConstants.LogGroupTypes.ParametricBackgroundWall : HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    return this._content instanceof d.HSCore.Model.NCustomizedParametricBackgroundWall ? "编辑参数化背景墙" : "编辑参数化单元"
}
}])
}(u.HSApp.Cmd.Command)
}
