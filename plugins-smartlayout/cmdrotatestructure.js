/**
 * Module: CmdRotateStructure
 * Original ID: 700418
 * Exports: CmdRotateStructure
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateStructure = void 0;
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
t.CmdRotateStructure = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t)).structure = void 0,
        n.transMgr = void 0,
        n._request = void 0,
        n.rotated = void 0,
        n.structure = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            this._request = this.transMgr.createRequest(HSFPConstants.RequestType.RotateStructure, [this.structure]), e  &&  this.onReceive("dragmove", e)
        }
}, {

key: "onReceive",
value: function(e, n) {

    var o, a, i, r, c, u = !0;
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
        u = (o = t, a = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
return u
}
}, {

key: "onComplete",
value: function() {

    this.rotated  &&  this.transMgr.commit(this._request)
}
}, {

key: "onCancel",
value: function() {

    this._request  &&  (this.transMgr.abort(this._request), this._request = void 0)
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
