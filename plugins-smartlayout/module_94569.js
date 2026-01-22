/**
 * Module: module_94569
 * Original ID: 94569
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getArcDimensionLines = function(e) {

    var t = [e.getStartPt(),
        e.getMidPt(),
        e.getEndPt()],
    n = t[0],
    a = t[1],
    i = t[2],
    r = new o.Line2d(n, i),
    l = new o.Line2d(r.getProjectedPtBy(a), a);
    r.getDirection().angleTo(l.getDirection()) < Math.PI  &&  r.reverse();
    return {

        length: r,
        height: l
    }
},
t.getRadianArc = function(e) {

    var t = e.getDirection();
    if (i.HSCore.Util.Math.nearlyEquals(t.x, 0)  ||  i.HSCore.Util.Math.nearlyEquals(t.y, 0)) return;
    var n = t.x * t.y > 0,
    a = e.getStartPt().added(o.Vector2.X(e.getLength()).multiplied(t.x > 0 ? 1 : -1));
    return o.Arc2d.makeArcByStartEndPoints(e.getStartPt().clone(), a, e.getEndPt().clone(), n)
},
t.getUnitParam = function() {

    switch (a.HSApp.App.getApp().floorplan.displayLengthUnit) {

        case i.HSCore.Util.Unit.LengthUnitTypeEnum.kilometer:
        return .001;
        case i.HSCore.Util.Unit.LengthUnitTypeEnum.meter:
        return 1;
        case i.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter:
        return 100;
        case i.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter:
        return 1e3;
        case i.HSCore.Util.Unit.LengthUnitTypeEnum.foot:
        return 3.2808399;
        case i.HSCore.Util.Unit.LengthUnitTypeEnum.inch:
        return 39.3700787
    }
return 1
},
t.getWidthOptions = function(e) {

    return [100,
        120,
        200,
        240,
        300].map((function(t) {

        var n = (t * e / 1e3).toFixed(2);
        return {

            id: n,
            title: n
        }
}))
};
var o = n(815362),
a = n(518193),
i = n(635589)
}
