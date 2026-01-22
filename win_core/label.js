/**
 * Module: Label
 * Original ID: 418
 * Exports: Label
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
t.Label = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(8),
c = n(1);
a = c.Shape,
i(u, a),
Object.defineProperty(u.prototype, "text", {

    get: function() {

        return this.rawText instanceof Array ? this.rawText.join("") : this.rawText
    },
set: function(e) {

    this.rawText = e
},
enumerable: !1,
configurable: !0
}),
u.prototype.updatePoly = function() {

    if (this.shapes = [],
    h.DrawParams.Ins.withoutDims)
    return this;
    if (this.hidden ? this.host.remove(this) : this.host.add(this),
    this.hidden)
    return this;
    if (this.rawText instanceof Array)
    for (var e = this.rawText, t = 0; t < e.length; t++) {

        var n = new c.Text(e[t], this.position.translate(0, (.75 * h.DrawParams.Ins.labelFontSize + 20) * t), this.align, this.draggable, this.fontSize, !1);
        this.shapes.push(n),
        n.analyseSize(),
        n.translate(this.offvec)
    }
else {

    var r = this.rawText
    ,
    i = void 0;
    0 < this.shapes.length ? i = this.shapes[0] : (i = new c.Text(r, this.position, this.align, this.draggable, this.fontSize, !1),
    this.shapes.push(i)),
    i.content = r,
    i.analyseSize(),
    i.position = this.position,
    i.translate(this.offvec)
}
return this
}
,
u.prototype.recycle = function(e) {

    a.prototype.recycle.call(this, e = void 0  ! ==   e  &&  e),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
u.prototype.translate = function(e) {

    this.position = this.position.translate(e),
    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
u.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
));
var n = l.ShapeColor.darkMode ? "rgb(255, 255, 0, .4)" : "#202424";
this.shapes.forEach((function(r, i) {

    var o = i  >=  t.vshapes.length
    , a = o ? h.Artisan.recycleShape(r, e) : t.vshapes[i];
    a.setAttr("robot", t),
    a.setAttr("data", {

        poly: r
    }),
t.editTool  &&  a.setAttr("tool", t.editTool),
a.moveToTop(),
r.color = n,
o  &&  (t.vshapes[i] = a,
t.addToGroup([a]))
}
))
}
,
u.prototype.toJSON = function() {

    return {

        text: this.text,
        offvec: this.offvec.toJSON()
    }
}
,
u.prototype.deserialize = function(e) {

    e  &&  (this.text = e.text,
    this.offvec = s.default.vector(e.offvec.x, e.offvec.y))
}
,
i = u;
function u(e, t, n, r, i) {

    void 0   == =  t  &&  (t = s.default.point()),
    void 0   == =  n  &&  (n = ""),
    void 0   == =  r  &&  (r = h.DrawParams.Ins.labelFontSize),
    void 0   == =  i  &&  (i = !1);
    var o = a.call(this, c.ShapeType.Note, new c.WinPolygon)  ||  this;
    return o.host = e,
    o.position = t,
    o.rawText = n,
    o.fontSize = r,
    o.draggable = i,
    o.offvec = s.default.vector(),
    o.vshapes = [],
    o.shapes = [],
    o.hidden = !1,
    o.align = c.TextAlign.Center,
    o.hidden,
    o
}
t.Label = i
}
