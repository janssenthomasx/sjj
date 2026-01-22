/**
 * Module: module_416843
 * Original ID: 416843
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.toSvgPath = function(e) {

    var t;
    e instanceof o.Curve2d ? t = [
        [e]
    ] : e instanceof Array  &&  (t = e[0] instanceof Array ? e : [e]);
var n = "";
t  &&  t.length  &&  t.forEach((function(e) {

    var t, i = (t = [], e.forEach((function(e) {

        if (e.isArc2d()) {

            var n = e.getStartPt(),
            a = e.getEndPt();
            if (n.equals(a)) {

                var i = e.getCenter(),
                r = e.getMidPt(),
                l = e.isCCW();
                return t.push(o.Arc2d.makeArcByStartEndPoints(i, n, r, l)), void t.push(o.Arc2d.makeArcByStartEndPoints(i, r, a, l))
            }
    }
t.push(e)
})), t.reduce((function(e, t, n) {

return "".concat(e, " ").concat(function(e, t) {

    var n = a(e.getStartPt()),
    o = a(e.getEndPt()),
    i = "";
    if (e.isLine2d()) i = "L".concat(o.x, ", ").concat(o.y);
    else if (e.isArc2d()) {

        var r = HSApp.View.SVG.Util.ModelLengthToCanvas(e.getRadius()),
        l = e.isCCW();
        i = "A".concat(r, ", ").concat(r, " 0 ").concat(e.getRange().getLength() > Math.PI ? 1 : 0, " ").concat(l ? 0 : 1, " ").concat(o.x, ", ").concat(o.y)
    }
return t ? i : "M".concat(n.x, ", ").concat(n.y, " ").concat(i)
}(t, n > 0))
}), ""));
n = "".concat(n, " ").concat(i)
}));
return n
},
t.toSvgPoint = a;
var o = n(815362);

function a(e) {

    return HSApp.View.SVG.Util.ModelPointToCanvas(e)
}
}
