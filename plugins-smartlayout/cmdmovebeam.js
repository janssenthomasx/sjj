/**
 * Module: CmdMoveBeam
 * Original ID: 948450
 * Exports: CmdMoveBeam
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveBeam = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589);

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
t.CmdMoveBeam = function(e) {

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t)).beam = void 0,
        i.targetPosition = void 0,
        i.moveonly = void 0,
        i.fromBeam = void 0,
        i.mouseBeginPoint = void 0,
        i._request = void 0,
        i.beam = e,
        i.output = {

            content: i.beam
        },
    i.targetPosition = n,
    i.moveonly = !!o._moveonly,
    i.transMgr = HSApp.App.getApp().transManager,
    i.selectionMgr = HSApp.App.getApp().selectionManager,
    o  &&  o.onPasteSequence  &&  1   == =  o.from.length  &&  (i.fromBeam = o.from[0]),
    i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            if (e) {

                var t = HSApp.App.getApp().getActive2DView(),
                n = e.event,
                o = t.screenPointToModel([n.clientX, n.clientY]);
                this.mouseBeginPoint = {

                    x: o[0],
                    y: o[1]
                }
        } else this.mouseBeginPoint = {

        x: this.beam.x,
        y: this.beam.y
    };
this._request = this.transMgr.createRequest(HSFPConstants.RequestType.MoveBeam, [this.beam, this.mouseBeginPoint, this.fromBeam]), this.beam.setFlagOn(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.targetPosition  &&  this.onReceive("moveto", {

    position: this.targetPosition
})
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        if (!this.isDraggable()  ||  !n.position) return this.mgr.cancel(this), !1;
        this._request.receive(e, n);
        break;
        case "mousemove":
        this._request.receive(e, n);
        break;
        case "dragmove":
        return this._request.receive(e, n), !0;
        case "mousedown":
        return n.event  &&  3   == =  n.event.which ? (this.mgr.cancel(), !1) : (this._onComplete(), !0);
        case "mouseup":
        if (!this.moveonly) return !1;
        case "click":
        if (n.event  &&  3   == =  n.event.which) return this.mgr.cancel(), !1;
        case "dragend":
        return this._onComplete(), !n.trackingMouse;
        case "moveto":
        return this._notSamePosition(n.position) ? (this._request.receive(e, n), (this.targetPosition  ||  this.moveonly)  &&  this._onComplete()) : this.mgr.cancel(this), !0;
        case "keydown":
        case "keyup":
        return n  &&  27   == =  n.keyCode  &&  this.mgr.cancel(this), !0;
        default:
        return !!(o = t, a = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var o, a, i, r, c;
return !0
}
}, {

key: "onCancel",
value: function() {

    this.beam.setFlagOff(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.selectionMgr.unselectAll(), this.selectionMgr.select(this.beam), this._request  &&  (this._request.hideAllSnapAuxilaries(), this.transMgr.abort(this._request), this._request = void 0)
}
}, {

key: "onComplete",
value: function() {

    this._request.hideAllSnapAuxilaries(), this.beam.setFlagOff(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.selectionMgr.unselectAll(), this.selectionMgr.select(this.beam)
}
}, {

key: "_onComplete",
value: function() {

    this.transMgr.commit(this._request), this.mgr.complete(this)
}
}, {

key: "isDraggable",
value: function() {

    if (!this.beam) return !1;
    var e = this.beam.contentType;
    return !!e  &&  (!e.isTypeOf(u.HSCatalog.ContentTypeEnum.Beam)  ||  !HSApp.App.getApp().is3DViewActive())
}
}, {

key: "_notSamePosition",
value: function(e) {

    return !u.HSCore.Util.Math.nearlyEquals(e.x, this.beam.x)  ||  !u.HSCore.Util.Math.nearlyEquals(e.y, this.beam.y)  ||  !u.HSCore.Util.Math.nearlyEquals(e.z, this.beam.z)
}
}])
}(HSApp.Cmd.Command)
}
