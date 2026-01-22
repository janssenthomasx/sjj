/**
 * Module: CmdChangeBeamType
 * Original ID: 406323
 * Exports: CmdChangeBeamType
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeBeamType = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdChangeBeamType = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._isPrimaryBeam = !1,
        n.beam = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            this._isPrimaryBeam = e.isPrimaryBeam, this._request = this.transMgr.createRequest(HSFPConstants.RequestType.ChangeBeamType, [this.beam, e.isPrimaryBeam])
        }
}, {

key: "onReceive",
value: function(e, n) {

    return !!(o = t, a = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(i, e)
    } : c)([e, n]);
var o, a, i, r, c
}
}, {

key: "onComplete",
value: function() {

    this.transMgr.commit(this._request)
}
}, {

key: "getMode",
value: function() {

    return this._isPrimaryBeam ? "primary" : "secondary"
}
}])
}(HSApp.Cmd.Command)
}
