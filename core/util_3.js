/**
 * Module: Util
 * Original ID: 9964
 * Exports: Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
const i = o(96181),
n = o(48234);
t.Util = {

    getBackground: e => {

        if (!e.bg  &&  e.width  &&  e.height) {

            const t = e.outer  ||  [{

                    x: 0,
                    y: 0
                },
            {

                x: e.width,
                y: 0
            },
        {

            x: e.width,
            y: e.height
        },
    {

        x: 0,
        y: e.height
    }];
e.bg = {

    outer: t,
    holes: []
}
}
const t = new HSCore.Util.BrepBound;
return t.reset(),
e.bg.outer.forEach((e => {

    t.appendPoint(e)
})),
e.isNewFGI  ||  (e.bg.holes = e.bg.holes.map((e => e.map((e => ({

    x: e.x,
    y: t.height - e.y
})))))),
e
},
drawPath: (e, t) => {

    t.moveTo(e[e.length - 1].X, e[e.length - 1].Y);
    for (let o = 0; o < e.length; o++) t.lineTo(e[o].X, e[o].Y);
    return t
},
computeBound: e => {

    if (e) {

        e.bound = e.bound  ||  new HSCore.Util.BrepBound,
        e.bound.reset();
        const t = e.bound.appendPoint.bind(e.bound);
        e.shapes.forEach((e => {

            e.outer  &&  e.outer.forEach(t)
        }))
}
return e
},
toClipperPath: e => {

    const t = i.PaintGlobal.DEFAULT_SCALE;
    return e ? e.map((e => ({

        X: Math.round(e.x * t),
        Y: Math.round(e.y * t)
    }))) : []
},
convertRegion: e => ({

    origin: e,
    shapes: e.shapes.map((e => ({

        outer: t.Util.toClipperPath(e.outer),
        holes: e.holes.map(t.Util.toClipperPath)
    })))
}),
convertBound: (e, t) => {

    const o = new HSCore.Util.BrepBound;
    return o.reset(),
    t = t  ||  i.PaintGlobal.DEFAULT_SCALE,
    o.top = Math.round(e.top * t),
    o.left = Math.round(e.left * t),
    o.width = Math.round(e.width * t),
    o.height = Math.round(e.height * t),
    o
},
toClipperData: e => {

    const o = [];
    return e.regions.forEach((e => {

        o.push(e)
    })),
{

    regions: o.map(t.Util.convertRegion),
    bg: t.Util.convertRegion(e.bg),
    bound: t.Util.convertBound(e.bound)
}
},
preparePath: e => e.map((e => ({

    X: e.X  ||  e.x,
    Y: e.Y  ||  e.y
}))),
toPoints: e => [1,
    2,
    3].map((t => ({

    x: e[2 * t - 1],
    y: e[2 * t]
}))),
crop: (e, t, o, i) => {

    const n = function (e, t) {

        e.forEach((function (e) {

            e.forEach((function (e) {

                e.X = e.X / t, e.Y = e.Y / t
            }))
    }))
},
r = new ClipperLib.Clipper;
i = i  ||  1e5,
ClipperLib.JS.ScaleUpPaths(e, i),
r.AddPaths(e, ClipperLib.PolyType.ptSubject, !0),
t.forEach((function (e) {

    ClipperLib.JS.ScaleUpPaths(e, i), r.AddPaths(e, ClipperLib.PolyType.ptClip, !0)
}));
const a = ClipperLib.PolyFillType.pftNonZero,
s = ClipperLib.PolyFillType.pftNonZero;
let l,
c;
return l = new ClipperLib.PolyTree,
r.Execute(void 0   == =  o ? ClipperLib.ClipType.ctDifference : o, l, a, s),
c = ClipperLib.JS.PolyTreeToExPolygons(l),
c.map((function (e) {

    const t = [e.outer],
    o = e.holes;
    return n(t, i), n(o, i), {

        outer: t[0],
        holes: o
    }
}))
},
preparePathEx: (e, o, i, n) => {

    const r = HSCore.Util.Math.findDotsAtSegment,
    a = HSCore.Util.Math.isPointInLine,
    s = HSCore.Util.Math.isZero,
    l = o.reduce((function (e, o) {

        let l = {
        };
    const c = [];
    o.forEach((function (e) {

        if ("C"   == =  e[0]) {

            const o = t.Util.toPoints(e),
            s = Math.sqrt(Math.pow(l.x - o[2].x, 2) + Math.pow(l.y - o[2].y, 2));
            if (s < .1) return;
            if (!a(o[1], l, o[2], .05 * s)  ||  !a(o[0], l, o[2], .05 * s)) {

                let e = Math.floor((s + 1.25) / 2.5) + 1;
                e = e > 25 ? 25 : e;
                for (let t = 1; t < e; t++) {

                    const a = r(l.x, l.y, o[0].x, o[0].y, o[1].x, o[1].y, o[2].x, o[2].y, t / e);
                    c.push({

                        x: i.left + n.x + a.x / 100,
                        y: i.top + n.y + a.y / 100
                    })
            }
    }
return c.push({

    x: i.left + n.x + o[2].x / 100,
    y: i.top + n.y + o[2].y / 100
}), void (l = o[2])
}
c.push({

    x: i.left + n.x + e[1] / 100,
    y: i.top + n.y + e[2] / 100
}), l.x = e[1], l.y = e[2]
}));
const d = HSCore.Util.Collision.SimplifyPolygons([c]).filter((function (e) {

    return !s(THREE.ShapeUtils.area(e), 5e-5)
})).map((function (e) {

return [t.Util.preparePath(e)]
}));
return e.concat(d)
}), []);
return t.Util.crop(e, l, ClipperLib.ClipType.ctIntersection, 1e4)
},
getShapes: e => {

    const i = HSCore.Material.Manager.instance();
    if (i.getIsRectangleFromMaterialData(e.material)) return [{

            outer: e.path,
            holes: e.holes  ||  []
        }];
const r = [t.Util.preparePath(e.path)],
a = o.g.ClipperLib.Clipper.GetBounds(r),
s = i.getBoundaryFromMaterialData(e.material);
return s ? ((0, n.appendArray)(r, (e.holes  ||  []).map((e => t.Util.preparePath(e)))), t.Util.preparePathEx(r, s, a, e.pavingOption ? e.pavingOption.point : {

    x: 0,
    y: 0
}).map((e => ({

outer: e.outer.map((e => ({

    x: e.X,
    y: e.Y
}))),
holes: e.holes.map((e => e.map((e => ({

    x: e.X,
    y: e.Y
})))))
})))) : [{

    outer: e.path,
    holes: e.holes  ||  []
}]
},
getPinhuaPaint(e) {

    const i = HSCore.Material.Manager.instance(),
    r = [t.Util.preparePath(e.path)],
    a = o.g.ClipperLib.Clipper.GetBounds(r),
    s = i.getBoundaryFromMaterialData(e.material);
    if (!s) return e;
    (0, n.appendArray)(r, (e.holes  ||  []).map((e => t.Util.preparePath(e))));
    const l = t.Util.preparePathEx(r, s, a, e.pavingOption ? e.pavingOption.point : {

        x: 0,
        y: 0
    });
return l  &&  l.length ? (e.path = l[0].outer.map((e => ({

    x: e.X,
    y: e.Y
}))), e) : e
},
mixpaintToRegion: e => {

    const o = [];
    return e.paints.map(((e, i) => {

        o.push(function (e, o) {

            const i = {

                shapes: [{

                        outer: e.path,
                        holes: e.holes  ||  []
                    }]
        };
    return {

        shapes: 0   == =  o ? i.shapes : t.Util.getShapes(e),
        material: e.material,
        pavingOption: e.pavingOption,
        dataType: e.dataType,
        isBrick: !!e.isBrick  &&  e.isBrick,
        isFree: !!e.free  &&  e.free,
        isSeam: !!e.isSeam  &&  e.isSeam,
        isDistrict: e.isDistrict  ||  !1,
        isFlatPaint: e.isFlatPaint  ||  !1,
        uvDescription: e.isSeam ? e.uvDescription : void 0,
        FreeBlockOriginalMat: e.originalMaterial,
        bound: t.Util.computeBound(i).bound,
        matBound: e.matBound
    }
}(e, i))
})).filter((e => !!e)),
o
},
bufferToMeshDef: e => ({

    vertexCount: e.attributes.position.array.length / 3,
    vertexPositions: e.attributes.position.array,
    vertexNormals: e.attributes.normal.array,
    vertexUVs: e.attributes.uv.array,
    indexCount: e.index.array.length,
    indices: e.index.array
}),
to_xy: e => ({

    x: void 0  ! ==   e.X ? e.X : e.x,
    y: void 0  ! ==   e.Y ? e.Y : e.y
}),
isLineSegmentInRegionPath: (e, o, i, n) => {

    function r(e, o, i) {

        const r = n  ||  1e-6;
        if (e.length < 2) return !1;
        for (let n = 0; n < e.length - 1; ++n)
        if (HSCore.Util.Math.isSameLineSegment(t.Util.to_xy(e[n]), t.Util.to_xy(e[n + 1]), t.Util.to_xy(o), t.Util.to_xy(i), r)) return !0;
        return !!HSCore.Util.Math.isSameLineSegment(t.Util.to_xy(e[e.length - 1]), t.Util.to_xy(e[0]), t.Util.to_xy(o), t.Util.to_xy(i), r)
    }

function a(e, t, o) {

    if (r(e.outer, t, o)) return !0;
    for (let i = 0; i < e.holes.length; ++i)
    if (r(e.holes[i], t, o)) return !0;
    return !1
}
for (let t = 0; t < e.resultShapes.length; ++t)
if (a(e.resultShapes[t], o, i)) return !0;
return !1
},
getOutlines: e => {

    const t = [];
    return e.shapes.forEach((e => {

        const o = e.outer,
        i = e.holes,
        n = [],
        r = [];
        o.forEach((e => {

            n.push({

                x: e.X,
                y: e.Y
            })
    })), i.forEach((e => {

    const t = [];
    e.forEach((e => {

        t.push({

            x: e.X,
            y: e.Y
        })
})), r.push(t)
})), t.push({

outer: n,
holes: r
})
})),
t
}
}
}
