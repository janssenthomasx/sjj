/**
 * Module: CmdChangePocketOuterHeight
 * Original ID: 721461
 * Exports: CmdChangePocketOuterHeight
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.CmdChangePocketOuterHeight = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294));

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

function p(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.CmdChangePocketOuterHeight = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).entity = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n._request = n.transMgr.createRequest(HSFPConstants.RequestType.ChangeMoldingSize, [n.entity, "outerHeight"]),
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "onReceive",
value: function(e, n) {

    return "changeHeight"  ! ==   e ? p(t, "onReceive", this, 3)([e, n]) : (this._request.receive("change", n), !0)
}
}, {

key: "onComplete",
value: function(e) {

    this.transMgr.commit(this._request)
}
}, {

key: "getDescription",
value: function() {

    return "改变线条高"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).entity = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n._request = n.transMgr.createRequest(HSFPConstants.RequestType.ChangeMoldingSize, [n.entity, "outerThickness"]),
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "onReceive",
value: function(e, n) {

    return "changeWidth"  ! ==   e ? p(t, "onReceive", this, 3)([e, n]) : (this._request.receive("change", n), !0)
}
}, {

key: "onComplete",
value: function(e) {

    this.transMgr.commit(this._request)
}
}, {

key: "getDescription",
value: function() {

    return "改变线条宽"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
