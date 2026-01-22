/**
 * Module: ExtraDimHorizontal
 * Original ID: 413
 * Exports: ExtraDimHorizontal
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
t.ExtraDimHorizontal = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(8),
c = n(1);
a = c.ExtraDimArbitrary,
i(u, a),
Object.defineProperty(u.prototype, "extraDimType", {

    get: function() {

        return c.ExtraDimTypeEnum.Horizontal
    },
enumerable: !1,
configurable: !0
}),
u.prototype.create = function() {

    var e,
    t,
    n;
    this.value = Math.abs(this.ePt.x - this.sPt.x),
    this.shapes = [],
    h.DrawParams.Ins.withoutDims  ||  s.default.Utils.EQ_0(this.ePt.x - this.sPt.x)  ||  (e = s.default.vector(this.ePt.x - this.sPt.x, 0).normalize().rotate90CW().multiply(this.params.extraDim),
    t = l.Utils.vecDirPt(e, this.params.extraDim, this.sPt),
    n = l.Utils.vecDirPt(e, this.params.extraDim, s.default.point(this.ePt.x, this.sPt.y)),
    e = s.default.segment(t, n),
    t = s.default.segment(s.default.point(t.x, t.y - this.params.extraDim), s.default.point(t.x, t.y + this.params.extraDim)),
    n = s.default.segment(s.default.point(n.x, n.y - this.params.extraDim), s.default.point(n.x, n.y + this.params.extraDim)),
    s.default.vector().equalTo(this.offVec)  ||  (t = t.translate(this.offVec),
    n = n.translate(this.offVec),
    e = e.translate(this.offVec)),
    this.shapes = [[t, n, e]])
}
,
i = u;
function u(e, t, n, r) {

    void 0   == =  r  &&  (r = s.default.vector());
    var i = a.call(this, e, t, n, r)  ||  this;
    return i.sPt = e,
    i.ePt = t,
    i.host = n,
    i.offVec = r,
    i.create(),
    i
}
t.ExtraDimHorizontal = i
}
