/**
 * Module: DecorationComponentParser
 * Original ID: 259
 * Exports: DecorationComponentParser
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
t.DecorationComponentParser = void 0;
var i = r(n(0))
,
o = n(31);
a.parse = function(e) {

    if (e.tp   == =  o.DecorationComponentType.decorationEdge)
    return this.parseEdge(e);
    if (e.tp   == =  o.DecorationComponentType.dcorationCorner)
    return this.parseCorner(e);
    if (e.tp   == =  o.DecorationComponentType.decorationPoly)
    return this.parsePoly(e);
    if (e.tp   == =  o.DecorationComponentType.decorationLine)
    return this.parseLine(e);
    if (e.tp   == =  o.DecorationComponentType.decorationLineArbitrary)
    return this.parseLineArbitrary(e);
    throw new Error("not support")
}
,
a.parsePoint = function(e) {

    var t = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0));
    return t.deserialize(e),
    t
}
,
a.parseEdge = function(e) {

    var t = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0))
    ,
    n = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0));
    n = new o.DecorationPolyEdge(t, n);
    return n.deserialize(e),
    n
}
,
a.parseCorner = function(e) {

    var t = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0));
    t = new o.DecorationCorner(t, []);
    return t.deserialize(e),
    t
}
,
a.parsePoly = function(e) {

    var t = new o.DecorationPoly([], [], []);
    return t.deserialize(e),
    t
}
,
a.parseLine = function(e) {

    var t = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0))
    ,
    n = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0));
    n = new o.DecorationLine(t, n);
    return n.deserialize(e),
    n
}
,
a.parseLineArbitrary = function(e) {

    var t = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0))
    ,
    n = new o.DecoraitonReferencePoint(i.default.point(), new o.DecoraitonReference(0));
    n = new o.DecorationLineArbitrary(t, n, 0, 0);
    return n.deserialize(e),
    n
}
,
n = a;
function a() {
}
t.DecorationComponentParser = n
}
