/**
 * Module: CmdResizeStructure
 * Original ID: 571299
 * Exports: CmdResizeStructure
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdResizeStructure = void 0;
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
t.CmdResizeStructure = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t)).structure = e,
        o.transMgr = void 0,
        o._draggingGizmo = void 0,
        o._request = void 0,
        o._draggingGizmo = n,
        o.transMgr = HSApp.App.getApp().transManager,
        o
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._request = this.transMgr.createRequest(HSFPConstants.RequestType.ResizeStructure, [this.structure, this._draggingGizmo])
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragmove":
        if (!n.offset) return !1;
        this._request.receive(e, n);
        break;
        case "dragend":
        this._onComplete();
        break;
        default:
        return (o = t, a = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var o, a, i, r, c;
return !0
}
}, {

key: "_onComplete",
value: function() {

    this.transMgr.commit(this._request), this.mgr.complete(this)
}
}])
}(HSApp.Cmd.Command)
}
