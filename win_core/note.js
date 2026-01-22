/**
 * Module: Note
 * Original ID: 417
 * Exports: Note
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
t.Note = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(2),
c = n(17),
u = n(8),
p = n(1);
a = p.Shape,
i(d, a),
Object.defineProperty(d.prototype, "box", {

    get: function() {

        var e = new s.default.Box;
        return this.shapes.forEach((function(t) {

            return e = e.merge(t.box)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "fontSize", {

    get: function() {

        return this._fontSize
    },
set: function(e) {

    this._fontSize = e
},
enumerable: !1,
configurable: !0
}),
d.prototype.hitNote = function(e, t) {

    return this.selected = this.shapes.some((function(t) {

        return t.contains(e)
    }
)),
this.draw(t),
this.selected
}
,
d.prototype.onEdit = function(e, t) {

    this.text = e,
    this.updatePoly(),
    this.draw(t)
}
,
d.prototype.updatePoly = function() {

    return this.shapes = [],
    u.DrawParams.Ins.withoutDims  ||  this.hidden  ||  this.createShapes(),
    this
}
,
d.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    a.prototype.recycle.call(this),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
d.prototype.translate = function(e) {

    this.from = this.from.translate(e),
    this.to = this.to.translate(e),
    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
d.prototype.toJSON = function() {

    return {

        from: this.from.toJSON(),
        to: this.to.toJSON(),
        text: this.text,
        fontSize: this._fontSize,
        cr: this.color
    }
}
,
d.prototype.deserialize = function(e, t) {

    this.from = e.from ? s.default.point(e.from.x, e.from.y) : s.default.point(),
    this.to = e.to ? s.default.point(e.to.x, e.to.y) : s.default.point(),
    this.text = e.text  ||  "",
    e.fontSize  &&  (this._fontSize = e.fontSize),
    e.cr  &&  (this.color = e.cr),
    this.updatePoly(),
    t  &&  this.draw(t)
}
,
d.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
));
var n = this.selected ? h.ShapeColor.barHighlight : this.color;
this.shapes.forEach((function(r, i) {

    var o = i  >=  t.vshapes.length
    , a = o ? u.Artisan.recycleShape(r, e) : t.vshapes[i];
    a.setAttr("tool", l.ToolType.editNote),
    a.setAttr("robot", t),
    a.setAttr("data", {

        poly: r,
        fcolor: n,
        stroke: n,
        drag: !0
    }),
a.moveToTop(),
r instanceof c.WinPolygon  &&  a.hitFunc((function(e) {

    return r.makeHitRegion(a, e)
}
)),
r instanceof p.Text  &&  (r.color = n),
o  &&  (t.vshapes[i] = a,
t.addToGroup([a]))
}
))
}
,
d.prototype.delete = function(e) {

    return !!this.selected  &&  (this.hideAssist(),
    this.remove(),
    !0)
}
,
d.prototype.createShapes = function() {

    var e = new p.Text(this.text, this.to);
    e.fontSize = this._fontSize;
    var t = e.border();
    this.shapes.push(e),
    e = t.intersect(s.default.segment(this.from, this.to))[0],
    e  &&  (200 < (e = s.default.segment(this.from, e)).length  &&  (e = new c.WinPolygon([e]),
    this.shapes.push(e)),
    t.contains(this.from)  ||  ((t = new c.WinPolygon).addCircle(this.from, this.anchorSize),
    this.shapes.push(t)))
}
,
i = d;
function d(e, t, n) {

    void 0   == =  e  &&  (e = "Note"),
    void 0   == =  t  &&  (t = s.default.point()),
    void 0   == =  n  &&  (n = s.default.point());
    var r = a.call(this, p.ShapeType.Note, new c.WinPolygon)  ||  this;
    return r.text = e,
    r.from = t,
    r.to = n,
    r.selected = !1,
    r.hidden = !1,
    r.color = h.ShapeColor.dim,
    r.vshapes = [],
    r.shapes = [],
    r.anchorSize = 15,
    r._fontSize = 120,
    r
}
t.Note = i
}
