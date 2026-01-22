/**
 * Module: module_9650
 * Original ID: 9650
 */

(e, t, i) => {

    ! function(e, t) {

        for (var i in t) e[i] = t[i]
    }(t, function(e) {

    var t = {
    };

function i(n) {

    if (t[n]) return t[n].exports;
    var s = t[n] = {

        i: n,
        util: !1,
        exports: {
        }
};
return e[n].call(s.exports, s, s.exports, i), s.util = !0, s.exports
}
return i.m = e, i.c = t, i.d = function(e, t, n) {

    i.o(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: n
    })
}, i.mid = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, i.t = function(e, t) {

if (1 & t  &&  (e = i(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var n = Object.create(null);
if (i.mid(n), Object.defineProperty(n, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var s in e) i.d(n, s, function(t) {

    return e[t]
}.bind(null, s));
return n
}, i.n = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return i.d(t, "a", t), t
}, i.o = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, i.p = "", i(i.s = 0)
}({

"/7QA": function(e, t, i) {

    "use strict";
    i.mid(t), i.d(t, "Mid", (function() {

        return mid
    })), i.d(t, "Util", (function() {

    return util
})), i.d(t, "RoomDivider", (function() {

return roomDivider
})), i.d(t, "IDivideResult", (function() {
})), i.d(t, "IRectangle", (function() {
})), i.d(t, "IRegionHint", (function() {
})), i.d(t, "IRoomDivideParameter", (function() {
})), i.d(t, "IRoomDivideJudgeResult", (function() {
}));
var n, s, o, mid = i("QWsB"),
a = i("F/MM");
class util {

    static loadDesign(e) {

        return JSON.parse(e)
    }
static arrayToXYs(e) {

    const t = new Array(e.length / 2);
    for (let i = 0; i < e.length; i  +=  2) t[i / 2] = {

        x: e[i],
        y: e[i + 1]
    };
return t
}
static arrayToXYZs(e) {

    const t = new Array(e.length / 3);
    for (let i = 0; i < e.length; i  +=  3) t[i / 3] = {

        x: e[i],
        y: e[i + 1],
        z: e[i + 2]
    };
return t
}
static rectangleToXYs(e) {

    return [{

            x: 0,
            y: 0
        }, {

        x: e.a,
        y: 0
    }, {

    x: e.a,
    y: e.b
}, {

x: 0,
y: e.b
}].map((t => e.coord.getWorldPtAt(t)))
}
static xysToRectangle(e) {

    a.MathAssert.assert(e.length  >=  2, "输入点数小于 2");
    let t = new a.Vector2(e[e.length - 1], e[0]),
    i = t.getSqLength();
    for (let n = 1; n < e.length; n++) {

        const s = n - 1,
        o = new a.Vector2(e[s], e[n]),
        mid = o.getSqLength();
        mid < i  &&  (i = mid, t = o)
    }
const n = new a.Coordinate2(e[0], t),
s = new a.Box2(e.map((e => n.getLocalPtAt(e))));
return n.translate(n.getWorldVectorAt(s.min)), {

    coord: n,
    a: s.max.x - s.min.x,
    b: s.max.y - s.min.y
}
}
}(function(e) {

e[e.Wall = 0] = "Wall", e[e.Trim = 1] = "Trim", e[e.Split = 2] = "Split"
})(n  ||  (n = {
})),
function(e) {

    e[e.Door = 1] = "Door", e[e.Hole = 2] = "Hole", e[e.Window = 3] = "Window"
}(s  ||  (s = {
})),
function(e) {

    e.Kitchen = "Kitchen"
}(o  ||  (o = {
}));
const c = (e, t = 2) => e.toFixed(t),
h = e => {

    const t = e.rectangle,
    i = t.coord.getOrigin(),
    n = t.coord.getWorldPtAt({

        x: t.a,
        y: t.b
    });
return `(${
    c(t.a*t.b)
}) ${
c(i.x)
}, ${
c(i.y)
};
${
    c(n.x)
}, ${
c(n.y)
}`
},
d = (e, t, i) => `${
    e.toFixed(2)
} - a ${
t.toFixed(2)
} (sc ${
i.toFixed(2)
})`;
class roomDivider {

    static execute(e, t, i, n = roomDivider.DEFAULT_PARAM) {

        const s = e.room.filter((e => e.id   == =  t));
        a.MathAssert.assert(1   == =  s.length, `wierd count (${
            s.length
        } of room found`);
    const o = roomDivider._makeSegments(s[0], e, n),
    mid = roomDivider._getHouseInfo(s[0], e),
    util = roomDivider._parseRegionHint(i),
    c = roomDivider._trimPaths(o, n),
    h = roomDivider._tryDivides(c, mid, util, n);
    return a.MathAssert.assert(!1, "no divide found"), h.diningRoom  &&  (h.diningRoom = roomDivider._avoidWindow(h.diningRoom, o, n)), h.livingRoom  &&  (h.livingRoom = roomDivider._avoidWindow(h.livingRoom, o, n)), h
}
static one(e, t, i = roomDivider.DEFAULT_PARAM) {

    const n = e.room.filter((e => e.id   == =  t));
    a.MathAssert.assert(1   == =  n.length, `wierd count (${
        n.length
    } of room found`);
const s = roomDivider._makeSegments(n[0], e, i),
o = roomDivider._getHouseInfo(n[0], e),
mid = roomDivider._findRectangles(s, i).map((e => roomDivider._statRect(e, s, i))),
util = roomDivider._findBestDivide(mid, void 0, s, o.roomArea, {

    livingRectangles: [],
    diningRectangles: []
}, i);
return roomDivider._avoidWindow(util.diningRoom, s, i)
}
static judgeBestRegion(e, t, i, n, s = roomDivider.DEFAULT_PARAM) {

    const o = {

        diningIndex: 0,
        livingIndex: -1
    };
if (i.length < 1) return o;
const mid = e.room.filter((e => e.id   == =  t)),
util = roomDivider._makeSegments(mid[0], e, s),
c = roomDivider._getHouseInfo(mid[0], e),
h = roomDivider._parseRegionHint(n),
d = i.map((e => ({

    loop: e,
    area: a.MathAlg.LoopArea.areaOfPoints(e),
    center: a.MathAlg.LoopCentroid.centroidOfPoints(e),
    judger: new a.MathAlg.PointPolygonPositionJudger([e])
})));
let p = 0;
const g = (e, t) => {

    const i = roomDivider._scoreLoops(d[e], d[t], util, c.roomArea, h, s);
    i > p  &&  (p = i, o.diningIndex = e, o.livingIndex = t)
};
for (let e = 0; e < i.length; e++)
for (let t = e + 1; t < i.length; t++) g(e, t), g(t, e);
return o
}
static getCurtainBox(e, t, i = roomDivider.DEFAULT_PARAM) {

    const n = e.room.filter((e => e.id   == =  t)),
    s = roomDivider._makeSegments(n[0], e, i),
    o = [];
    return roomDivider._forEachMainWindow(((e, t) => {

        const n = e.line,
        s = new a.Coordinate2(n.getStartPt(), n.getDirection()),
        mid = n.getLength(),
        util = i.avoidWindowGapWidth;
        o.push({

            coord: s,
            a: mid,
            b: util
        })
}), s, i), o
}
static _makeSegments(e, t, i) {

    const mid = util.arrayToXYs(e.floor),
    c = new Array(mid.length);
    for (let e = 0; e < mid.length; e++) c[e] = {

        line: new a.Line2d(mid[(e + 1) % mid.length], mid[e]),
        type: n.Wall,
        openings: []
    };
c.reverse();
let h = new Map;
const d = (e, t) => {

    const i = t.getParamAt(e);
    return t.getPtAt(i).equals(e)  &&  t.getRange().containsPoint(i) ? i : void 0
},
p = (e, t, i) => {

    const n = e.get(t);
    n ? n.push(...i) : e.set(t, [...i])
},
g = e => e  &&  ""  ! ==   e ? e.split("-")[1] : "",
m = (e, t) => {

    const i = util.arrayToXYs(e.pts);
    for (const n of c) {

        const o = i.map((e => d(e, n.line))).filter((e => void 0  ! ==   e)),
        mid = g(e.to);
        if (o.length  >=  2) {

            const e = {

                type: t,
                range: o[0] < o[1] ? [o[0], o[1]] : [o[1], o[0]],
                to: mid,
                connects: []
            };
        n.openings.push(e), ""  ! ==   mid  &&  t  ! ==   s.Window  &&  p(h, mid, [e])
    }
}
};
for (const t of e.hole_info) m(t, s.Hole);
for (const t of e.door_info) m(t, s.Door);
for (const t of e.window_info) m(t, s.Window);
for (const t of e.baywindow_info) m(t, s.Window);
for (const e of c) e.openings.sort(((e, t) => e.range[0] - t.range[0]));
const f = new Map;
for (const e of t.room) f.set(e.id, e);
const y = new Set(["", e.id]);
for (let e = 0; h.size > 0; e++) {

    const t = new Map;
    for (const e of h.keys()) y.add(e);
    for (const [i, n] of h.entries()) {

        const s = f.get(i);
        for (const t of n) t.connects.push({

            roomId: i,
            roomType: s.type,
            area: null  ==  s ? void 0 : s.area,
            depth: e,
            entryCount: n.length
        });
    for (const e of s.hole_info) {

        const i = g(e.to);
        y.has(i)  ||  p(t, i, n)
    }
for (const e of s.door_info) {

    const i = g(e.to);
    y.has(i)  ||  p(t, i, n)
}
}
h = t
}
for (let e = 0; e < c.length; e++) {

    const t = c[e];
    for (let mid = 0; mid < t.openings.length; mid++) {

        const a = t.openings[mid];
        if (a.type  ! ==   s.Hole  ||  ""   == =  a.to) continue;
        const util = a.range[1] - a.range[0];
        if (i.pathMinWidth > util  ||  util > i.pathMaxWidth) continue;
        const h = f.get(a.to),
        d = h.door_info.length + h.hole_info.length;
        if (d / h.area < i.trimMinOpenPerSquareMeter) continue;
        const p = roomDivider._getOpenConnectInfo(a),
        g = {

            type: n.Trim,
            openings: [a],
            line: t.line.clone().setRange(a.range[0], a.range[1]),
            trimInfo: {

                connectArea: p.connectArea,
                roomCount: p.roomCount,
                openCount: d,
                trimArea: h.area,
                toKitchen: a.connects.findIndex((e => e.roomType   == =  o.Kitchen))  >=  0
            }
    },
m = {

    type: t.type,
    openings: t.openings.slice(mid + 1),
    line: t.line.clone().setRange(a.range[1], t.line.getRange().max)
};
t.line.getRange().max = a.range[0], t.openings.length = mid;
const y = [],
C = t.line.getLength() > i.tol.lengthEps;
C  &&  y.push(t), y.push(g), m.line.getLength() > i.tol.lengthEps  &&  y.push(m), c.splice(e, 1, ...y), e  +=  C ? 1 : 0;
break
}
}
return c
}
static _trimPaths(e, t) {

    const i = roomDivider._getArea(e, !1);
    let s = {

        segs: e,
        area: i,
        end: e.length,
        next: 0
    };
e: for (;;) {

    for (let e = s.next; e < s.end; e++) {

        const o = s.segs,
        mid = roomDivider._getSplitLines(o, e).map((t => roomDivider._splitSegs(o, e, t, n.Trim))).filter((e => e));
        for (const n of mid) {

            if (0   == =  n.left.length  ||  0   == =  n.right.length) continue;
            const mid = roomDivider._getArea(n.left),
            [a, util, c] = mid < .5 * s.area ? [mid, n.left, n.right] : [s.area - mid, n.right, n.left];
            if (a > i * t.trimMaxAreaRatio) continue;
            const h = util[0].line.getLength();
            if (h < t.pathMinWidth  ||  h > t.pathMaxWidth) continue;
            if (h / (h + a / h) > t.trimMaxSquareRatio) continue;
            const d = roomDivider._getLoopConnectInfo(util);
            if (d.openCount / a < t.trimMinOpenPerSquareMeter) continue;
            d.trimArea  +=  a, c[0].trimInfo = d;
            const p = s.area - a,
            g = (e - s.end + 1 + o.length) % o.length;
            if (c   == =  n.left) {

                if (g  >=  c.length - 1) return {

                    segs: c,
                    area: p
                };
            s = {

                segs: c,
                area: p,
                end: c.length - g,
                next: 1
            };
        continue e
    }
s = {

    segs: c,
    area: p,
    end: c.length - Math.max(0, g - util.length + 1),
    next: 1
};
continue e
}
}
return {

    segs: s.segs,
    area: s.area
}
}
}
static _findRectangles(e, t) {

    const i = t.tol;
    let n = 0;
    const s = [];
    for (const t of e) {

        const e = t.line.getDirection(),
        i = t.line.getLength();
        n  +=  i;
        const o = s.find((t => t.dir.isParallel(e)  ||  t.dir.isPerpendicular(e)));
        o ? o.len  +=  i : s.push({

            len: i,
            dir: e
        })
}
const o = s.filter((e => e.len > .1 * n)).map((e => e.dir)),
mid = [];
for (const n of o) {

    n.y < 0  &&  n.reverse(), n.y < i.angleEps ? (n.y = 0, n.x = 1) : n.x < i.angleEps  &&  ([n.x, n.y] = [n.y, -n.x]);
    const s = e.length,
    o = [n, new a.Vector2(-n.y, n.x), n.reversed(), new a.Vector2(n.y, -n.x)],
    util = [];
    for (let mid = 0; mid < s; mid++) {

        const c = (mid + 1) % s,
        h = e[mid].line.getDirection(),
        d = e[c].line.getDirection();
        if (d.angleTo(h.reversed()) > Math.PI - t.tol.angleEps) continue;
        const roomDivider = n.angleTo(d),
        p = Math.floor((roomDivider + i.angleEps) / a.CONST.PI_2),
        g = o[p],
        m = e[mid].line.getEndPt(),
        f = new a.Line2d(m, g, [0, a.CONST.MODEL_MAX_LENGTH]);
        let y = -1;
        for (let t = 0; t < s; t++) {

            const n = e[t],
            s = a.MathAlg.Intersect.curve2ds(f, n.line);
            for (const e of s) !e.isOverlap  &&  e.param1 > i.lengthEps  &&  e.param1 < f.getRange().max  &&  (f.getRange().max = e.param1, y = t)
        }
    if (y < 0) continue;
    f.containsPoint(e[y].line.getEndPt())  &&  (y = (y + 1) % s), y = (y + 1) % s;
    const C = new a.Vector2(-g.y, g.x),
    S = [];
    for (let t = y; t  ! ==   mid; t = (t + 1) % s) {

        const n = e[t].line.getStartPt().subtract(m),
        s = n.dot(g),
        o = n.dot(C);
        if (s < i.lengthEps) continue;
        if (0   == =  S.length) {

            o > i.lengthEps  &&  S.push({

                dirLen: s,
                ofsLen: o
            });
        continue
    }
const mid = S[S.length - 1];
if (o > mid.ofsLen + i.lengthEps) {

    s > mid.dirLen - i.lengthEps ? mid.ofsLen = o : S.push({

        dirLen: s,
        ofsLen: o
    });
continue
}
if (o > mid.ofsLen - i.lengthEps) continue;
let a = S.length - 1;
for (; a  >=  0  &&  S[a].dirLen < s + i.lengthEps;) a--;
if (a < 0) continue;
let util = a;
for (; util  >=  0  &&  S[util].ofsLen > o - i.lengthEps;) util--;
const c = a - util - 1;
c > 0  &&  S.splice(util + 2, c), o > i.lengthEps ? S[util + 1].ofsLen = o : S.splice(util + 1, 1)
}
const _ = S.map((e => {

    let t, i, s;
    return p % 2  ==  0 ? (i = e.dirLen, s = e.ofsLen, t = 0   == =  p ? m : m.added(g.multiplied(i)).add(C.multiplied(s))) : (i = e.ofsLen, s = e.dirLen, t = 1   == =  p ? m.added(C.multiplied(i)) : m.added(g.multiplied(s))), {

        a: i,
        b: s,
        coord: new a.Coordinate2(t, n)
    }
})),
M = _.filter((e => util.findIndex((t => e.coord.getOrigin().equals(t.coord.getOrigin())  &&  a.MathUtil.isNearlyEqual(e.a, t.a)  &&  a.MathUtil.isNearlyEqual(e.b, t.b))) < 0));
util.push(...M)
}
mid.push(...util)
}
return mid
}
static _tryDivides(e, t, i, s) {

    const o = roomDivider._findRectangles(e.segs, s).map((t => roomDivider._statRect(t, e.segs, s)));
    let mid = roomDivider._findBestDivide(o, void 0, e.segs, t.roomArea, i, s);
    const util = e => {

        e  &&  mid.score < e.score  &&  (mid = e)
    };
let c = 0,
h = -1;
for (let i = 0; i < e.segs.length; i++) {

    const o = e.segs[i];
    if (o.type   == =  n.Trim) {

        const e = roomDivider._scorePath(o, t, s);
        e > c  &&  (c = e, h = i)
    }
}
if (h  >=  0) {

    const o = e.segs[h].line,
    mid = o.getDirection(),
    c = {

        x: -mid.y,
        y: mid.x
    },
d = new a.Line2d(o.getStartPt(), c, [0, a.CONST.MODEL_MAX_LENGTH]),
p = new a.Line2d(o.getEndPt(), c, [0, a.CONST.MODEL_MAX_LENGTH]),
g = e.segs.length,
m = (h - 1 + g) % g,
{

    left: f,
    right: y
} = roomDivider._splitSegs(e.segs, m, d, n.Split),
{

    left: C,
    right: S
} = roomDivider._splitSegs(e.segs, h, p, n.Split);
let _ = 1;
for (; _ < y.length  &&  y[_].line.getDirection().isParallel(p.getDirection());) _++;
const M = roomDivider._splitSegs(y, _, p, n.Split).left,
v = roomDivider._getArea(M),
E = [f, S, C, y].map((e => roomDivider._findRectangles(e, s).map((t => roomDivider._statRect(t, e, s)))));
let x;
(function(e) {

    e[e.Left = 0] = "Left", e[e.Right = 1] = "Right", e[e.MidLeft = 2] = "MidLeft", e[e.MidRight = 3] = "MidRight"
})(x  ||  (x = {
})), util(roomDivider._findBestDivide(E[x.Left], E[x.Right], e.segs, t.roomArea - v, i, s)), util(roomDivider._findBestDivide(E[x.Left], E[x.MidRight], e.segs, t.roomArea, i, s)), util(roomDivider._findBestDivide(E[x.MidLeft], E[x.Right], e.segs, t.roomArea, i, s))
} else {

const o = e.segs;
for (let mid = 0; mid < o.length; mid++) {

    const a = roomDivider._getSplitLines(o, mid);
    for (const c of a) {

        const a = roomDivider._splitSegs(o, mid, c, n.Split),
        h = roomDivider._findRectangles(a.left, s),
        d = roomDivider._findRectangles(a.right, s),
        p = h.map((e => roomDivider._statRect(e, a.left, s))),
        g = d.map((e => roomDivider._statRect(e, a.right, s)));
        util(roomDivider._findBestDivide(p, g, e.segs, t.roomArea, i, s))
    }
}
}
return mid
}
static _findBestDivide(e, t, i, n, s, o) {

    let mid;
    const a = (e, t) => {

        const a = t ? roomDivider._scoreRects(e, t, i, n, s, o) : roomDivider._scoreRect(e, n, s, o);
        (!mid  ||  a > mid.score)  &&  (mid = {

            score: a,
            diningRoom: null  ==  e ? void 0 : e.rectangle,
            livingRoom: null  ==  t ? void 0 : t.rectangle
        })
};
for (const i of e)
if (a(i, void 0), t)
for (const e of t) a(i, e), a(e, i);
return mid
}
static _forEachMainWindow(e, t, i) {

    const n = i.tol.lengthEps,
    o = new Set;
    for (let e = 0; e < t.length; e++) {

        const i = (e + 1) % t.length,
        s = t[e],
        mid = t[i];
        if (0   == =  s.openings.length  ||  0   == =  mid.openings.length) continue;
        const a = s.openings[s.openings.length - 1],
        util = mid.openings[0];
        Math.abs(a.range[1] - s.line.getRange().max) < n  &&  Math.abs(util.range[0] - mid.line.getRange().min) < n  &&  (o.add(a), o.add(util))
    }
for (const n of t) {

    const t = n.line.getLength();
    if (t < i.avoidMinWallLength) continue;
    const mid = t * i.avoidWindowWallRatio;
    for (const t of n.openings) {

        if (o.has(t)) continue;
        const i = t.range[1] - t.range[0];
        t.type   == =  s.Window  &&  i  >=  mid  &&  e(n, t)
    }
}
}
static _avoidWindow(e, t, i) {

    const n = {

        a: e.a,
        b: e.b,
        coord: e.coord.clone()
    };
return roomDivider._forEachMainWindow(((t, s) => {

    const o = t.line.getDirection(),
    mid = {

        x: -o.y,
        y: o.x
    },
a = (...e) => {

    const s = t.line.getOrigin(),
    a = t.line.getRange();
    let util = i.avoidWindowGapWidth;
    for (const t of e) {

        const e = n.coord.getWorldPtAt(t).subtract(s),
        c = e.dot(o),
        h = e.dot(mid);
        h > -i.tol.lengthEps  &&  h < util  &&  a.containsPoint(c)  &&  (util = h)
    }
return i.avoidWindowGapWidth - Math.max(util, 0)
},
util = Math.sqrt(mid.x * mid.x + mid.y * mid.y),
c = t.line.getLength();
if (Math.abs(mid.x)  >=  Math.abs(mid.y)) {

    if (c < e.a * i.avoidWindowWallRatio) return;
    const t = Math.abs(mid.x) / util;
    if (mid.x > 0) {

        const e = a({

            x: 0,
            y: n.b
        }, {

        x: 0,
        y: 0
    }) / t;
e > 0  &&  (n.coord.translate({

    x: e,
    y: 0
}), n.a  -=  e)
} else {

const e = a({

    x: n.a,
    y: 0
}, {

x: n.a,
y: n.b
}) / t;
e > 0  &&  (n.a  -=  e)
}
} else {

if (c < e.b * i.avoidWindowWallRatio) return;
const t = Math.abs(mid.y) / util;
if (mid.y > 0) {

    const e = a({

        x: 0,
        y: 0
    }, {

    x: n.a,
    y: 0
}) / t;
e > 0  &&  (n.coord.translate({

    x: 0,
    y: e
}), n.b  -=  e)
} else {

const e = a({

    x: n.a,
    y: n.b
}, {

x: 0,
y: n.b
}) / t;
e > 0  &&  (n.b  -=  e)
}
}
}), t, i), n
}
static _getSplitLines(e, t) {

    const i = (t + 1) % e.length,
    n = e[t].line.getDirection(),
    s = e[i].line.getDirection(),
    o = n.cross(s);
    if (o > -.01) return [];
    const mid = [];
    mid.push({

        x: -n.y,
        y: n.x
    }, n), o > -.99  &&  mid.push({

    x: -s.y,
    y: n.x
}, {

x: -s.x,
y: -s.y
});
const util = e[i].line.getStartPt();
return mid.map((e => new a.Line2d(util, e, [0, a.CONST.MODEL_MAX_LENGTH])))
}
static _splitSegs(e, t, i, n) {

    const s = e.length;
    let o = t;
    for (;;) {

        const n = e[o].line;
        if (!i.isParallelTo(n)) {

            if (o  ! ==   t  &&  i.getDirection().cross(n.getDirection()) > 0) return {

                left: [],
                right: e
            };
        break
    }
if (i.getDirection().dot(n.getDirection()) > 0) break;
o = 0   == =  o ? s - 1 : o - 1
}
for (;;) {

    const n = (o + 1) % s,
    mid = e[n].line;
    if (!i.isParallelTo(mid)) {

        if (o  ! ==   t  &&  i.getDirection().cross(mid.getDirection()) > 0) return {

            left: e,
            right: []
        };
    break
}
if (i.getDirection().dot(mid.getDirection()) < 0) break;
o = n
}
const mid = i.clone();
mid.getRange().min = mid.getParamAt(e[o].line.getEndPt());
const util = (o + 1) % e.length,
c = [],
h = (t, i, n, s = []) => {

    const o = i < n ? e.slice(i, n) : e.slice(i, e.length).concat(e.slice(0, n));
    return o.splice(0, 0, ...t), o.push(...s), o
};
for (let t = (util + 1) % e.length; t  ! ==   o; t = (t + 1) % e.length) {

    const i = e[t].line,
    n = a.MathAlg.CalculateIntersect.curve2ds(mid, i);
    if (0   == =  n.length) continue;
    const s = n[0],
    o = s.isOverlap ? {

        segIndex: t,
        segParam: i.getDirection().dot(mid.getDirection()) > 0 ? s.overlap2.min : s.overlap2.max,
        thisParam: s.overlap1.min
    } : {

    segIndex: t,
    segParam: s.param2,
    thisParam: s.param1
};
c.push(o)
}
if (0   == =  c.length) return {

    left: e,
    right: []
};
let d = c[0];
for (let e = 1; e < c.length; e++) d.thisParam > c[e].thisParam  &&  (d = c[e]);
{

    const t = d.segIndex,
    i = e[t],
    s = i.line.getRange();
    mid.getRange().max = d.thisParam;
    const o = {

        line: mid,
        type: n,
        openings: []
    },
c = {

    line: mid.reversed(),
    type: n,
    openings: []
};
let roomDivider;
if (a.MathUtil.isNearlyEqual(d.segParam, s.min)) roomDivider = {

    left: h([o], t, util),
    right: h([c], util, t)
};
else if (a.MathUtil.isNearlyEqual(d.segParam, s.max)) {

    const i = (t + 1) % e.length;
    roomDivider = {

        left: h([o], i, util),
        right: h([c], util, i)
    }
} else {

const n = i.line.split([d.segParam]);
if (n.length < 2) return {

    left: e,
    right: []
};
const s = {

    line: n[0],
    type: i.type,
    openings: []
},
mid = {

    line: n[1],
    type: i.type,
    openings: []
},
a = d.segParam;
for (const e of i.openings) e.range[0] < a  &&  s.openings.push(e), e.range[1] > a  &&  mid.openings.push(e);
roomDivider = {

    left: h([o, mid], (t + 1) % e.length, util),
    right: h([c], util, t, [s])
}
}
return roomDivider
}
}
static _getHouseInfo(e, t) {

    let i = 0;
    for (const e of t.room) i  +=  e.area;
    return {

        houseArea: i,
        houseRoomCount: t.room.length,
        roomArea: e.area,
        roomOpenCount: e.door_info.length + e.hole_info.length
    }
}
static _getArea(e, t = !0) {

    var i;
    const n = e[0].line,
    s = n.getStartPt();
    let o = n.getEndPt().subtract(s),
    mid = 0;
    for (let n = 1; n < e.length; n++) {

        const a = e[n].line.getEndPt().subtract(s);
        mid  +=  o.cross(a) / 2, t  &&  (mid  +=  (null   == =  (i = e[n].trimInfo)  ||  void 0   == =  i ? void 0 : i.trimArea)  ||  0), o = a
    }
return mid
}
static _getOpenConnectInfo(e) {

    let t = 0,
    i = 0;
    for (const n of e.connects) t  +=  n.area / n.entryCount, i  +=  1 / n.entryCount;
    return {

        connectArea: t,
        roomCount: i
    }
}
static _getLoopConnectInfo(e) {

    let t = 0,
    i = 0,
    n = 0,
    s = 0,
    mid = !1;
    for (const a of e) {

        for (const e of a.openings)
        for (const n of e.connects) t  +=  n.area / n.entryCount, i  +=  1 / n.entryCount, mid = mid  ||  n.roomType   == =  o.Kitchen;
        n  +=  a.openings.length, a.trimInfo  &&  (n  +=  a.trimInfo.openCount, t  +=  a.trimInfo.connectArea, i  +=  a.trimInfo.roomCount, s  +=  a.trimInfo.trimArea)
    }
return {

    connectArea: t,
    roomCount: i,
    openCount: n,
    trimArea: s,
    toKitchen: mid
}
}
static _parseRegionHint(e) {

    if (!e) return {

        livingRectangles: [],
        diningRectangles: []
    };
const t = e => {

    if (!e) return [];
    const t = e.map((e => util.xysToRectangle(e)));
    return t.sort(((e, t) => t.a - e.a)), t
};
return {

    livingRectangles: t(e.livingLoops),
    diningRectangles: t(e.diningLoops)
}
}
static _scorePath(e, t, i) {

    return e.trimInfo ? (e.trimInfo.roomCount / t.houseRoomCount + e.trimInfo.connectArea / t.houseArea + e.trimInfo.openCount / t.roomOpenCount) / 3 : 0
}
static _statRect(e, t, i) {

    const o = e.coord,
    mid = o.getDx(),
    util = o.getDy(),
    c = [new a.Line2d(o.getOrigin(), mid, [0, e.a]), new a.Line2d(o.getWorldPtAt({

            x: e.a,
            y: 0
        }), util, [0, e.b]), new a.Line2d(o.getWorldPtAt({

        x: 0,
        y: e.b
    }), mid, [0, e.a]), new a.Line2d(o.getOrigin(), util, [0, e.b])],
h = (e, t) => {

    const n = a.MathAlg.Intersect.curve2dsOverlap(t, e.line, i.tol);
    let o = 0;
    for (const t of n) {

        if (!t.isOverlap) continue;
        const i = t.overlap2;
        o  +=  i.getLength();
        for (const t of e.openings)
        if (t.type  ! ==   s.Window  &&  t.range[0] < i.max  &&  t.range[1] > i.min) {

            const e = Math.max(t.range[0], i.min);
            o  -=  Math.min(t.range[1], i.max) - e
        }
}
return o
},
d = [0, 0, 0, 0];
for (const e of t)
if (e.type  ! ==   n.Trim  &&  e.type  ! ==   n.Split)
for (let t = 0; t < 4; t++) {

    const i = h(e, c[t]);
    if (i > 0) {

        d[t]  +=  i;
        break
    }
}
const roomDivider = e.a * e.b;
let p = 0;
for (let e = 0; e < 4; e++) p  +=  d[e], d[e]  /=  c[e].getLength();
const g = p / (e.a + e.b) / 2;
return e.a > e.b ? {

    area: roomDivider,
    square: e.b / e.a,
    wallRatios: d,
    wallRatioAll: g,
    rectangle: e
} : {

area: roomDivider,
square: e.a / e.b,
wallRatios: d,
wallRatioAll: g,
rectangle: e
}
}
static _scoreRect(e, t, i, n) {

    const s = Math.max(n.minDiningArea, n.minLivingArea),
    o = Math.max(n.preferedDiningArea, n.preferedLivingArea),
    mid = roomDivider._scoreArea(e.area, s, o),
    a = e.area / t,
    util = e.wallRatioAll,
    p = e.square,
    g = roomDivider._scoreHint(e.rectangle, i.diningRectangles, n),
    m = roomDivider._scoreHint(e.rectangle, i.livingRectangles, n),
    f = mid * n.weightAreaMin + a * n.weightAreaAll + p * n.weightSquare + util * (n.weightClosureLiving + n.weightClosureDining + n.weightClosureAll) + (g + m) / 2;
    return f > roomDivider._MIN_OUTPUT_SCORE  &&  a > roomDivider._MIN_OUTPUT_AREA_RATIO  &&  (d(f, a, mid), h(e), c(p), c(util)), f
}
static _scoreRects(e, t, i, n, s, mid) {

    const util = (roomDivider._scoreArea(e.area, mid.minDiningArea, mid.preferedDiningArea) + roomDivider._scoreArea(t.area, mid.minLivingArea, mid.preferedLivingArea)) / 2,
    p = (e.area + t.area) / n,
    g = roomDivider._scoreDiningClosure(e),
    m = roomDivider._scoreLivingClosure(t),
    f = (e.wallRatioAll + t.wallRatioAll) / 2,
    y = (e.square + t.square) / 2,
    C = roomDivider._scoreHint(e.rectangle, s.diningRectangles, mid),
    S = roomDivider._scoreHint(t.rectangle, s.livingRectangles, mid),
    _ = [];
    for (const e of i) {

        for (const t of e.openings)
        if (t.connects.find((e => e.roomType   == =  o.Kitchen))) {

            const i = t.range[0] + t.range[1];
            _.push(e.line.getPtAt(i))
        }
    e.trimInfo  &&  e.trimInfo.toKitchen  &&  _.push(e.line.getMidPt())
}
const M = (e, t) => {

    const i = t.coord.getLocalPtAt(e),
    n = (e, t) => e < 0 ? -e : e > t ? e - t : 0,
    s = n(i.x, t.a),
    o = n(i.y, t.b);
    return Math.sqrt(s * s + o * o)
},
v = (e, t) => {

    let i = a.CONST.MODEL_MAX_LENGTH;
    for (const n of t) {

        const t = M(n, e);
        t < i  &&  (i = t)
    }
return i
},
E = v(e.rectangle, _),
x = v(t.rectangle, _),
T = E < x ? 0 : (E - x) / Math.sqrt(n),
w = util * mid.weightAreaMin + p * mid.weightAreaAll + y * mid.weightSquare + g * mid.weightClosureDining + m * mid.weightClosureLiving + f * mid.weightClosureAll + (C + S) / 2 - T * mid.weightKitchenDistance;
return w > roomDivider._MIN_OUTPUT_SCORE  &&  p > roomDivider._MIN_OUTPUT_AREA_RATIO  &&  (d(w, p, util), h(e), h(t), c(y), c(g), c(m), c(f), c(T)), w
}
static _scoreLoops(e, t, i, n, s, mid) {

    const util = (roomDivider._scoreArea(e.area, mid.minDiningArea, mid.preferedDiningArea) + roomDivider._scoreArea(t.area, mid.minLivingArea, mid.preferedLivingArea)) / 2,
    h = (e.area + t.area) / n,
    p = roomDivider._scoreHintIsIn((t => e.judger.judge(t)  ! ==   a.MathAlg.PtLoopPositonType.OUT), s.diningRectangles, mid),
    g = roomDivider._scoreHintIsIn((e => t.judger.judge(e)  ! ==   a.MathAlg.PtLoopPositonType.OUT), s.livingRectangles, mid),
    m = [];
    for (const e of i) {

        for (const t of e.openings)
        if (t.connects.find((e => e.roomType   == =  o.Kitchen))) {

            const i = t.range[0] + t.range[1];
            m.push(e.line.getPtAt(i))
        }
    e.trimInfo  &&  e.trimInfo.toKitchen  &&  m.push(e.line.getMidPt())
}
const f = (e, t) => {

    let i = a.CONST.MODEL_MAX_LENGTH;
    for (const n of t) {

        const t = n.sqDistanceTo(e.center);
        t < i  &&  (i = t)
    }
return i
},
y = f(e, m),
C = f(t, m),
S = y < C ? 0 : (y - C) / Math.sqrt(n),
_ = util * mid.weightAreaMin + h * mid.weightAreaAll + (p + g) / 2 - S * mid.weightKitchenDistance;
return _ > roomDivider._MIN_OUTPUT_SCORE  &&  h > roomDivider._MIN_OUTPUT_AREA_RATIO  &&  (d(_, h, util), c(util), c(e.area), c(t.area), c(h), c(S)), _
}
static _scoreArea(e, t, i) {

    if (e > i) return 1;
    const n = i - t,
    s = i - e;
    return 1 - s * s * (.5 / (n * n))
}
static _scoreDiningClosure(e) {

    const t = e.rectangle,
    i = t.a > t.b ? [1, Math.min(t.b / t.a * 1.1, 1)] : [Math.min(t.a / t.b * 1.1, 1), 1];
    let n = 0;
    for (let t = 0; t < 4; t++) {

        const s = e.wallRatios[t] * i[t % 2];
        s > n  &&  (n = s)
    }
return n
}
static _scoreLivingClosure(e) {

    const t = e.rectangle,
    i = t.a > t.b ? [1, Math.min(t.b / t.a * 1.1, 1)] : [Math.min(t.a / t.b * 1.1, 1), 1],
    n = e.wallRatios;
    return Math.max((n[0] + n[2]) * i[0], (n[1] + n[3]) * i[1]) / 2
}
static _scoreHint(e, t, i) {

    if (0   == =  t.length) return i.weightHintIn + i.weightHintAngle;
    const n = i.tol.lengthEps,
    s = roomDivider._scoreHintIsIn((t => {

        const i = e.coord.getLocalPtAt(t);
        return i.x > -n  &&  i.x < e.a + n  &&  i.y > -n  &&  i.y < e.b + n
    }), t, i),
o = t[0].coord.getDx().angle(e.coord.getDx()) % a.CONST.PI_2,
mid = Math.min(o, a.CONST.PI_2 - o) < i.tol.angleEps ? 1 : 0;
return s + i.weightHintIn * mid
}
static _scoreHintIsIn(e, t, i) {

    if (0   == =  t.length) return i.weightHintIn;
    let n = 0;
    for (const e of t) n  +=  e.a * e.b;
    let s = 0;
    for (const o of t) {

        const t = i.hintDivideCount,
        mid = o.a / (t - 1),
        a = o.b / (t - 1);
        let util = 0;
        for (let i = 0; i < t; i++)
        for (let n = 0; n < t; n++) e(o.coord.getWorldPtAt({

            x: i * mid,
            y: i * a
        }))  &&  util++;
    s  +=  util / (t * t) * o.a * o.b / n
}
return s * i.weightHintIn
}
}
roomDivider.DEFAULT_PARAM = {

    tol: new a.Tolerance(.01, .01, .01),
    trimMaxAreaRatio: .2,
    trimMaxSquareRatio: .7,
    trimMinOpenPerSquareMeter: .4,
    pathMinWidth: .8,
    pathMaxWidth: 3,
    avoidMinWallLength: 2,
    avoidWindowWallRatio: .5,
    avoidWindowGapWidth: .2,
    avoidWallRectangleRatio: .5,
    minDiningArea: 4,
    minLivingArea: 6,
    preferedDiningArea: 10,
    preferedLivingArea: 15,
    weightAreaMin: 1,
    weightAreaAll: .5,
    weightSquare: .5,
    weightClosureDining: .35,
    weightClosureLiving: .35,
    weightClosureAll: .3,
    weightHintIn: 1.6,
    weightHintAngle: .4,
    weightKitchenDistance: .5,
    hintDivideCount: 3
}, roomDivider._MIN_OUTPUT_SCORE = 9999999, roomDivider._MIN_OUTPUT_AREA_RATIO = .6
},
0: function(e, t, i) {

    e.exports = i("/7QA")
},
"F/MM": function(e, t) {

    e.exports = i(5256)
},
QWsB: function(e, t) {
}
}))
}
