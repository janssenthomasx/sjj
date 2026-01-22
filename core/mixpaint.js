/**
 * Module: MixPaint
 * Original ID: 64701
 * Exports: MixPaint
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaint = void 0;
const i = o(46368);
class n {

    static updatePaintData(e, t, o, r) {

        let a = 0,
        s = 0;
        o.outer  &&  o.outer.forEach((function (e) {

            e.x > a  &&  (a = e.x), e.y > s  &&  (s = e.y)
        }));
    const l = t.width / a,
    c = t.height / s;
    if (isNaN(l)  ||  isNaN(c)) return;
    e.paints  &&  0  ! ==   e.paints.length ? e.paints[0].path = o.outer : e.paints = [{

            path: o.outer,
            material: e.backgroundMaterial
        }];
const d = (e, t) => {

    const o = HSCore.Util.Collision.ClipPolygon([e.path], [t.outer], {

        operation: HSCore.Util.Collision.ClipType.inter,
        closed: !0
    });
if (0   == =  o.length  ||  o[0].length < 4) return void (e.grid = null);
const i = HSCore.Model.Polygon.createPolygon(o[0]),
r = e.grid.gridPolygons.length;
i.setMaterial(e.material);
const a = n.createGrid(i, e.material, e.grid.tileSizeX, e.grid.tileSizeY, e.pavingOption.point.x, e.pavingOption.point.y, e.pavingOption.rotation, !0),
s = a.polygons.length,
{

    rotation: l,
    sliderOffsetX: c,
    sliderOffsetY: d,
    alignType: h,
    type: u
} = e.pavingOption,
g = a.polygons.map((t => {

    let o, i, n, a, s, g;
    const p = e.grid.gridPolygons.find((e => HSCore.Util.Math.isPolygonOnPolygon(e.path, t.points)  ||  HSCore.Util.Math.isSamePolygon(e.path, t.points)  ||  HSCore.Util.Math.isPolygonOnPolygon(t.points, e.path)));
    if (p) {

        o = p.material, i = p.holes, a = p.originPoints, g = p.pavingOption;
        for (const o of e.grid.materials) {

            const e = o.polygons.findIndex((e => e   == =  p.id));
            if (-1  ! ==   e) {

                o.polygons[e] = t.id;
                break
            }
    }
} else {

const n = parseInt((Math.random() * r).toString());
o = e.grid.gridPolygons[n].material, i = t.holes, a = t.originPoints, g = Object.assign(Object.assign({
}, t.pavingOption), {

rotation: l,
sliderOffsetX: c,
sliderOffsetY: d,
alignType: h,
type: u
});
const s = e.grid.materials.findIndex((e => o.parent  &&  o.parent.seekId ? e.seekId   == =  o.parent.seekId : e.seekId   == =  o.seekId));
- 1  ! ==   s  &&  e.grid.materials[s].polygons.push(t.id)
}
return s = t.points, n = t.id, {

    id: n,
    material: o,
    holes: i,
    originPoints: a,
    path: s,
    pavingOption: g
}
}));
e.grid.gridPolygons = g;
const p = g.map((e => e.id));
e.grid.materials.forEach((e => {

    e.polygons = e.polygons.filter((e => p.includes(e))), e.percent = e.polygons.length / s
}))
};
e.paints.forEach((function (e, t) {

    e.path.forEach((function (e) {

        e.x = e.x * l, e.y = e.y * c
    })), e.pavingOption = new i.PavingOption(e.pavingOption);
const a = {
};
if (a.point = {

    x: e.pavingOption.point.x * l,
    y: e.pavingOption.point.y * c
}, "default"  ! ==   e.pavingOption.type  &&  void 0  ! ==   e.pavingOption.defaultOffsetX  &&  null  !=  e.pavingOption.defaultOffsetY  &&  (a.defaultOffsetX = e.pavingOption.defaultOffsetX * l, a.defaultOffsetY = e.pavingOption.defaultOffsetY * c), e.pavingOption = e.pavingOption.clone(a), e.material  &&  (e.material.tileSize_x = n.getMaterialTileSizeX(e.material), e.material.tileSize_y = n.getMaterialTileSizeY(e.material), e.material.offsetX = n.getMaterialOffsetX(e.material), e.material.offsetY = n.getMaterialOffsetY(e.material), e.material.flipX = n.getMaterialFlipX(e.material), e.material.flipY = n.getMaterialFlipY(e.material)), r) {

if (e.waistline) {

    const i = HSCore.Util.BrepBound.createFromPoints(o);
    i.right = i.left + i.width;
    const {

        waistlinePolygons: n
    } = e.waistline;
n.forEach(((o, r) => {

    const a = HSCore.Util.BrepBound.createFromPoints(o.path);
    a.right = a.left + a.width, a.bottom = a.top + a.height, HSCore.Util.Math.nearlyEquals(a.right, i.right)  ||  (0   == =  t  ||  a.right > i.right)  &&  (n[r].path = [{

            x: a.left,
            y: a.top
        }, {

        x: a.left,
        y: a.bottom
    }, {

    x: i.right,
    y: a.bottom
}, {

x: i.right,
y: a.top
}]), o.grid  &&  d(o, e.path)
}))
}
e.pattern ? ((e, t) => {

    const o = HSCore.Util.Collision.ClipPolygon([e.path], [t.outer], {

        operation: HSCore.Util.Collision.ClipType.inter,
        closed: !0
    });
if (0   == =  o.length  ||  o[0].length < 4) return void (e.grid = null);
const n = HSCore.Model.Polygon.createPolygon(o[0]);
n.setMaterial(e.material), n.pavingOption = new i.PavingOption(e.pavingOption)
})(e, o) : e.grid  &&  !e.grid.isPatternGrid  &&  d(e, o)
}
}))
}
static createGrid(e, t, o, i, r, a, s, l) {

    let c,
    d,
    h;
    r = isNaN(r) ? 0 : r,
    a = isNaN(a) ? 0 : a,
    t  &&  t.seamColor  &&  (c = `#${
        ("000000" + t.seamColor.toString(16)).slice(-6)
    }`),
t  &&  void 0  ! ==   t.seamWidth  &&  (d = t.seamWidth),
t  &&  t.seamMaterial  &&  (t.seamMaterial.hasOwnProperty("color") ? h = t.seamMaterial : (h = HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_SEAM_MATERIAL), t.seamMaterial = h));
const u = n.createGridShapes(e, t, o, i, r, a, s);
return HSCore.Model.MixGrid.create(e, u, o, i, c, d, h, l)
}
static createGridShapes(e, t, o, n, r, a, s) {

    const l = HSCore.Util.Grid.calculateGridShapeInfos(e, o, n, r, a, s),
    c = [];
    return l  &&  l.forEach((e => {

        if (!e) return;
        const o = HSCore.Model.MixBlock.create(e.path);
        o.setOriginPoints(e.path), o.setMaterial(t), o.pavingOption = new i.PavingOption(e.pavingOption), c.push(o)
    })),
c
}
static getBoundingBox(e) {

    let t = -1 / 0,
    o = -1 / 0,
    i = 1 / 0,
    n = 1 / 0;
    return e.forEach((e => {

        e.x > t  &&  (t = e.x), e.y > o  &&  (o = e.y), e.x < i  &&  (i = e.x), e.y < n  &&  (n = e.y)
    })),
{

    maxx: t,
    maxy: o,
    minx: i,
    miny: n,
    length: t - i,
    width: o - n,
    centerx: (t + i) / 2,
    centery: (o + n) / 2,
    x: i,
    y: n
}
}
static gridRotation(e) {

    let t = e;
    return e > 0 ? e  <=  90 ? t = e : e > 90  &&  e  <=  180  ||  e > 180  &&  e  <=  270 ? t = e - 180 : e > 270  &&  e  <=  360  &&  (t = e - 360) : e  >=  -90 ? t = e : e < -90  &&  e  >=  -180  ||  e < -180  &&  e  >=  -270 ? t = e + 180 : e < -270  &&  e  >=  -360  &&  (t = e + 360),
    t
}
static getSelectedBoundaryWidth(e) {

    if (!e  ||  !e.wallPolygons  ||  !e.wallPolygons.length) return 0;
    const t = e.wallPolygons[0];
    return t  &&  t.points  &&  t.points.length  &&  e.width ? e.width : 0
}
static getPolygonOffsetPoints(e, t, o) {

    const i = [];
    let n = !1;
    const r = _.cloneDeep(e.slice(0));
    r.push(r[0]),
    HSCore.Util.Math.isClockwise(r)  &&  (e.reverse(), n = !0),
    e.push(e[0]);
    for (let n = 0; n < e.length - 1; n++) {

        const r = (new THREE.Vector2).copy(e[n]),
        a = (new THREE.Vector2).copy(e[n + 1]),
        s = (new THREE.Vector2).copy(e[n - 1 < 0 ? e.length - 2 : n - 1]),
        l = (new THREE.Vector2).copy(e[n]),
        c = (new THREE.Vector2).subVectors(a, r).normalize(),
        d = (new THREE.Vector2).subVectors(s, l).normalize(),
        h = (new THREE.Vector2).addVectors(c, d).normalize();
        let u = !1;
        GeLib.VectorUtils.isOnLeft(new THREE.Vector3(h.x, h.y, 0), new THREE.Vector3(c.x, c.y, 0))  ||  (h.multiplyScalar(-1), u = !0);
        const g = new THREE.Vector3(c.x, c.y, 0).angleTo(new THREE.Vector3(d.x, d.y, 0));
        o  &&  o.push({

            index: n,
            curDir: c,
            preDir: d,
            radian: g,
            isyang: u
        }),
    h.multiplyScalar(t / Math.sin(g / 2));
    const p = (new THREE.Vector2).addVectors(r, h);
    i.push(p)
}
n  &&  (o  &&  (o.reverse(), o.forEach((e => {

    const t = _.cloneDeep(e.curDir);
    e.curDir = _.cloneDeep(e.preDir), e.preDir = t
}))), i.reverse());
const a = [];
return i.forEach((e => {

    a.push({

        x: e.x,
        y: e.y
    })
})),
a
}
static getMaterialTileSizeX(e) {

    return e.tileSize_x  ||  e.tileSize  ||  1
}
static getMaterialTileSizeY(e) {

    return e.tileSize_y  ||  e.tileSize  ||  1
}
static getMaterialRotation(e) {

    return e  &&  void 0  ! ==   e.rotation ? e.rotation : 0
}
static getMaterialOffsetX(e) {

    return e.offsetX  ||  0
}
static getMaterialOffsetY(e) {

    return e.offsetY  ||  0
}
static getMaterialFlipX(e) {

    return e.flipX  ||  !1
}
static getMaterialFlipY(e) {

    return e.flipY  ||  !1
}
static getWaterJetTileOffset(e) {

    const t = e  &&  e.getHost();
    if (!(t  &&  t.material  &&  t.material.mixpaint  &&  t.material.mixpaint.faceGroupId)) return {

        x: 0,
        y: 0
    };
const o = t.material.mixpaint.faceGroupBoundMap,
i = e.position.x,
n = e.position.y;
for (const e in o) {

    const t = o[e];
    if (GeLib.MathUtils.largerOrEqual(i, t.left)  &&  GeLib.MathUtils.smallerOrEqual(i, t.left + t.width)  &&  GeLib.MathUtils.largerOrEqual(n, t.top)  &&  GeLib.MathUtils.smallerOrEqual(n, t.top + t.height)) return {

        x: t.left,
        y: t.top
    }
}
return {

    x: 0,
    y: 0
}
}
}
t.MixPaint = n
}
