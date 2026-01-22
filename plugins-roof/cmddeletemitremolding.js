/**
 * Module: CmdDeleteMitreMolding
 * Original ID: 178682
 * Exports: CmdDeleteMitreMolding
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteMitreMolding = void 0;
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
t.CmdDeleteMitreMolding = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).mitre = void 0,
        n.transMgr = void 0,
        n._request = void 0,
        n.mitre = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.transMgr.createRequest(HSFPConstants.RequestType.DeleteMitreMolding, [this.mitre])
        }
}, {

key: "onReceive",
value: function(e, n) {

    return !!(a = t, r = "onReceive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(o, e)
    } : u)([e, n]);
var a, r, o, i, u
}
}, {

key: "onComplete",
value: function() {

    this.transMgr.commit(this._request)
}
}, {

key: "getDescription",
value: function() {

    return "删除阳角线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
