/**
 * Module: ExtraDimRadius
 * Original ID: 414
 * Exports: ExtraDimRadius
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
t.ExtraDimRadius = void 0;
var s,
l = a(n(0)),
h = n(5),
c = n(2),
u = n(8),
p = n(1);
s = p.ExtraDim,
i(d, s),
Object.defineProperty(d.prototype, "extraDimType", {

    get: function() {

        return p.ExtraDimTypeEnum.Radius
    },
enumerable: !1,
configurable: !0
}),
d.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshapes.length ? u.Artisan.recycleShape(n, e) : t.vshapes[r];
    i.setAttr("robot", t),
    i.setAttr("data", {

        poly: n,
        stroke: c.ShapeColor.darkMode ? "yellow" : "blue",
        drag: !0,
        dimInfo: t
    }),
i.setAttr("tool", h.ToolType.editExtraDim),
i.moveToTop(),
t.vshapes[r] = i,
t.addToGroup([i])
}
))
}
,
d.prototype.create = function() {

    var e,
    t;
    ""  ! ==   this.text ? this.shapes[0] = new p.Text(this.text, this.sPt.translate(this.offVec), p.TextAlign.Left, !1) : this.shapes = [],
    u.DrawParams.Ins.withoutDims  &&  (this.shapes = []);
    var n = this.host.polygon.edges;
    try {

        for (var r = o(n), i = r.next(); !i.done; i = r.next()) {

            var a = i.value;
            if (a instanceof l.default.Arc  &&  a.contains(this.sPt))
            return void (this.value = a.r.valueOf())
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
}
,
d.prototype.updatePtFromRelation = function() {

    var e;
    1   == =  this.frameRelation.length  &&  (e = this.frameRelation[0],
    (e = this.host.polygon.edge(e.vertexIndex))instanceof l.default.Arc ? (this.sPt = e.middle().clone(),
    this.text = d.buildRadiusString(e.r.valueOf())) : this.text = "")
}
,
d.prototype.createFrameRelation = function(e) {

    if (e)
    this.frameRelation = e;
    else {

        this.frameRelation = [];
        for (var t = this.host.polygon.edges, n = 0; n < t.length; n++)
        t[n].contains(this.sPt)  &&  this.frameRelation.push(new p.FrameRelationData(p.FrameRelationEnum.frame, n))
    }
}
,
d.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.txt = this.text,
    e
}
,
d.buildRadiusString = function(e) {

    return "r=" + (Math.round(10 * e) / 10).toString()
}
,
d.prototype.hitPolygon = function() {

    if (0   == =  this.shapes.length)
    return new p.WinPolygon;
    var e = this.shapes[0].position.clone();
    return e.y  -=  40,
    p.PolygonCreator.Ins.joinRelative(e, [l.default.vector(0, 80), l.default.vector(500, 0), l.default.vector(0, -80), l.default.vector(-500, 0)])
}
,
i = d;
function d(e, t, n, r) {

    var i = s.call(this, t, l.default.point(), n, r)  ||  this;
    return i.text = e,
    i.sPt = t,
    i.host = n,
    i.offVec = r,
    i.shapes = [],
    i.create(),
    i
}
t.ExtraDimRadius = i
}
