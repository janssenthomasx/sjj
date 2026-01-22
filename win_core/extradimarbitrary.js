/**
 * Module: ExtraDimArbitrary
 * Original ID: 412
 * Exports: ExtraDimArbitrary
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
t.ExtraDimArbitrary = void 0;
var l,
h = s(n(0)),
c = n(5),
u = n(2),
p = n(8),
d = n(1);
l = d.ExtraDim,
i(f, l),
Object.defineProperty(f.prototype, "extraDimType", {

    get: function() {

        return d.ExtraDimTypeEnum.Arbitrary
    },
enumerable: !1,
configurable: !0
}),
f.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshapes.length ? p.Artisan.recycleShape(n, e) : t.vshapes[r];
    i.setAttr("robot", t),
    i.setAttr("data", {

        segs: n,
        stroke: u.ShapeColor.darkMode ? "yellow" : "blue",
        drag: !0,
        dimInfo: t
    }),
i.setAttr("tool", c.ToolType.editExtraDim),
i.moveToTop(),
t.vshapes[r] = i,
t.addToGroup([i])
}
))
}
,
f.prototype.updatePtFromRelation = function() {

    var e,
    t,
    n,
    r = this;
    2   == =  this.frameRelation.length  &&  (e = this.frameRelation[0],
    t = this.frameRelation[1],
    (n = function(e, t) {

        void 0   == =  t  &&  (t = !0),
        e = r.getPtFromRelation(e),
        e  &&  (t ? r.sPt = e : r.ePt = e)
    }
)(e),
n(t, !1))
}
,
f.prototype.getPtFromRelation = function(e) {

    if (void 0  ! ==   e.frameIdx  &&  (t = this.host.view.shapeManager.shapem[e.frameIdx])  ||  (t = this.host),
    e.type   == =  d.FrameRelationEnum.frame)
    return e.vertexIndex  >=  t.polygon.vertices.length ? void 0 : t.polygon.vertices[e.vertexIndex].clone();
    if (e.type   == =  d.FrameRelationEnum.dock) {

        var t = t.mulManager.dockMgr.getData(e.dock.dockId);
        if (t  &&  (t = t.find((function(t) {

            return t.idx.equalTo(e.dock.polyId)
        }
)),
t))
return t.pt.clone()
}
}
,
f.prototype.createFrameRelation = function(e, t) {

    void 0   == =  t  &&  (t = !1),
    e ? this.frameRelation = e : (this.frameRelation = [],
    (e = this.host.getPointPosition(this.sPt, t))  &&  this.frameRelation.push(e),
    (t = this.host.getPointPosition(this.ePt, t))  &&  this.frameRelation.push(t))
}
,
f.prototype.create = function(e) {

    var t,
    n,
    r = this;
    void 0   == =  e  &&  (e = !0),
    this.value = this.ePt.distanceTo(this.sPt)[0],
    this.shapes = [],
    p.DrawParams.Ins.withoutDims  ||  this.sPt.equalTo(this.ePt)  ||  (n = h.default.vector(this.sPt, this.ePt).normalize().rotate90CW().multiply(this.params.extraDim),
    e = u.Utils.vecDirPt(n, this.params.extraDim, this.sPt),
    n = u.Utils.vecDirPt(n, this.params.extraDim, this.ePt),
    e = h.default.segment(e, n),
    t = h.default.vector(this.sPt, this.ePt).rotate90CW(),
    n = [e.start, e.end].map((function(e) {

        return h.default.segment(u.Utils.vecDirPt(t, r.params.extraDim, e), u.Utils.vecDirPt(t.multiply(-1), r.params.extraDim, e))
    }
)),
h.default.vector().equalTo(this.offVec)  ||  (n[0] = n[0].translate(this.offVec),
n[1] = n[1].translate(this.offVec),
e = e.translate(this.offVec)),
this.shapes = [a(n, [e])])
}
,
f.prototype.getEditDimInfo = function() {

    var e,
    t,
    n,
    r = !0,
    i = this.host.polygon.edges,
    o = this.host.mulManager.bars;
    if (2   == =  this.frameRelation.length) {

        var a = this.frameRelation[0]
        ,
        s = this.frameRelation[1];
        if (!a  ||  !s)
        return [this.host,
            void 0,
            void 0,
            r,
            n];
        var l,
        h,
        c = this.getPtFromRelation(a),
        u = this.getPtFromRelation(s);
        if (!c  ||  !u)
        return [this.host,
            void 0,
            void 0,
            r,
            n];
        a.type   == =  d.FrameRelationEnum.frame  &&  s.type   == =  d.FrameRelationEnum.frame ? (r = !0,
        l = s.vertexIndex,
        h = a.vertexIndex,
        1  ! ==   (h = Math.abs(l - h))  &&  h  ! ==   i.length - 1  ||  -1 < (n = i.findIndex((function(e) {

            return e.contains(c)  &&  e.contains(u)
        }
)))  &&  (n = c.equalTo(i[n].start) ? (n + 1) % i.length : (n - 1 + i.length) % i.length,
e = this.host.frameManager.bars[n],
t = this.getDir(c, u))) : a.type   == =  d.FrameRelationEnum.frame  &&  s.type   == =  d.FrameRelationEnum.dock ? (r = !1,
e = o.find((function(e) {

    return e.polygon.polyId.equalTo(s.dock.polyId)
}
)),
t = this.getDir(c, u)) : a.type   == =  d.FrameRelationEnum.dock  &&  s.type   == =  d.FrameRelationEnum.frame ? (r = !1,
e = o.find((function(e) {

    return e.polygon.polyId.equalTo(a.dock.polyId)
}
)),
t = this.getDir(u, c)) : (r = !1,
e = o.find((function(e) {

    return e.polygon.polyId.equalTo(s.dock.polyId)
}
)),
t = this.getDir(c, u),
e.polygon.contains(c)  &&  e.polygon.contains(u)  &&  (e = o.find((function(e) {

    return e.polygon.polyId.equalTo(a.dock.polyId)
}
)),
t = this.getDir(u, c)))
}
return [this.host,
    e,
    t,
    r,
    n]
}
,
f.prototype.getDir = function(e, t) {

    return (this.extraDimType   == =  d.ExtraDimTypeEnum.Horizontal ? h.default.vector(t.x - e.x, 0) : h.default.vector(0, t.y - e.y)).normalize()
}
,
f.prototype.applyDiff = function(e) {

    var t,
    n,
    r,
    i,
    a,
    s,
    l,
    c;
    h.default.Utils.EQ_0(e - this.value)  ||  (t = this.topFrame.view,
    n = (c = o(this.getEditDimInfo(), 5))[0],
    r = c[1],
    i = c[2],
    a = c[3],
    s = c[4],
    r  &&  i ? (c = e - (l = this.vshapes[0].attrs.data.segs[2].length),
    a ? (n.editDim(s, e / l, i.multiply(c), t),
    n.updateFrame(!0),
    n.draw(t)) : t.shapeManager.drag(r, i.multiply(c))) : this.sPt  &&  this.ePt  &&  (this instanceof d.ExtraDimHorizontal  ||  this instanceof d.ExtraDimVertical)  &&  (this instanceof d.ExtraDimHorizontal ? this.ePt = this.sPt.translate(h.default.vector(this.ePt.x - this.sPt.x, 0).normalize().multiply(e)) : this.ePt = this.sPt.translate(h.default.vector(0, this.ePt.y - this.sPt.y).normalize().multiply(e)),
    this.updatePoly(),
    this.createFrameRelation(),
    this.draw(t)))
}
,
f.prototype.hitPolygon = function() {

    if (!this.sPt.equalTo(this.ePt)  &&  0 < this.shapes.length) {

        var e = [this.shapes[0][0].clone(),
            this.shapes[0][1].clone()];
        return new d.WinPolygon([e[0], h.default.segment(e[0].end, e[1].end), h.default.segment(e[1].end, e[1].start), h.default.segment(e[1].start, e[0].start)])
    }
return l.prototype.hitPolygon.call(this)
}
,
i = f;
function f(e, t, n, r) {

    void 0   == =  r  &&  (r = h.default.vector());
    var i = l.call(this, e, t, n, r)  ||  this;
    return i.sPt = e,
    i.ePt = t,
    i.host = n,
    i.offVec = r,
    i.shapes = [],
    i.create(),
    i
}
t.ExtraDimArbitrary = i
}
