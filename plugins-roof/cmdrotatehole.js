/**
 * Module: CmdRotateHole
 * Original ID: 125591
 * Exports: CmdRotateHole
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateHole = void 0;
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
t.CmdRotateHole = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).hole = void 0,
        n.transMgr = void 0,
        n._session = void 0,
        n._request = void 0,
        n.rotated = void 0,
        n.hole = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function(e) {

            this._session = this.context.transManager.startSession(), this._request = this.transMgr.createRequest(HSFPConstants.RequestType.RotateHole, [this.hole]), e  &&  this.onReceive("dragmove", e)
        }
}, {

key: "onReceive",
value: function(e, n) {

    var a, r, o, i, u, c = !0;
    switch (e) {

        case "mouseup":
        case "sliderdragend":
        case "hotkeyend":
        case "sliderdragmove":
        break;
        case "dragmove":
        case "hotkey":
        var d = n.delta;
        if (isNaN(d)) break;
        this.rotated = !0, this._request.receive(e, n);
        break;
        default:
        c = (a = t, r = "onReceive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

            return u.apply(o, e)
        } : u)([e, n])
}
return c
}
}, {

key: "onComplete",
value: function() {

    this.rotated  &&  this.transMgr.commit(this._request), this._session  &&  this._session.commit()
}
}, {

key: "onCancel",
value: function() {

    this._request  &&  (this.transMgr.abort(this._request), this._request = void 0), this._session  &&  this._session.abort()
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
