/**
 * Module: CutLine
 * Original ID: 174
 * Exports: CutLine
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CutLine = void 0;
var r = n(30);
i.prototype.dragVertex = function(e, t, n) {
}
,
i.prototype.dragInnerEdge = function(e, t, n, r) {

    return this
}
,
i.prototype.dragArc = function(e, t, n) {

    return this
}
,
i.prototype.drag = function(e, t, n) {

    this.translate(t)
}
,
i.parseCompoundLine = function(e) {

    return r.CompoundLine.deserialize(e)
}
,
i.parseCompoundLineCircle = function(e) {

    return r.CompoundLineCircle.deserialize(e)
}
,
i.parseSimpleLine = function(e) {

    return r.SimpleLine.deserialize(e)
}
,
i.parseSimpleInnerArc = function(e) {

    return r.SimpleInnerArc.deserialize(e)
}
,
i.parseSpinLine = function(e) {

    return r.SpinLine.deserialize(e)
}
,
i.parseHalfHexagon = function(e) {

    return r.SimpleHalfHexagon.deserialize(e)
}
,
i.parseDoubleOctagon = function(e) {

    return r.CompoundDoubleOctagon.deserialize(e)
}
,
i.parseLongOctagon = function(e) {

    return r.CompoundLongOctagon.deserialize(e)
}
,
i.parseSimpleArc = function(e) {

    return r.SimpleWave.deserialize(e)
}
,
i.parseSemiArcPro = function(e) {

    return r.SemiArcPro.deserialize(e)
}
,
i.parseSemiArcPro2 = function(e) {

    return r.SemiArcPro2.deserialize(e)
}
,
i.parseSemiSegmentPro = function(e) {

    return r.SemiSegmentPro.deserialize(e)
}
,
i.parseSemiArc = function(e) {

    return r.SemiArc.deserialize(e)
}
,
i.parseHalfWheel = function(e) {

    return r.HalfWheel.deserialize(e)
}
,
Object.defineProperty(i.prototype, "generateDockDataForDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "dimHiddenPos", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
n = i;
function i(e) {

    this.innerEdgeIdx = -1,
    this.outerEdgeIdx = -1,
    this.type = e
}
t.CutLine = n
}
