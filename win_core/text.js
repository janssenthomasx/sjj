/**
 * Module: Text
 * Original ID: 340
 * Exports: TextAlign, Text, Center, Left, Right
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.TextAlign = t.Text = void 0;
var i,
o = r(n(0)),
a = n(2),
s = n(8),
l = n(17);
Object.defineProperty(h.prototype, "font", {

    get: function() {

        var e = s.DrawParams.Ins.font.replace(/(.+)px/, this.fontSize.toString() + "px");
        return this.bold ? this.bold  &&  null   == =  e.match(/bold/)  &&  (e = "bold " + e) : e = e.replace(/bold/, ""),
        e
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "fontSize", {

    get: function() {

        return this._fontSize
    },
set: function(e) {

    this._fontSize = e,
    this.analyseSize()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "selfOffset", {

    get: function() {

        var e = o.default.vector();
        return this.align   == =  i.Left ? e = o.default.vector(this.width / 2, 0) : this.align   == =  i.Right  &&  (e = o.default.vector(-this.width / 2, 0)),
        e.add(this.offVec)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "box", {

    get: function() {

        return this.border().box
    },
enumerable: !1,
configurable: !0
}),
h.prototype.contains = function(e) {

    return this.border().contains(e)
}
,
h.prototype.border = function() {

    var e = this.width + 2 * this.padding
    ,
    t = this.height + 2 * this.padding;
    return l.PolygonCreator.Ins.joinRelativePro([o.default.vector(e, 0), o.default.vector(0, t), o.default.vector(-e, 0)], o.default.point(this.position.x - this.width / 2 - this.padding, this.position.y - this.height / 2 - this.padding)).translate(this.selfOffset)
}
,
h.prototype.translate = function(e) {

    this.position = this.position.translate(e)
}
,
h.prototype.analyseSize = function() {

    var e = document.createElement("canvas").getContext("2d");
    e  &&  (e.font = this.font,
    e = e.measureText(this.content),
    this.width = e.width,
    this.height = .75 * this._fontSize)
}
,
n = h;
function h(e, t, n, r, l, h, c) {

    void 0   == =  t  &&  (t = o.default.point()),
    void 0   == =  n  &&  (n = i.Center),
    void 0   == =  r  &&  (r = !0),
    void 0   == =  l  &&  (l = s.DrawParams.Ins.dimFontSize),
    void 0   == =  h  &&  (h = !1),
    void 0   == =  c  &&  (c = a.ShapeColor.darkMode ? "yellow" : "blue"),
    this.content = e,
    this.position = t,
    this.align = n,
    this.draggable = r,
    this.bold = h,
    this.color = c,
    this.width = -1,
    this.height = -1,
    this.padding = 30,
    this.offVec = o.default.vector(),
    this._fontSize = l,
    this.analyseSize()
}
t.Text = n,
(t = i = t.TextAlign  ||  (t.TextAlign = {
}))[t.Center = 0] = "Center",
t[t.Left = 1] = "Left",
t[t.Right = 2] = "Right"
}
