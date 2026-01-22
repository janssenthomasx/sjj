/**
 * Module: ShapeIdx
 * Original ID: 433
 * Exports: ShapeIdx
 */

function(e, t, n) {

    "use strict";
    function r() {
    }
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ShapeIdx = void 0,
n = n(1),
r.idx = function(e) {

    return this.tapidxs.findIndex((function(t) {

        return t   == =  e
    }
))
}
,
r.tapidxs = [n.ShapeType.None,
    n.ShapeType.Wall,
    n.ShapeType.Bar,
    n.ShapeType.Glass,
    n.ShapeType.Sash,
    n.ShapeType.DecorationBar,
    n.ShapeType.DoubleSash,
    n.ShapeType.DoubleScreen,
    n.ShapeType.FoldSash,
    n.ShapeType.Slide,
    n.ShapeType.AntiTheft,
    n.ShapeType.Screen,
    n.ShapeType.FoldScreen,
    n.ShapeType.Bead,
    n.ShapeType.Handle,
    n.ShapeType.Hinge,
    n.ShapeType.Lock,
    n.ShapeType.Indicator,
    n.ShapeType.Dim,
    n.ShapeType.TextDim],
n = r,
t.ShapeIdx = n
}
