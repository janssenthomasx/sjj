/**
 * Module: module_value
 * Original ID: value
 */

function(e, t) {

    if (!t) return {

        leftRoom: null,
        rightRoom: null
    };
var n = e.position,
i = (e.size, HSCore.Util.Math.getClosestSegmentPoint(n, t.from, t.to)),
a = new HSMath.Vector2(t.to.x - t.from.x, t.to.y - t.from.y),
o = a.clone().normalized().vecRotated(b / 2),
r = a.clone().normalized().vecRotated(-b / 2),
l = .2,
s = {

    x: i.x + l * o.x,
    y: i.y + l * o.y
},
c = {

    x: i.x + l * r.x,
    y: i.y + l * r.y
},
u = function(e) {

    var t = HSCore.Doc.getDocManager().activeDocument,
    n = null;
    return t.forEachRoom((function(t) {

        var i = t.toDiscretePolygon();
        HSCore.Util.Math.isPointInPolygon(e, i)  &&  (n = t)
    })),
n
};
return {

    leftRoom: u(s),
    rightRoom: u(c)
}
}
