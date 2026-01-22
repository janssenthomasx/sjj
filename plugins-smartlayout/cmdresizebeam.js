/**
 * Module: CmdResizeBeam
 * Original ID: 483367
 * Exports: CmdResizeBeam
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdResizeBeam = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(518193);

function d(e, t, n) {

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
t.CmdResizeBeam = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = d(this, t)).beam = e,
        o.transMgr = void 0,
        o._draggingGizmo = void 0,
        o._request = void 0,
        o._draggingGizmo = n,
        o.transMgr = u.HSApp.App.getApp().transManager,
        o
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.transMgr.createRequest(HSFPConstants.RequestType.ResizeBeam, [this.beam, this._draggingGizmo])
        }
}, {

key: "onReceive",
value: function(e, n) {

    var o, a, i, r, c, u;
    switch (e) {

        case "dragmove":
        return !!n.offset  &&  !(null   == =  (o = this._request)  ||  void 0   == =  o  ||  !o.receive(e, n));
        case "dragend":
        return this._onComplete(), !0;
        default:
        return (a = t, i = "onReceive", r = this, c = 3, u = (0, s.default)((0, l.default)(1 & c ? a.prototype : a), i, r), 2 & c  &&  "function"  ==  typeof u ? function(e) {

            return u.apply(r, e)
        } : u)([e, n])
}
}
}, {

key: "_onComplete",
value: function() {

    this._request  &&  this.transMgr.commit(this._request), this.mgr.complete(this)
}
}])
}(u.HSApp.Cmd.Command)
}
