/**
 * Module: PushSashAssignWay
 * Original ID: 391
 * Exports: PushSash, PushSashAssignWay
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
o = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PushSash = t.PushSashAssignWay = void 0;
var s,
l = a(n(0)),
h = n(8),
c = n(2),
u = n(13),
p = n(1);
(n = s = t.PushSashAssignWay  ||  (t.PushSashAssignWay = {
})).InwardLeft = "IL",
n.InwardRight = "IR",
n.InwardDown = "ID",
n.InwardDownLeft = "IDL",
n.InwardDownRight = "IDR",
n.InwardUp = "IU",
n.InwardUpLeft = "IUL",
n.InwardUpRight = "IUR",
n.OutwardLeft = "OL",
n.OutwardRight = "OR",
n.OutwardUp = "OU",
n.OutwardUpLeft = "OUL",
n.OutwardUpRight = "OUR",
n.OutwardDown = "OD",
n.OutwardDownLeft = "ODL",
n.OutwardDownRight = "ODR",
n.None = "N",
n.Custom = "C",
n.InwardFloat = "IF",
n.OutwardFloat = "OF";
var d;
d = p.Sash,
i(f, d),
f.prototype.initPushSash = function() {

    this.hardwareManager.create(),
    this.isStandalone  &&  this.updateLabel()
}
,
Object.defineProperty(f.prototype, "withTurningFrameLabel", {

    get: function() {

        return this.label
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "openToward", {

    get: function() {

        return this.hardwareManager.openToward
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "siblingSash", {

    get: function() {

        var e = this;
        return this.topFrame.sashManager.sashes.filter((function(t) {

            return t  ! ==   e
        }
)).filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)).filter((function(e) {

    return e instanceof f
}
)).pop()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "handleHeight", {

    get: function() {

        var e = this.hardwareManager.handle;
        return e.hidden ? 0 : this.polygon.box.ymax - e.position.y
    },
enumerable: !1,
configurable: !0
}),
f.prototype.updatePoly = function(e) {

    d.prototype.updatePoly.call(this, e),
    this.bottomDim.hidden = -1   == =  this.fixedWidth,
    this.bottomDim.updatePoly(),
    this.updateLabel()
}
,
f.prototype.updateLabel = function() {

    var e,
    t,
    n;
    this.isStandalone ? ((this.withTurningFrame  ||  this.truncateFrame)  &&  (n = l.default.point(),
    this.polygon.isEmpty  ||  (e = this.mulManager.fillerManager.fillers.pop().polygon.box,
    t = this.label.fontSize / 2,
    n = l.default.point(e.xmax, e.ymin).translate(l.default.vector(-15, 15 + t))),
    this.label.position = n),
    this.label.text = [this.truncateFrame ? "截断外框" : "", h.DrawParams.Ins.displayTurningFrameForSash  &&  this.withTurningFrame ? "转向框" : ""].join(" "),
    this.label.updatePoly()) : this.label.hidden  ||  (this.label.hidden = !0,
    this.label.updatePoly())
}
,
f.prototype.fixTapIdx = function() {

    if (this.parent instanceof p.Frame) {

        if (this.hardwareManager.openToward   == =  u.OpenToward.Inward)
        return this.opened ? void (this.tapIdx = 6) : void (this.tapIdx = 5);
        this.tapIdx = 4
    }
}
,
Object.defineProperty(f.prototype, "slide", {

    get: function() {

        return this.hardwareManager.slide
    },
set: function(e) {

    this.hardwareManager.slide = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashAssignWay", {

    get: function() {

        var e, t, n = this.hardwareManager;
        if (n.openDirection   == =  u.OpenDirection.None)
        return s.None;
        try {

            for (var r = o(this.sashAssignWayMap), i = r.next(); !i.done; i = r.next()) {

                var a = i.value
                , l = a[1];
                if (n.openToward   == =  l.toward  &&  n.openDirection   == =  l.direction)
                return a[0]
            }
    } catch (t) {

    e = {

        error: t
    }
} finally {

try {

    i  &&  !i.done  &&  (t = r.return)  &&  t.call(r)
} finally {

if (e)
throw e.error
}
}
return s.Custom
},
enumerable: !1,
configurable: !0
}),
f.prototype.properOpenDirectionByPosition = function(e) {

    return 0 < e.x ? u.OpenDirection.Right : u.OpenDirection.Left
}
,
Object.defineProperty(f.prototype, "sashAssignWayMap", {

    get: function() {

        return new Map([[s.InwardLeft, {

                    toward: u.OpenToward.Inward,
                    direction: u.OpenDirection.Left
                }], [s.InwardRight, {

                toward: u.OpenToward.Inward,
                direction: u.OpenDirection.Right
            }], [s.InwardDown, {

            toward: u.OpenToward.Inward,
            direction: u.OpenDirection.Down
        }], [s.InwardDownLeft, {

        toward: u.OpenToward.Inward,
        direction: u.OpenDirection.Left_With_Down
    }], [s.InwardDownRight, {

    toward: u.OpenToward.Inward,
    direction: u.OpenDirection.Right_With_Down
}], [s.InwardUp, {

toward: u.OpenToward.Inward,
direction: u.OpenDirection.Up
}], [s.InwardUpLeft, {

toward: u.OpenToward.Inward,
direction: u.OpenDirection.Left_With_Up
}], [s.InwardUpRight, {

toward: u.OpenToward.Inward,
direction: u.OpenDirection.Right_With_Up
}], [s.OutwardLeft, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Left
}], [s.OutwardRight, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Right
}], [s.OutwardUp, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Up
}], [s.OutwardUpLeft, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Left_With_Up
}], [s.OutwardUpRight, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Right_With_Up
}], [s.OutwardDown, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Down
}], [s.OutwardDownLeft, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Left_With_Down
}], [s.OutwardDownRight, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Right_With_Down
}], [s.InwardFloat, {

toward: u.OpenToward.Inward,
direction: u.OpenDirection.Float
}], [s.OutwardFloat, {

toward: u.OpenToward.Outward,
direction: u.OpenDirection.Float
}]])
},
enumerable: !1,
configurable: !0
}),
f.prototype.box = function() {

    return this.hardwareManager.handle.dim.box.merge(d.prototype.box.call(this))
}
,
f.prototype.draw = function(e) {

    this.fixTapIdx(),
    d.prototype.draw.call(this, e),
    this.openSash()
}
,
f.prototype.toJSON = function() {

    var e = d.prototype.toJSON.call(this);
    return e.opened = this.opened,
    e.isDoor = this.isDoor,
    e.bd = this.bottomDim.toJSON(),
    e.fw = this.fixedWidth,
    e.wtf = this.withTurningFrame,
    e.tf = this.truncateFrame,
    e.od = this.openDegree,
    e
}
,
f.prototype.deserialize = function(e) {

    return d.prototype.deserialize.call(this, e),
    this.opened = e.opened,
    this.isDoor = void 0  ! ==   e.isDoor ? e.isDoor : h.DrawParams.Ins.sashAsDoor,
    e.bd  &&  (this.bottomDim = new p.SashBottomDim(this),
    this.bottomDim.deserialize(e.bd)),
    e.fixedWidth  &&  (e.fw = e.fixedWidth),
    this.fixedWidth = e.fw  ||  -1,
    this.withTurningFrame = void 0   == =  e.wtf ? h.DrawParams.Ins.withTurningFrameForSash : e.wtf,
    this.truncateFrame = void 0  ! ==   e.tf  &&  e.tf,
    this.openDegree = e.od  ||  90,
    this
}
,
f.prototype.fitOpenDirection = function(e, t) {

    !e  ||  e.hardwareManager.openDirection  ! ==   u.OpenDirection.Left  &&  e.hardwareManager.openDirection  ! ==   u.OpenDirection.Right ? this.hardwareManager.openDirection = this.properOpenDirectionByPosition(t) : this.hardwareManager.openDirection = e.hardwareManager.openDirection,
    t = this.hardwareManager.openToward,
    e = this.hardwareManager.openDirection,
    h.DrawParams.Ins.sashDoubleWayOpen  &&  this.type  ! ==   p.ShapeType.Screen  &&  (e   == =  u.OpenDirection.Left  &&  t   == =  u.OpenToward.Inward ? this.hardwareManager.openDirection = u.OpenDirection.Left_With_Down : e   == =  u.OpenDirection.Left  &&  t   == =  u.OpenToward.Outward ? this.hardwareManager.openDirection = u.OpenDirection.Left_With_Up : e   == =  u.OpenDirection.Right  &&  t   == =  u.OpenToward.Inward ? this.hardwareManager.openDirection = u.OpenDirection.Right_With_Down : e   == =  u.OpenDirection.Right  &&  t   == =  u.OpenToward.Outward  &&  (this.hardwareManager.openDirection = u.OpenDirection.Right_With_Up))
}
,
f.prototype.fitOpenToward = function(e) {

    e  &&  (e.hardwareManager.openToward = u.OpenToward.Outward,
    this.hardwareManager.openToward = u.OpenToward.Inward)
}
,
f.prototype.closeSash = function() {

    this.gshape  &&  c.ShapeHelper.restoreShapeMatrix(this.gshape)
}
,
f.prototype.openSash = function() {

    var e,
    t,
    n;
    this.gshape  &&  (this.closeSash(),
    this.opened)  &&  (n = (n = this.hardwareManager.hingeEdge)  ||  this.hardwareManager.edgeRotateBasedByOpenDirection())instanceof l.default.Segment  &&  c.Utils.isHorizOrVer(n)  &&  (e = this.hardwareManager.openToward   == =  u.OpenToward.Outward,
    h.DrawParams.Ins.reverseInnerOuter  &&  (e = !e),
    this.hardwareManager.isLeftOpen  ||  this.hardwareManager.isRightOpen ? (t = Math.PI / 180 * 10 * (e ? -1 : 1) * (this.hardwareManager.isLeftOpen ? 1 : -1),
    n = this.hardwareManager.isLeftOpen ? this.polygon.box.xmin : this.polygon.box.xmax,
    this.gshape.y(-n * t * .9),
    this.gshape.skewY(t),
    this.gshape.scaleX(.9),
    this.gshape.x(n * (1 - .9))) : (this.hardwareManager.isUpOpen  ||  this.hardwareManager.isDownOpen)  &&  (t = Math.PI / 180 * 10 * (e ? -1 : 1) * (this.hardwareManager.isUpOpen ? 1 : -1),
    this.gshape.x(-(this.hardwareManager.isUpOpen ? this.polygon.box.ymin : this.polygon.box.ymax) * t * .9),
    this.gshape.skewX(t),
    this.gshape.y((this.hardwareManager.isUpOpen ? this.polygon.box.ymin : this.polygon.box.ymax) * (1 - .9)),
    this.gshape.scaleY(.9)))
}
,
Object.defineProperty(f.prototype, "Zindex", {

    get: function() {

        return c.DisplayUtils.sortSashZIndexes(this)
    },
enumerable: !1,
configurable: !0
}),
f.prototype.translate = function(e) {

    d.prototype.translate.call(this, e),
    this.bottomDim.translate(e),
    this.label.translate(e)
}
,
i = f;
function f(e, t, n, r) {

    return void 0   == =  r  &&  (r = p.ShapeType.Sash),
    n = d.call(this, e, t, n, r)  ||  this,
    n.opened = h.DrawParams.Ins.sashOpen,
    n.isDoor = h.DrawParams.Ins.sashAsDoor,
    n.fixedWidth = -1,
    n.withTurningFrame = h.DrawParams.Ins.withTurningFrameForSash,
    n.truncateFrame = !1,
    n.openDegree = 90,
    n.hardwareManager = new u.PushSashHardwareManager(n),
    r   == =  p.ShapeType.ShadePushSash  &&  (n.hardwareManager.handle.hidden = !0),
    n.isDoor  &&  (n.hardwareManager.handleType = p.HardwareShape.Handle2,
    n.hardwareManager.hingeCount = 3),
    n.bottomDim = new p.SashBottomDim(n),
    n.bottomDim.hidden = !0,
    n.label = new p.Label(n, l.default.point(), h.DrawParams.Ins.displayTurningFrameForSash  &&  n.withTurningFrame ? "转向框" : ""),
    n.label.align = p.TextAlign.Right,
    n.initPushSash(),
    n
}
t.PushSash = i
}
