/**
 * Module: CmdEditParametricContentBase
 * Original ID: 651680
 * Exports: CmdEditParametricContentBase
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditParametricContentBase = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdEditParametricContentBase = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t))._content = void 0,
        n._requestType = void 0,
        n._request = void 0,
        n._content = e,
        n._requestType = HSFPConstants.RequestType.EditParametricContentBase,
        n._request = void 0,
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

    this._commitRequest(), g(t, "onComplete", this, 3)([{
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

    var a, o = this;
    return "onReset"   == =  e ? (HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(this._content.seekId).then((function() {

        var t;
        null   == =  (t = o._request)  ||  void 0   == =  t  ||  t.receive(e, n)
    })), !0) : (null   == =  (a = this._request)  ||  void 0   == =  a  ||  a.receive(e, n), !!g(t, "onReceive", this, 3)([e, n]))
}
}, {

key: "getCategory",
value: function() {

    return this._content instanceof d.HSCore.Model.ParametricBathroomCabinet ? HSFPConstants.LogGroupTypes.ParametricBathroomCabinet : this._content instanceof d.HSCore.Model.ParametricCurtain ? HSFPConstants.LogGroupTypes.ParametricCurtain : HSFPConstants.LogGroupTypes.ParametricContentBase
}
}, {

key: "getDescription",
value: function() {

    return this._content instanceof d.HSCore.Model.ParametricBathroomCabinet ? "编辑参数化浴室柜" : this._content instanceof d.HSCore.Model.ParametricCurtain ? "编辑参数化窗帘" : "编辑参数化软装"
}
}])
}(HSApp.Cmd.Command)
}
