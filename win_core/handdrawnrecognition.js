/**
 * Module: HandDrawnRecognition
 * Original ID: 300
 * Exports: HandDrawnRecognition
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.HandDrawnRecognition = void 0;
var a = o(n(0))
,
s = n(2)
,
l = n(1);
h.prototype.recognize = function(e) {

    var t = this
    ,
    n = this.toGuiGuiPlanks(e);
    e = this.findFramePoly(n),
    n = this.findSplitters(n, e),
    e = this.flipYForPoly(e),
    n = n.map((function(e) {

        return t.flipYForLine(e)
    }
));
this.shapeManager.add(e),
n.forEach((function(e) {

    return t.shapeManager.addMullion(e)
}
)),
this.shapeManager.moveShapeToCenter()
}
,
h.prototype.flipYForPoly = function(e) {

    var t = (t = new a.default.Matrix).scale(1, -1);
    return e.transform(t)
}
,
h.prototype.flipYForLine = function(e) {

    return a.default.line(a.default.point(e.pt.x, -e.pt.y), e.norm)
}
,
h.prototype.findFramePoly = function(e) {

    if (e = this.unifyPolys(e),
    e = this.fetchFaces(e),
    e.length < 2)
    throw new Error("Invalid closed.");
    return e = e.pop(),
    e = this.faceToWinPoly(e),
    s.Utils.optimizePolygon(e)
}
,
h.prototype.findSplitters = function(e, t) {

    var n,
    r,
    i = [],
    o = e.filter((function(e) {

        return 0 < t.polygon.intersect(e).length
    }
)),
a = e.filter((function(e) {

    return !o.some((function(t) {

        return t   == =  e
    }
))
}
)),
s = o;
do {
} while (-1  ! ==   (n = this.findValidMullion(s, a)).validMullionFPolyIndex  &&  (r = a.splice(n.validMullionFPolyIndex, 1)[0],
s.push(r),
i.push(n.splitterLine)),
-1  ! ==   n.validMullionFPolyIndex);
return i
}
,
h.prototype.makeSplitterLine = function(e) {

    return 2  ! ==   e.length ? a.default.line() : (e = e.map((function(e) {

        return e.middle()
    }
)),
e = a.default.segment.apply(a.default, i(e)),
a.default.line(e.middle(), e.tangentInStart().rotate90CW()))
}
,
h.prototype.findValidMullion = function(e, t) {

    var n = this;
    e = this.unifyPolys(e),
    e = this.fetchFaces(e);
    e.pop();
    var r = e.map((function(e) {

        return n.faceToWinPoly(e)
    }
))
,
i = [];
return {

    validMullionFPolyIndex: t.findIndex((function(e) {

        return e = n.fPolyToWinPoly(e).edges.filter((function(e) {

            return e instanceof a.default.Segment
        }
)),
2   == =  (i = e.filter((function(e) {

    return r.some((function(t) {

        return s.Utils.polyConcideSeg(t, e)
    }
))
}
))).length
}
)),
splitterLine: this.makeSplitterLine(i)
}
}
,
h.prototype.fetchFaces = function(e) {

    return Array.from(e.faces).sort((function(e, t) {

        return e.area() - t.area()
    }
))
}
,
h.prototype.unifyPolys = function(e) {

    e = e.slice();
    var t = e.shift();
    return e.forEach((function(e) {

        return t = a.default.BooleanOperations.unify(t, e)
    }
)),
t
}
,
h.prototype.fPolyToWinPoly = function(e) {

    return e = Array.from(e.faces)[0],
    this.faceToWinPoly(e)
}
,
h.prototype.faceToWinPoly = function(e) {

    var t = new l.WinPolygon;
    return t.polygon.addFace(e.shapes),
    t
}
,
h.prototype.toGuiGuiPlanks = function(e) {

    return e.map((function(e) {

        var t = +e.x
        , n = +e.y
        , r = +e.width
        , i = +e.height
        , o = i  <=  r;
        e = o ? r : 50,
        r = o ? 50 : i,
        o = a.default.point(t, n),
        i = a.default.point(t + e, n),
        e = a.default.point(t + e, n + r),
        r = a.default.point(t, n + r),
        o = new a.default.Polygon([a.default.segment(o, i), a.default.segment(i, e), a.default.segment(e, r), a.default.segment(r, o)]);
        return Array.from(o.faces)[0].orientation()   == =  a.default.ORIENTATION.CCW  &&  o.reverse(),
        o
    }
))
}
,
n = h;
function h(e) {

    this.shapeManager = e
}
t.HandDrawnRecognition = n
}
