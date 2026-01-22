/**
 * Module: CmdMoveStructure
 * Original ID: 839512
 * Exports: CmdMoveStructure
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveStructure = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589),
d = n(105693);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function m(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdMoveStructure = function(e) {

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = p(this, t)).structure = void 0,
        i.targetPosition = void 0,
        i.moveonly = void 0,
        i.selectionMgr = void 0,
        i._completed = void 0,
        i.beginPosition = void 0,
        i.mouseBeginPoint = void 0,
        i._request = void 0,
        i.transMgr = void 0,
        i._perfLog = log.logger(d.PerformanceLogCategory.Operation),
        i.structure = e,
        i.output = {

            content: i.structure
        },
    i.beginPosition = {

        x: i.structure.x,
        y: i.structure.y,
        z: i.structure.z
    },
i.targetPosition = n,
i.moveonly = !!o._moveonly,
i.transMgr = HSApp.App.getApp().transManager,
i.selectionMgr = HSApp.App.getApp().selectionManager,
i._completed = !1,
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

        x: this.structure.x,
        y: this.structure.y
    };
this._request = this.transMgr.createRequest(HSFPConstants.RequestType.MoveStructure, [this.structure, this.mouseBeginPoint]), this.structure.setFlagOn(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.targetPosition ? this.onReceive("moveto", {

    position: this.targetPosition
}) : this.structure.hideFaces()
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        if (!this.isDraggable()  ||  !n.position) return this.mgr.cancel(this), !1;
        this._request  &&  this._request.receive(e, n);
        break;
        case "mousemove":
        this._request  &&  this._request.receive(e, n);
        break;
        case "dragmove":
        return this._request  &&  this._request.receive(e, n), !0;
        case "mousedown":
        return !n.event  ||  3  ! ==   n.event.which  ||  (this.mgr.cancel(), !1);
        case "mouseup":
        return !!this.moveonly  &&  (!!this._notSamePosition(this.beginPosition)  &&  (this._onComplete(), !0));
        case "click":
        if (n.event  &&  3   == =  n.event.which) return this.mgr.cancel(), !1;
        case "dragend":
        return !!this._notSamePosition(this.beginPosition)  &&  (this._onComplete(), !n.trackingMouse);
        case "moveto":
        return this._notSamePosition(n.position) ? (this._request  &&  this._request.receive(e, n), (this.targetPosition  ||  this.moveonly)  &&  this._onComplete()) : this.mgr.cancel(this), !0;
        case "keydown":
        case "keyup":
        return n  &&  27   == =  n.keyCode  &&  this.mgr.cancel(this), !0;
        default:
        return !!m(t, "onReceive", this, 3)([e, n])
    }
return !0
}
}, {

key: "onCancel",
value: function(e) {

    m(t, "onCancel", this, 3)([e]), this.structure.setFlagOff(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.selectionMgr.unselectAll(), this.selectionMgr.select(this.structure), this._request  &&  (this._request.hideAllSnapAuxilaries(), this.structure.showFaces(), this.transMgr.abort(this._request), this._request = void 0)
}
}, {

key: "onComplete",
value: function(e) {

    m(t, "onComplete", this, 3)([e]), this._request.hideAllSnapAuxilaries(), this.structure.setFlagOff(u.HSCore.Model.StructureFlagEnum.dragOn, !0), this.selectionMgr.unselectAll(), this.selectionMgr.select(this.structure)
}
}, {

key: "_onComplete",
value: function() {

    this._completed  ||  (this._perfLog.time(d.PerformanceOperationTypes.StructrueMoveCompleted), this._completed = !0, this.structure.showFaces(), this.transMgr.commit(this._request), this.mgr.complete(this), this._perfLog.timeEnd(d.PerformanceOperationTypes.StructrueMoveCompleted, !0))
}
}, {

key: "isDraggable",
value: function() {

    if (!this.structure) return !1;
    var e = this.structure.contentType;
    return !!e  &&  (!e.isTypeOf(u.HSCatalog.ContentTypeEnum.Beam)  ||  !HSApp.App.getApp().is3DViewActive())
}
}, {

key: "_notSamePosition",
value: function(e) {

    return !u.HSCore.Util.Math.nearlyEquals(e.x, this.structure.x)  ||  !u.HSCore.Util.Math.nearlyEquals(e.y, this.structure.y)  ||  !u.HSCore.Util.Math.nearlyEquals(e.z, this.structure.z)
}
}])
}(HSApp.Cmd.Command)
}
