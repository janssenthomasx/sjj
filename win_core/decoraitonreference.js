/**
 * Module: DecoraitonReference
 * Original ID: 261
 * Exports: DecoraitonReference, DecoraitonReferencePoint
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
t.DecoraitonReference = t.DecoraitonReferencePoint = t.decorationComponentReferenceType = void 0;
var i,
o = r(n(0));
function a(e, t, n) {

    void 0   == =  n  &&  (n = 0),
    this.point = e,
    this.ref = t,
    this.expand = n
}
function s(e, t) {

    void 0   == =  t  &&  (t = i.vertex),
    this.refIdx = e,
    this.refType = t
}
(n = i = t.decorationComponentReferenceType  ||  (t.decorationComponentReferenceType = {
})).vertex = "vertex",
n.edgeMiddle = "edgeMiddle",
n.edge = "edge",
n.center = "center",
a.prototype.getRealPoint = function(e, t, n) {

    void 0   == =  t  &&  (t = this.ref.refType),
    void 0   == =  n  &&  (n = this.ref.refIdx);
    var r = this.ref.getReferencePoint(e, t, n);
    if (t  ! ==   i.edge)
    return t   == =  i.center ? e.box.center.translate(o.default.vector(this.point.x, this.point.y)) : this.point.translate(o.default.vector(r.x, r.y));
    if (!e.isRectangle())
    throw new Error("not rect");
    if (r = this.ref.getSortedVertex(e),
    r = this.ref.getSortedEdge(n, e, r),
    !r)
    throw new Error("no edge");
    return (r = r instanceof o.default.Segment ? o.default.segment(r.start.translate(r.tangentInStart().invert().multiply(this.expand)), r.end.translate(r.tangentInEnd().invert().multiply(this.expand))) : r).start.translate(o.default.vector(this.point.x * (0   == =  n  ||  2   == =  n ? 1 : r.length), this.point.y * (1   == =  n  ||  3   == =  n ? 1 : r.length)))
}
,
a.prototype.toJSON = function() {

    return {

        pt: this.point.toJSON(),
        ref: this.ref.toJSON()
    }
}
,
a.prototype.deserialize = function(e) {

    this.point = o.default.point(e.pt.x, e.pt.y),
    this.ref.deserialize(e.ref)
}
,
n = a,
t.DecoraitonReferencePoint = n,
s.prototype.getSortedVertex = function(e) {

    return e.vertices.slice().sort((function(e, t) {

        return o.default.Utils.LT(e.y, t.y)  ||  !o.default.Utils.GT(e.y, t.y)  &&  o.default.Utils.LE(e.x, t.x) ? -1 : 1
    }
))
}
,
s.prototype.getSortedEdge = function(e, t, n) {

    var r;
    t = t.edges;
    if (0   == =  e)
    return (r = t.find((function(e) {

        return e.start.equalTo(n[0])  &&  e.end.equalTo(n[2])  ||  e.start.equalTo(n[2])  &&  e.end.equalTo(n[0])
    }
))) ? r.start.equalTo(n[0]) ? r : r.reverse() : void 0;
if (1   == =  e)
return (r = t.find((function(e) {

    return e.start.equalTo(n[3])  &&  e.end.equalTo(n[2])  ||  e.start.equalTo(n[2])  &&  e.end.equalTo(n[3])
}
))) ? r.start.equalTo(n[2]) ? r : r.reverse() : void 0;
if (2   == =  e)
return (r = t.find((function(e) {

    return e.start.equalTo(n[3])  &&  e.end.equalTo(n[1])  ||  e.start.equalTo(n[1])  &&  e.end.equalTo(n[3])
}
))) ? r.start.equalTo(n[3]) ? r : r.reverse() : void 0;
if (3  ! ==   e)
throw new Error("idx > 3");
return (r = t.find((function(e) {

    return e.start.equalTo(n[0])  &&  e.end.equalTo(n[1])  ||  e.start.equalTo(n[1])  &&  e.end.equalTo(n[0])
}
))) ? r.start.equalTo(n[1]) ? r : r.reverse() : void 0
}
,
s.prototype.getReferencePoint = function(e, t, n) {

    void 0   == =  t  &&  (t = this.refType),
    void 0   == =  n  &&  (n = this.refIdx);
    var r,
    o = this.getSortedVertex(e);
    if (t   == =  i.vertex)
    return o[n].clone();
    if (t   == =  i.edgeMiddle) {

        if (!e.isRectangle())
        throw new Error("not rec");
        if (!(r = this.getSortedEdge(n, e, o)))
        throw new Error("no edge");
        return r.middle()
    }
if (t   == =  i.edge) {

    if (!e.isRectangle())
    throw new Error("not rec");
    if (!(r = this.getSortedEdge(n, e, o)))
    throw new Error("no edge");
    return r.middle()
}
if (t   == =  i.center)
return e.box.center;
throw new Error("not support")
}
,
s.prototype.toJSON = function() {

    return {

        rt: this.refType,
        rx: this.refIdx
    }
}
,
s.prototype.deserialize = function(e) {

    this.refType = e.rt,
    this.refIdx = e.rx
}
,
n = s,
t.DecoraitonReference = n
}
