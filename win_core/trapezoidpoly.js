/**
 * Module: TrapezoidPoly
 * Original ID: 308
 * Exports: TrapezoidPoly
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
t.TrapezoidPoly = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(10),
c = n(7),
u = n(17);
a = u.WinPolygon,
i(p, a),
Object.defineProperty(p.prototype, "cutAnglesCount", {

    get: function() {

        return 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
p.create = function(e, t, n, r, i) {

    return t = u.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, n), s.default.vector(t, 0), s.default.vector(0, -r)]),
    r = t.box.center.clone(),
    t.translate(s.default.vector(r, e)),
    r = t.box.center.clone(),
    t.rotate(p.angleByDirection(i), r),
    t.edges
}
,
p.angleByDirection = function(e) {

    return new Map([[l.Direction.Left, -Math.PI / 2], [l.Direction.Up, 0], [l.Direction.Right, Math.PI / 2], [l.Direction.Down, Math.PI]]).get(e)
}
,
p.prototype.turnTo = function(e) {

    var t = p.angleByDirection(this.direction)
    ,
    n = p.angleByDirection(e)
    ,
    r = this.box.center.clone();
    this.rotate(n - t, r),
    this.direction = e
}
,
p.prototype.initPoly = function() {

    for (var e = 0; e < 4; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    })
}
,
p.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[2].dimShow = !0,
    e
}
,
p.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r,
    i,
    o = this.edges;
    switch (this.direction) {

        case l.Direction.Up:
        r = 3,
        i = 1;
        break;
        case l.Direction.Left:
        r = 2,
        i = 0;
        break;
        case l.Direction.Down:
        r = 1,
        i = 3;
        break;
        default:
        r = 0,
        i = 2
    }
return n = e   == =  r  ||  e   == =  i ? s.default.vector(0, 1) : s.default.vector(1, 0),
o[e] = o[e].translate(t.projectionOn(n)),
this.reIntersect(o),
this.leftHeight = o[0].length,
this.rightHeight = o[2].length,
this.width = o[1].length,
new p(this.cpt, this.direction, this.width, this.leftHeight, this.rightHeight, o)
}
,
p.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this
}
,
p.prototype.editDim = function(e, t, n) {

    var r = this.edges
    ,
    i = s.default.vector();
    return 2   == =  e ? (r[2] = r[2].translate(i = n),
    r[3] = s.default.segment(r[2].end, r[3].end),
    this.reIntersect(r)) : 3   == =  e ? (r[3] = s.default.segment(r[3].start.translate(i = n), r[3].end),
    h.Frametify.edgeIntersection(r, 2)) : 1   == =  e  &&  (i = n.invert(),
    i = r[0].start.translate(i),
    r[0] = s.default.segment(i, r[0].end),
    r[3] = s.default.segment(r[3].start, i),
    h.Frametify.edgeIntersection(r, 0)),
    this.leftHeight = r[0].length,
    this.rightHeight = r[2].length,
    this.width = r[1].length,
    new p(this.cpt, this.direction, this.width, this.leftHeight, this.rightHeight, r)
}
,
p.prototype.scale = function(e) {

    return this.width  *=  e,
    this.leftHeight  *=  e,
    this.rightHeight  *=  e,
    a.prototype.scale.call(this, e)
}
,
p.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = u.PolyType.trapezoid,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.leftHeight = this.leftHeight,
    e.rightHeight = this.rightHeight,
    e.direction = this.direction,
    e
}
,
p.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
p.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
p.prototype._clone = function() {

    return new p(this.cpt.clone(), this.direction, this.width, this.leftHeight, this.rightHeight, [])
}
,
p.prototype.reIntersect = function(e) {

    for (var t = 0; t < e.length; t++)
    h.Frametify.edgeIntersection(e, t)
}
,
p.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.trapezoid_frame_settings,
        payload: new c.TrapezoidFrameSettings(e, e.view)
    })
}
,
i = p;
function p(e, t, n, r, i, o) {

    return void 0   == =  t  &&  (t = l.Direction.Up),
    void 0   == =  n  &&  (n = 1440),
    void 0   == =  r  &&  (r = 1e3),
    void 0   == =  i  &&  (i = 1880),
    o = a.call(this, o  ||  p.create(e, n, r, i, t))  ||  this,
    o.cpt = e,
    o.direction = t,
    o.width = n,
    o.leftHeight = r,
    o.rightHeight = i,
    o
}
t.TrapezoidPoly = i
}
