/**
 * Module: Handle
 * Original ID: 373
 * Exports: Handle
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Handle = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(1);
a = h.HardwareOnFrame,
i(c, a),
Object.defineProperty(c.prototype, "handlePosition", {

    get: function() {

        return this.position
    },
enumerable: !1,
configurable: !0
}),
c.prototype.hardwareShapeDirection = function() {

    var e = this.edge
    ,
    t = this.positionOffsetDirection().rotate90CCW();
    return this._alwaysPointToBottom ? this.pointToBottom(t, e) : t
}
,
c.prototype.pointToBottom = function(e, t) {

    return t = (t = t instanceof s.default.Arc ? s.default.segment(t.start, t.end) : t).slope > Math.PI / 4  &&  t.slope < Math.PI / 4 * 3  ||  t.slope > Math.PI / 4 * 5  &&  t.slope < Math.PI / 4 * 7,
    t  &&  e.y < 0  ||  !t  &&  e.x < 0 ? e.invert() : e
}
,
c.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this._dockOppositeWithOpenDirection = e._dockOppositeWithOpenDirection,
    this._alwaysPointToBottom = e._alwaysPointToBottom,
    this
}
,
c.prototype.recreate = function() {

    return new c(this.manager).cloneFrom(this)
}
,
c.forDoor = function(e, t) {

    return new c(e, {

        hardwareShape: t = void 0   == =  t ? h.HardwareShape.Handle2 : t,
        alwaysPointToBottom: !1
    })
}
,
c.forFold = function(e) {

    return new c(e, {

        hardwareShape: h.HardwareShape.HandleForFold,
        dockOppositeWithOpenDirection: !1,
        dockSide: h.DockSide.Outside
    })
}
,
c.forSlide = function(e) {

    return new c(e, {

        hardwareShape: h.HardwareShape.HandleForSlide,
        alwaysPointToBottom: !1
    })
}
,
c.forSlide2 = function(e) {

    return new c(e, {

        hardwareShape: h.HardwareShape.HandleForSlide2,
        alwaysPointToBottom: !1,
        dockSide: h.DockSide.Inside,
        useProfileColor: !0
    })
}
,
c.lock = function(e) {

    return new c(e, {

        hardwareShape: h.HardwareShape.Lock
    })
}
,
c.lock2 = function(e) {

    return new c(e, {

        hardwareShape: h.HardwareShape.Lock2,
        alwaysPointToBottom: !1,
        dockSide: h.DockSide.Outside
    })
}
,
i = c;
function c(e, t) {

    var n = a.call(this, e, h.ShapeType.Handle)  ||  this;
    return n.manager = e,
    n.editTool = l.ToolType.editHandle,
    n._dockOppositeWithOpenDirection = !0,
    n._alwaysPointToBottom = !0,
    n.hardwareShape = h.HardwareShape.Handle,
    t  &&  (t.hardwareShape  &&  (n.hardwareShape = t.hardwareShape),
    void 0  ! ==   t.dockOppositeWithOpenDirection  &&  (n._dockOppositeWithOpenDirection = t.dockOppositeWithOpenDirection),
    void 0  ! ==   t.alwaysPointToBottom  &&  (n._alwaysPointToBottom = t.alwaysPointToBottom),
    void 0  ! ==   t.dockSide  &&  (n._dockSide = t.dockSide),
    void 0  ! ==   t.useProfileColor  &&  (n.useProfileColor = t.useProfileColor)),
    n
}
t.Handle = i
}
