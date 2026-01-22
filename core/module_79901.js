/**
 * Module: module_79901
 * Original ID: 79901
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        Collision: () => c
    }),
o(10501),
o(60537),
o(26551),
o(61227),
o(77805),
o(4968),
o(2121);
var i = o(79169),
n = o(41861);

function r(e, t) {

    var o = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function (t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    o.push.apply(o, i)
}
return o
}

function a(e) {

    for (var t = 1; t < arguments.length; t++) {

        var o = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? r(Object(o), !0).forEach((function (t) {

        s(e, t, o[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : r(Object(o)).forEach((function (t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t))
}))
}
return e
}

function s(e, t, o) {

    return (t = function (e) {

        var t = function (e, t) {

            if ("object"  !=  typeof e  ||  !e) return e;
            var o = e[Symbol.toPrimitive];
            if (void 0  ! ==   o) {

                var i = o.call(e, "string");
                if ("object"  !=  typeof i) return i;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
        return String(e)
    }(e);
return "symbol"  ==  typeof t ? t : t + ""
}(t)) in e ? Object.defineProperty(e, t, {

value: o,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = o,
e
}
const l = a(a({
}, i.F), {
}, {

ClipPolygon(e, t, o) {

    return this._ClipPolygon(e, t, o, !1)
},
ClipPolygon2(e, t, o) {

    return this._ClipPolygon(e, t, o, !0)
},
_ClipPolygon(e, t, o, i) {

    if (!ClipperLibInstance) return assert(!1, "The collision detection expected Clipper library.", "HSCore.Util"), [];
    if (!t  ||  0   == =  t.length) return e;
    const r = function (e) {

        const t = c.PolyFillType;
        switch (e) {

            case t.evenOdd:
            return ClipperLibWasm.PolyFillType.EvenOdd;
            case t.nonZero:
            return ClipperLibWasm.PolyFillType.NonZero;
            case t.positive:
            return ClipperLibWasm.PolyFillType.Positive;
            case t.negative:
            return ClipperLibWasm.PolyFillType.Negative;
            default:
            return ClipperLibWasm.PolyFillType.NonZero
        }
},
a = 1e6;
e = ClipperLibInstance.scalePaths(e, a), this.FixReversedPaths(e), t = ClipperLibInstance.scalePaths(t, a), this.FixReversedPaths(t);
let s = !0;
o  &&  void 0  ! ==   o.closed  &&  (s = o.closed);
let l, d = ClipperLibWasm.PolyFillType.NonZero,
h = ClipperLibWasm.PolyFillType.NonZero,
u = ClipperLibWasm.ClipType.Intersection;
o  &&  (void 0  ! ==   o.subject_fillType  &&  (d = r(o.subject_fillType)), void 0  ! ==   o.clip_fillType  &&  (h = r(o.clip_fillType)), void 0  ! ==   o.operation  &&  (u = function (e) {

    const t = c.ClipType;
    switch (e) {

        case t.union:
        return ClipperLibWasm.ClipType.Union;
        case t.diff:
        return ClipperLibWasm.ClipType.Difference;
        case t.inter:
        return ClipperLibWasm.ClipType.Intersection;
        case t.xor:
        return ClipperLibWasm.ClipType.Xor;
        default:
        return ClipperLibWasm.ClipType.Intersection
    }
}(o.operation)));
try {

    l = ClipperLibInstance.clipToPolyTree({

        clipType: u,
        subjectFillType: d,
        clipFillType: h,
        subjectInputs: [{

                data: e,
                closed: s
            }],
    clipInputs: [{

            data: t
        }]
})
} catch (f) {

return []
}
if (!l) return n.Logger.console.error("clipToPolyTree failed"), [];
const g = !(!o  ||  !o.onlyFirstLevel),
p = this.PolyTreeToExPolygons(l, g);
if (i) {

    function m(e) {

        return e.map((e => ({

            x: e.x / a,
            y: e.y / a
        })))
}
return p.map((e => ({

    outer: m(e.outer),
    holes: e.holes.map(m)
})))
} {

let y = [];
p.forEach((function (e) {

    y.push(e.outer), y = y.concat(e.holes)
}));
const _ = [];
for (let C = 0; C < y.length; C++) {

    const S = [];
    for (let P = 0; P < y[C].length; P++) S.push({

        x: y[C][P].x / a,
        y: y[C][P].y / a
    });
_.push(S)
}
return _
}
},
offsetPolygons(e, t, o) {

    if (!ClipperLibInstance) return assert(!1, "The collision detection expected Clipper library.", "HSCore.Util"), [];
    if (!e  ||  0   == =  e.length) return [];
    const i = 1e6;
    e = ClipperLibInstance.scalePaths(e, i), this.FixReversedPaths(e);
    let r = 2,
    a = .25;
    const s = t * i;
    let l, d = ClipperLibWasm.JoinType.Miter,
    h = ClipperLibWasm.EndType.ClosedPolygon;
    o  &&  (void 0  ! ==   o.miterLimit  &&  (r = o.miterLimit * i), void 0  ! ==   o.arcTolerance  &&  (a = o.arcTolerance * i), void 0  ! ==   o.joinType  &&  (d = function (e) {

        const t = c.JoinType;
        switch (e) {

            case t.miter:
            return ClipperLibWasm.JoinType.Miter;
            case t.square:
            return ClipperLibWasm.JoinType.Square;
            case t.round:
            return ClipperLibWasm.JoinType.Round;
            default:
            return ClipperLibWasm.JoinType.Miter
        }
}(o.joinType)), void 0  ! ==   o.endType  &&  (h = function (e) {

const t = c.EndType;
switch (e) {

    case t.openSquare:
    return ClipperLibWasm.EndType.OpenSquare;
    case t.openRound:
    return ClipperLibWasm.EndType.OpenRound;
    case t.openButt:
    return ClipperLibWasm.EndType.OpenButt;
    case t.closedLine:
    return ClipperLibWasm.EndType.ClosedLine;
    case t.closedPolygon:
    default:
    return ClipperLibWasm.EndType.ClosedPolygon
}
}(o.endType)));
try {

    l = ClipperLibInstance.offsetToPaths({

        miterLimit: r,
        arcTolerance: a,
        delta: s,
        offsetInputs: [{

                joinType: d,
                endType: h,
                data: e
            }]
})
} catch (e) {

return []
}
if (!l) return [];
if (!l) return n.Logger.console.error("offsetToPaths failed"), [];
const u = [];
for (let e = 0; e < l.length; e++) {

    const t = [];
    for (let o = 0; o < l[e].length; o++) t.push({

        x: l[e][o].x / i,
        y: l[e][o].y / i
    });
u.push(t)
}
return u
},
offsetPolygon(e, t, o) {

    const i = c.offsetPolygons([e], t, o);
    return i  &&  1   == =  i.length ? i[0] : []
},
SimplifyPolygons(e) {

    if (!ClipperLibInstance) return assert(!1, "The collision detection expected Clipper library.", "HSCore.Util"), [];
    const t = 1e6,
    o = ClipperLibInstance.scalePaths(e, t);
    this.FixReversedPaths(o);
    const i = ClipperLibInstance.simplifyPolygons(o, ClipperLibWasm.PolyFillType.EvenOdd);
    return i ? i.map((function (e) {

        return e.map((function (e) {

            return {

                x: e.x / t,
                y: e.y / t
            }
    }))
})) : (n.Logger.console.error("simplifyPolygons failed"), [])
},
Orientation: e => ClipperLibInstance.orientation(e),
CleanPolygons(e, t) {

    if (!ClipperLibInstance) return assert(!1, "The collision detection expected Clipper library.", "HSCore.Util"), [];
    const o = 1e6,
    i = ClipperLibInstance.scalePaths(e, o);
    this.FixReversedPaths(i);
    const r = ClipperLibInstance.cleanPolygons(i, t * o);
    return r ? r.map((function (e) {

        return e.map((function (e) {

            return {

                x: e.x / o,
                y: e.y / o
            }
    }))
})) : (n.Logger.console.error("cleanPolygons failed"), [])
},
AddOuterPolyNodeToExPolygons(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    const i = new ClipperLib.ExPolygon;
    i.outer = e.contour;
    const n = e.childs,
    r = n.length;
    let a, s;
    i.holes = new Array(r);
    for (let e = 0; e < r; e++)
    if (a = n[e], i.holes[e] = a.contour, !o)
    for (let e = 0, o = a.childs, i = o.length; e < i; e++) s = o[e], this.AddOuterPolyNodeToExPolygons(s, t);
    t.push(i)
},
PolyTreeToExPolygons(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    const o = new ClipperLib.ExPolygons;
    let i;
    for (let n = 0, r = e.childs, a = r.length; n < a; n++) i = r[n], this.AddOuterPolyNodeToExPolygons(i, o, t);
    return o
},
FixReversedPath(e) {

    e.reverse()
},
FixReversedPaths(e) {

    e.reverse();
    for (let t = 0, o = e.length; t < o; t++) e[t].reverse()
},
CombinePolygons(e) {

    const t = e.pop();
    if (0   == =  e.length) return [t];
    const o = this.ClipPolygon2(e, [t], {

        operation: c.ClipType.union
    });
return 0   == =  o.length ? [{

        outer: t
    }] : o
}
}),
c = a(a({
}, l), {
}, {

OffsetPolygon: l.offsetPolygons
})
}
