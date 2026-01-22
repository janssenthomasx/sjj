/**
 * Module: Area
 * Original ID: 356
 * Exports: Area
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
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Area = void 0;
var l,
h = s(n(55)),
c = s(n(0)),
u = n(8),
p = n(2),
d = n(1);
l = d.Filler,
i(f, l),
Object.defineProperty(f.prototype, "inGuardSash", {

    get: function() {

        return this.host instanceof d.GuardSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "scriptBasedSpec", {

    get: function() {

        return !(!u.DrawParams.Ins.scriptGlassSpecBased  ||  this.glassSpec.spec  &&  this.glassSpec.spec  ! ==   u.DrawParams.Ins.glassSpec.spec)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "beadHidden", {

    get: function() {

        return this.host instanceof d.Frame  &&  !u.DrawParams.Ins.fixedBeadShown  ||  this.host instanceof d.Sash  &&  !u.DrawParams.Ins.sashBeadShown
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "fixedSpecDesc", {

    get: function() {

        var e, t = [];
        return this.glassSpec.spec  &&  t.push(this.glassSpec.spec),
        0 < this.glassSpec.technics.length  &&  (e = this.glassSpec.technics.map((function(e) {

            return e[1]  ||  ""
        }
)),
t.push(e.join("/"))),
t.join("/")
},
enumerable: !1,
configurable: !0
}),
f.prototype.updatePoly = function(e) {

    this.fixedSpec  &&  (this.fixedSpec.text = this.glassSpec.customText  ||  this.fixedSpecDesc,
    this.fixedSpec.hidden = this.scriptBasedSpec,
    this.fixedSpec.updatePoly()),
    this.spec  &&  (this.spec.hidden = !this.spec.text,
    this.fixedSpec.hidden  ||  (this.spec.hidden = !0)),
    this.updateTurningFrameLabel()
}
,
f.prototype.updateTurningFrameLabel = function() {

    var e,
    t,
    n;
    this.withTurningFrameLabel  &&  (this.host instanceof d.Frame ? (this.withTurningFrame  &&  (n = c.default.point(),
    this.polygon.isEmpty  ||  (e = this.polygon.box,
    t = this.withTurningFrameLabel.fontSize / 2,
    n = c.default.point(e.xmax, e.ymin).translate(c.default.vector(-15, 15 + t))),
    this.withTurningFrameLabel.position = n),
    this.withTurningFrameLabel.text = u.DrawParams.Ins.displayTurningFrame  &&  this.withTurningFrame ? "转向框" : "",
    this.withTurningFrameLabel.updatePoly()) : this.withTurningFrameLabel.text  &&  (this.withTurningFrameLabel.text = "",
    this.withTurningFrameLabel.updatePoly()))
}
,
f.prototype.draw = function(e) {

    l.prototype.draw.call(this, e)
}
,
f.prototype.highlight = function(e) {

    p.DisplayUtils.highlight(e, this.vshape[0], p.ShapeColor.getGlass(this.where, !0))
}
,
Object.defineProperty(f.prototype, "highlighted", {

    get: function() {

        return p.DisplayUtils.isHighlight(this.vshape[0])
    },
enumerable: !1,
configurable: !0
}),
f.prototype.hitBar = function(e, t) {

    var n = this.hitArea(e, t);
    t = this.bead ? this.bead.hitBar(e, t) : p.HitResult.None;
    return n  ||  t
}
,
f.prototype.hitArea = function(e, t) {

    var n = p.Utils.applyMatrixMultiply(this.topFrame.getParentMatrices());
    return (this.bead ? this.bead.innerPoly : [this.polygon]).some((function(t) {

        return t.clone().transform(n).contains(e)
    }
)) ? p.HitResult.Glass : p.HitResult.None
}
,
f.prototype.delete = function() {
}
,
f.prototype.hideAssist = function() {

    this.bead  &&  this.bead.hideAssist()
}
,
f.prototype.translate = function(e) {

    (this.bead  ||  this.polygon).translate(e),
    this.serial.translate(e),
    this.renderPolygon.translate(e)
}
,
f.prototype.toJSON = function() {

    return {

        type: this.type,
        pid: this.polygon.polyId.toJSON(),
        bd: this.bead ? this.bead.toJSON() : void 0,
        ser: this.serial ? this.serial.toJSON() : void 0,
        spet: this.glassSpec.toJSON(),
        wtf: this.withTurningFrame
    }
}
,
f.prototype.deserialize = function(e) {

    this.bead  &&  this.bead.deserialize(e.bd),
    this.serial  &&  this.serial.deserialize(e.ser),
    e.spet  &&  this.glassSpec.deserialize(e.spet),
    e.tkn  &&  (this.glassSpec.thickness = e.tkn),
    this.withTurningFrame = void 0   == =  e.wtf ? u.DrawParams.Ins.withTurningFrame : e.wtf
}
,
f.prototype.makeRenderPolygon = function() {

    var e = this.polygon.clone();
    return this.bead  &&  (e = this.bead.innerPoly[0].clone()),
    this.narrowStyleRequired ? this.makeNarrowPolygon(e) : e
}
,
Object.defineProperty(f.prototype, "narrowStyleRequired", {

    get: function() {

        var e = this
        , t = this.host;
        return t instanceof d.Sash  &&  t.type   == =  d.ShapeType.Screen  &&  !!u.DrawParams.Ins.narrowScreenStyle  &&  !(0 < t.offvec.length)  &&  -1  ! ==   this.topFrame.sashManager.allSashes.filter((function(e) {

            return e  ! ==   t  &&  e.polyId.equalTo(t.polyId)
        }
)).findIndex((function(t) {

    return t.polygon.contains(e.polygon.box.center)
}
))
},
enumerable: !1,
configurable: !0
}),
f.prototype.makeNarrowPolygon = function(e) {

    return e.partitionTwo(this.narrowLine(e)).sort(this.sortForNarrow).shift()
}
,
f.prototype.narrowLine = function(e) {

    var t = e.edges.map((function(e) {

        return e.start
    }
)).sort(this.sortForNarrow);
e = c.default.segment(t[0], t[1]).length / 3.5;
return c.default.line(t[0].translate(c.default.vector(-1, 1).multiply(-e)), c.default.vector(-1, 1))
}
,
f.prototype.sortForNarrow = function(e, t) {

    e instanceof d.WinPolygon  &&  (e = e.box.center),
    t instanceof d.WinPolygon  &&  (t = t.box.center);
    var n = c.default.line(c.default.point(), c.default.vector(1, 1));
    return e.projectionOn(n).x - t.projectionOn(n).x
}
,
f.calcSerial = function(e, t) {

    var n,
    r,
    i,
    o,
    s;
    void 0   == =  t  &&  (t = !1),
    u.DrawParams.Ins.withoutGlassSerial  ||  0   == =  e.length  ||  (n = e[0].view,
    0  ! ==   e.length  &&  (s = function(t) {

        return e.map((function(e) {

            return e.sashManager.allSashes.filter((function(e) {

                return e.type   == =  t
            }
    ))
}
)).flat().map((function(e) {

    return e.mulManager.glasses
}
)).flat().filter((function(e) {

    return !(e instanceof d.Shade)
}
))
}
,
r = e.map((function(e) {

    return e.mulManager.glasses
}
)).flat().filter((function(e) {

    return !(e instanceof d.Shade)
}
)),
i = s(d.ShapeType.Sash),
o = s(d.ShapeType.KfcSash),
s = s(d.ShapeType.Screen),
[{

        title: u.DrawParams.Ins.serials.sashGlass,
        glasses: a(i, o)
    }, {

    title: u.DrawParams.Ins.serials.screenNet,
    glasses: s
}, {

title: u.DrawParams.Ins.serials.fixedGlass,
glasses: r
}].forEach((function(e) {

var r = 1;
e.glasses.forEach((function(i) {

    i.serial.text = e.title + r++,
    t  ||  -1   == =  i.id  ||  (i.serial.updatePoly(),
    i.serial.draw(n))
}
))
}
))))
}
,
i = f;
function f(e, t) {

    return t = l.call(this, e, t, d.ShapeType.Glass, e.type)  ||  this,
    t.host = e,
    t.renderPolygon = new d.WinPolygon,
    t.withTurningFrame = u.DrawParams.Ins.withTurningFrame,
    t.glassSpec = u.DrawParams.Ins.glassSpec.clone(),
    h.default.isDragging()  ||  (t.beadHidden  ||  t.inGuardSash  ||  (t.bead = new d.Bead(t)),
    t.serial = new d.Label(t),
    t.serial.hidden = u.DrawParams.Ins.withoutGlassSerial,
    t.spec = new d.Label(t),
    t.spec.hidden = !0,
    t.fixedSpec = new d.Label(t),
    t.fixedSpec.hidden = !0,
    t.withTurningFrameLabel = new d.Label(t, c.default.point(), u.DrawParams.Ins.displayTurningFrame  &&  t.withTurningFrame ? "转向框" : ""),
    t.withTurningFrameLabel.align = d.TextAlign.Right,
    t.updateTurningFrameLabel()),
    t
}
t.Area = i
}
