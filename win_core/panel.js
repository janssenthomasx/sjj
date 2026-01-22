/**
 * Module: Panel
 * Original ID: 359
 * Exports: Panel, Horizontal, Vertical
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
t.cutStyle = t.Panel = void 0;
var l,
h,
c = s(n(0)),
u = n(2),
p = n(8),
d = n(1);
h = d.Area,
i(f, h),
f.prototype.updatePoly = function() {

    if (h.prototype.updatePoly.call(this),
    this.shapes = [],
    this.renderPolygon = this.makeRenderPolygon(),
    this.shapes.push(this.renderPolygon),
    this.cutStyle  ! ==   l.None) {

        for (var e = this.renderPolygon.box, t = this.cutStyle   == =  l.Horizontal, n = t ? e.ymax - e.ymin : e.xmax - e.xmin, r = n / Math.floor(n / 120), i = [], o = !0, s = t ? c.default.line(c.default.point(0, e.ymin), c.default.vector(0, 1)) : c.default.line(c.default.point(e.xmin, 0), c.default.vector(1, 0)); o; ) {

            var u = this.renderPolygon.intersect(s);
            if (2  ! ==   u.length) {

                o = !1;
                break
            }
        i.push(new d.WinPolygon([c.default.segment.apply(c.default, a(u))])),
        t ? s.pt.y  +=  r : s.pt.x  +=  r
    }
(e = this.shapes).push.apply(e, a(i))
}
}
,
f.prototype.draw = function(e) {

    var t = this;
    h.prototype.draw.call(this, e),
    this.updatePoly();
    var n = !this.bead;
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length
    , o = i ? p.Artisan.recycleShape(n, e) : t.vshape[r];
    o.setAttr("data", {

        poly: n,
        fcolor: t.topFrame.colorManager.barNormal,
        drag: !1
    }),
o.setAttr("robot", t),
i  &&  (t.vshape[r] = o,
t.gshape ? t.gshape.add(o) : t.addToGroup([o]))
}
)),
n  ||  (this.serial.position = u.Utils.centroidOfPolygon(this.renderPolygon),
this.serial.updatePoly(),
this.serial.draw(e),
n = p.DrawParams.Ins.withoutGlassSerial ? this.serial.position : this.serial.position.translate(0, .75 * p.DrawParams.Ins.labelFontSize + 20),
this.spec.position = n,
this.spec.updatePoly(),
this.spec.draw(e),
this.fixedSpec.position = n,
this.fixedSpec.updatePoly(),
this.fixedSpec.draw(e))
}
,
f.prototype.toJSON = function() {

    return Object.assign(h.prototype.toJSON.call(this), {

        pcs: this.cutStyle
    })
}
,
f.prototype.deserialize = function(e) {

    h.prototype.deserialize.call(this, e),
    e.pcs  &&  (this.cutStyle = e.pcs)
}
,
i = f;
function f(e, t) {

    return t = h.call(this, e, t)  ||  this,
    t.host = e,
    t.glassSpec = new u.GlassSpec,
    t.shapes = [],
    t.type = d.ShapeType.Panel,
    t.cutStyle = l.None,
    t
}
t.Panel = i,
(t = l = t.cutStyle  ||  (t.cutStyle = {
})).None = "None",
t.Horizontal = "Horizontal",
t.Vertical = "Vertical"
}
