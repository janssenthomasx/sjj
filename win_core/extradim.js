/**
 * Module: ExtraDim
 * Original ID: 411
 * Exports: ExtraDim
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
t.ExtraDim = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(1);
a = h.Shape,
i(c, a),
Object.defineProperty(c.prototype, "params", {

    get: function() {

        return this.host.view.params
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "extraDimType", {

    get: function() {

        return h.ExtraDimTypeEnum.Arbitrary
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "obj", {

    get: function() {

        return this
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "dimShow", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
c.prototype.applyDiff = function(e) {
}
,
c.prototype.createFrameRelation = function(e) {
}
,
c.prototype.create = function() {
}
,
c.prototype.updatePtFromRelation = function() {
}
,
c.prototype.updatePoly = function(e) {

    e  &&  this.updatePtFromRelation(),
    this.create()
}
,
c.prototype.recycle = function(e) {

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
c.prototype.translate = function(e) {

    this.sPt = this.sPt.translate(e),
    this.ePt = this.ePt.translate(e)
}
,
c.prototype.toJSON = function() {

    var e = [];
    return this.frameRelation.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    st: this.sPt.toJSON(),
    et: this.ePt.toJSON(),
    ov: this.offVec.toJSON(),
    dt: this.extraDimType,
    fr: e,
    name: this.name
}
}
,
c.prototype.hitPolygon = function() {

    return new h.WinPolygon
}
,
c.prototype.hitBar = function(e, t) {

    if (void 0   == =  this.hitPolygon())
    return !1;
    var n = l.Utils.applyMatrixMultiply(this.host.getParentMatrices());
    e = this.hitPolygon().transform(n).contains(e);
    return e ? this.highlight(!this.highlighted) : this.highlight(!1),
    e
}
,
c.prototype.highlight = function(e) {

    this.vshapes.forEach((function(t) {

        return l.DisplayUtils.highlight(e, t, l.ShapeColor.dragRobot)
    }
))
}
,
Object.defineProperty(c.prototype, "highlighted", {

    get: function() {

        return l.DisplayUtils.isHighlight(this.vshapes[0])
    },
enumerable: !1,
configurable: !0
}),
c.prototype.remove = function(e) {

    a.prototype.remove.call(this, e),
    this.recycle(!0),
    this.host.deleteExtraDim(this)
}
,
c.prototype.delete = function(e) {

    return !!this.highlighted  &&  (this.remove(),
    !0)
}
,
i = c;
function c(e, t, n, r) {

    void 0   == =  r  &&  (r = s.default.vector());
    var i = a.call(this, h.ShapeType.Dim, n.polygon)  ||  this;
    return i.sPt = e,
    i.ePt = t,
    i.host = n,
    i.offVec = r,
    i.name = "",
    i.value = 0,
    i.vshapes = [],
    i.frameRelation = [],
    i
}
t.ExtraDim = i
}
