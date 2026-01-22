/**
 * Module: MoveStructureRequest
 * Original ID: 29969
 * Exports: MoveStructureRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveStructureRequest = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
g = n(611975);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.MoveStructureRequest = function(e) {

    function t(e, n) {

        var o;
        (0, i.default)(this, t),
        (o = m(this, t)).structure = e,
        o.layer = void 0,
        o.snaphelper = void 0,
        o.basePoint = void 0,
        o.mouseBeginPoint = void 0,
        o.signalHostChanged = void 0,
        o.dragged = void 0,
        o.selectionMgr = void 0,
        o.layer = o.structure.getUniqueParent(),
        o.signalHostChanged = new d.HSCore.Util.Signal,
        o.dragged = !1,
        o.basePoint = {

            x: o.structure.x,
            y: o.structure.y
        },
    o.mouseBeginPoint = n,
    o.selectionMgr = HSApp.App.getApp().selectionManager,
    HSApp.Util.Selection.hasOnlySelected(o.structure)  ||  (o.selectionMgr.unselectAll(), o.selectionMgr.select(o.structure));
    var a = {

        layer: o.layer,
        snapMaster: o.structure
    };
return o.snaphelper = new g.SnapHelper(a),
d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(o.layer),
o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i;
            return this.snaphelper.hideAuxiliaries(), this.structure.rebuild(), d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", o = this, a = 3, i = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([]), this.structure
    }
}, {

key: "onReceive",
value: function(e, t) {

    switch (e) {

        case "moveto":
        this._moveTo(t.position);
        break;
        case "dragstart":
        var n = t.viewType  &&  "2d"   == =  t.viewType ? t.position  ||  [] : [this.structure.x, this.structure.y, this.structure.z + d.HSCore.Util.Content.getAltitude(this.structure)];
        return this.mouseBeginPoint = {

            x: n[0],
            y: n[1]
        }, this.dragged = !0, !0;
    case "mousemove":
    if (this.dragged) return !1;
    case "dragmove":
    if (!t.position) return !1;
    var o = this._calcMoveOffset(t),
    a = o.delta,
    i = o.newMousePos;
    this.move(a, i), this._changeCursorStatus();
    var r = d.HSCore.Util.Content.getFloorContentIn(this.structure, t.pickedLayer);
    return this.structure.isWallPart()  ||  this._addToHost(r), !0
}
return !0
}
}, {

key: "_calcMoveOffset",
value: function(e) {

    var t = new p.Vector2({

        x: e.position[0],
        y: e.position[1]
    }),
n = new p.Vector2({

    x: t.x - this.mouseBeginPoint.x,
    y: t.y - this.mouseBeginPoint.y
});
return this.structure.replaceParent(e.pickedLayer), {

    delta: n,
    newMousePos: t
}
}
}, {

key: "move",
value: function(e, t) {

    var n;
    this._updateStructurePosition(e);
    var o = null   == =  (n = this.snaphelper)  ||  void 0   == =  n ? void 0 : n.doSnap();
    if (o) {

        var a = o.dx ? o.dx : 0,
        i = o.dy ? o.dy : 0;
        this.structure.x  +=  a, this.structure.y  +=  i, o.center  &&  o.drotation  &&  (this.structure.rotateAround(o.center, o.drotation), this.basePoint = {

            x: this.structure.x,
            y: this.structure.y
        }, this.mouseBeginPoint = t), this.structure.dirtyPosition()
}
}
}, {

key: "_updateStructurePosition",
value: function(e) {

    var t = this.basePoint;
    this.structure.x = t.x + e.x, this.structure.y = t.y + e.y, this.structure.dirtyPosition()
}
}, {

key: "_changeCursorStatus",
value: function() {

    HSApp.App.getApp().getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "_addToHost",
value: function(e) {

    var t = this.structure.getHost();
    t  !=  e  &&  (this.structure.assignTo(e), this.signalHostChanged.dispatch({

        oldHost: t,
        newHost: e
    }))
}
}, {

key: "_moveTo",
value: function(e) {

    this.structure.parent  &&  e  &&  this.structure  &&  (void 0  ! ==   e.x  &&  (this.structure.x = e.x), void 0  ! ==   e.y  &&  (this.structure.y = e.y), void 0  ! ==   e.z  &&  (this.structure.z = e.z), void 0  ! ==   e.ZRotation  &&  (this.structure.rotation = e.ZRotation), void 0  ! ==   e.XRotation  &&  (this.structure.XRotation = e.XRotation), void 0  ! ==   e.YRotation  &&  (this.structure.YRotation = e.YRotation))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "hideAllSnapAuxilaries",
value: function() {

    this.snaphelper.hideAuxiliaries()
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
