/**
 * Module: Boundary_IO
 * Original ID: 65906
 * Exports: Boundary, Boundary_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Boundary = t.Boundary_IO = void 0;
const n = o(24567),
r = o(47195),
a = o(65280),
s = o(50271),
l = o(97842),
c = o(41861);
class d extends n.Entity_IO {

    static instance() {

        return d._Boundary_IO_Instance  ||  (d._Boundary_IO_Instance = new d),
        d._Boundary_IO_Instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
a = n[0];
return a.cornerType = e.cornerType,
a.boundaryType = e.boundaryType,
a.width = e.width,
a.wallPolygons = e.wallPolygons.map((e => e.id)),
a.wallCorners = e.wallCorners.map((e => e.id)),
a.seekId = e.seekId,
a.isBoundaryBrick = e.isBoundaryBrick,
e.boundaryMaterial  &&  (a.boundaryMaterial = e.boundaryMaterial.id, r.MaterialData.dumpMaterialData(e.boundaryMaterial, i)),
e.cornerMaterial  &&  (a.cornerMaterial = e.cornerMaterial.id, r.MaterialData.dumpMaterialData(e.cornerMaterial, i)),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.cornerType = t.cornerType,
e.boundaryType = t.boundaryType,
e.__width = t.width;
const i = [];
t.wallPolygons.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  i.push(t)
})),
e.wallPolygons = i;
const a = [];
if (t.wallCorners.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  a.push(t)
})), e.wallCorners = a, e.seekId = t.seekId, e.isBoundaryBrick = t.isBoundaryBrick, c.Logger.console.assert(t.boundaryMaterial  &&  t.cornerMaterial, `${
e.tag
} materials not saved properly`), HSCore.Util.Version.isEarlierThan(o.version, "0.14")) {

const o = new r.MaterialData;
t.boundaryMaterial  &&  (t.boundaryMaterial.useColor  &&  (t.boundaryMaterial.colorMode = HSCore.Material.ColorModeEnum.color, t.boundaryMaterial.useColor = void 0), o.setMaterialData(t.boundaryMaterial)),
e.boundaryMaterial = o;
const i = new r.MaterialData;
t.cornerMaterial  &&  (t.cornerMaterial.useColor  &&  (t.cornerMaterial.colorMode = HSCore.Material.ColorModeEnum.color, t.cornerMaterial.useColor = void 0), i.setMaterialData(t.cornerMaterial)),
e.cornerMaterial = i
} else t.boundaryMaterial  &&  (e.boundaryMaterial = r.MaterialData.loadFromDumpById(t.boundaryMaterial, o)),
t.cornerMaterial  &&  (e.cornerMaterial = r.MaterialData.loadFromDumpById(t.cornerMaterial, o))
}
}
t.Boundary_IO = d;
class h extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.seekId = "",
        this.__wallPolygons = [],
        this.wallPolygons = [],
        this.__wallCorners = [],
        this.wallCorners = [],
        this.__width = 0,
        this.width = 0,
        this.needUpdate = !0
    }
static create(e, t, o, i, n, r, a, s, l) {

    const c = new h;
    return c.cornerType = e,
    c.boundaryType = t,
    c.width = o,
    c.boundaryMaterial = i,
    c.cornerMaterial = n,
    c.seekId = r,
    c.isBoundaryBrick = a,
    c.wallPattern = s,
    c.cornerPattern = l,
    c.setSeamArgs({

        material: {

            color: 16777215
        },
    width: .002
}),
c
}
getIO() {

    return d.instance()
}
set seamColor(e) {

    c.Logger.console.assert(!1, "过时的seamColor API"),
    this.setSeamArgs({

        material: this.seamMaterial.clone({

            color: e
        })
})
}
get seamColor() {

    return this.wallPattern ? this.wallPattern.seamColor : 16777215
}
set seamWidth(e) {

    c.Logger.console.assert(!1, "过时的seamWidth API"),
    this.setSeamArgs({

        width: e
    })
}
get seamWidth() {

    return this.wallPattern ? this.wallPattern.seamWidth : .002
}
get seamMaterial() {

    return this.wallPattern ? this.wallPattern.seamMaterial : new r.MaterialData
}
setSeamArgs(e) {

    this.wallPattern  &&  this.wallPattern.setSeamArgs(e),
    this.cornerPattern  &&  this.cornerPattern.setSeamArgs(e)
}
_setWallPolygons(e) {

    this.replaceChildren(this.__wallPolygons, e),
    this.__wallPolygons = e.slice()
}
_setWallCorners(e) {

    this.replaceChildren(this.__wallCorners, e),
    this.__wallCorners = e.slice()
}
isNoBoundaryTile() {

    return !(this.boundaryType   == =  h.BoundaryTypeEnum.NonBoundaryTile)
}
transform(e) {

    this.getPoints().forEach((t => {

        const o = e.m00_ * t.x + e.m01_ * t.y + e.m02_,
        i = e.m10_ * t.x + e.m11_ * t.y + e.m12_;
        t.x = o, t.y = i
    }))
}
getPoints() {

    const e = [];
    for (let t = 0; t < this.wallPolygons.length; t++) this.wallPolygons[t].points.forEach((t => {

        e.includes(t)  ||  e.push(t)
    }));
for (let t = 0; t < this.wallCorners.length; t++) this.wallCorners[t].points.forEach((t => {

    e.includes(t)  ||  e.push(t)
}));
return e
}
get boundaryBlockPatterns() {

    const e = [];
    return this.wallPolygons.forEach((t => {

        t.pattern  &&  e.push(t.pattern)
    })),
this.wallCorners.forEach((t => {

    t.pattern  &&  e.push(t.pattern)
})),
e
}
getWallPolygonsMaterial() {

    return this.wallPolygons  &&  this.wallPolygons.length ? this.wallPolygons[0].material : this.boundaryMaterial
}
getWallCornersMaterial() {

    return this.wallCorners  &&  this.wallCorners.length ? this.wallCorners[0].material : this.cornerMaterial
}
_calculateBoundaryPoints(e) {

    let t = {

        wallPolygons: [],
        wallCorners: []
    };
const o = this.width,
i = this;
let n = e.boundaries.indexOf(i);
n < 0  &&  (n = e.boundaries.length);
const r = e.getInnerBoundaryPointsIndex(n);
let l = HSCore.Util.Collision.OffsetPolygon([r], -o, {

    miterLimit: .02,
    arcTolerance: .01
});
if (0   == =  l.length  ||  r.length  ! ==   l[0].length) return t;
i._suitableBoundaryWidth = i._suitableBoundaryWidth  &&  i._suitableBoundaryWidth > 1e3 * o ? i._suitableBoundaryWidth : 1e3 * o;
const c = [],
d = (0, a.clonePoint2ds)(r),
h = s.BoundaryUtil.getPolygonOffsetPoints(d, o, c);
if (!h) return t;
l = (0, a.clonePoint2ds)(r);
const u = this.__boundaryMaterial,
g = this.__cornerMaterial;
switch (i.cornerType) {

    case HSCore.Model.Boundary.CornerTileTypeEnum.NoCornerTile:
    t = s.BoundaryUtil.createShapeWithoutCornerTile(l, h, this.wallPolygons, u);
    break;
    case HSCore.Model.Boundary.CornerTileTypeEnum.CornerTile1:
    t = s.BoundaryUtil.createShapeWithCornerTile1(l, h, c, this.wallPolygons, this.wallCorners, u, g);
    break;
    case HSCore.Model.Boundary.CornerTileTypeEnum.CornerTile2:
    t = s.BoundaryUtil.createShapeWithCornerTile2(l, h, c, this.wallPolygons, u)
}
return t
}
update(e, t) {

    if (!this.needUpdate  &&  !t) return;
    this.needUpdate = !1,
    e  ||  (e = this.parent);
    const o = this._calculateBoundaryPoints(e);
    this.wallPolygons = o.wallPolygons,
    this.wallPattern  &&  this.wallPolygons.forEach((e => {

        const t = this.wallPattern.clone();
        e.setPattern(t), e.dirtyMaterial()
    })),
this.wallCorners = o.wallCorners,
this.cornerPattern  &&  this.wallCorners.forEach((e => {

    const t = this.cornerPattern.clone();
    e.setPattern(t), e.dirtyMaterial()
}))
}
isValid() {

    return this.wallPolygons.length > 0
}
}
h.CornerTileTypeEnum = {

    NoCornerTile: "noCornerTile",
    CornerTile1: "cornerTile1",
    CornerTile2: "cornerTile2"
},
h.BoundaryTypeEnum = {

    NonBoundaryTile: "nonBoundaryTile",
    BoundaryTile: "boundaryTile"
},
i([(0, l.EntityField)({

        defaultValue: ""
    })], h.prototype, "boundaryType", void 0),
i([(0, l.EntityField)({

        defaultValue: ""
    })], h.prototype, "cornerType", void 0),
i([(0, l.EntityField)({

        get() {

            return this.__wallPolygons.slice()
        },
    partialSet(e) {

        this._setWallPolygons(e)
    }
})], h.prototype, "wallPolygons", void 0),
i([(0, l.EntityField)({

        get() {

            return this.__wallCorners.slice()
        },
    partialSet(e) {

        this._setWallCorners(e)
    }
})], h.prototype, "wallCorners", void 0),
i([(0, l.EntityField)({

        partialSet(e) {

            e  &&  (this.__boundaryMaterial = e.clone())
        },
    equals(e) {

        return this.__boundaryMaterial  &&  this.__boundaryMaterial.equals(e)
    }
})], h.prototype, "boundaryMaterial", void 0),
i([(0, l.EntityField)({

        partialSet(e) {

            e  &&  (this.__cornerMaterial = e.clone())
        },
    equals(e) {

        return this.__cornerMaterial  &&  this.__cornerMaterial.equals(e)
    }
})], h.prototype, "cornerMaterial", void 0),
i([(0, l.EntityField)()], h.prototype, "width", void 0),
i([(0, l.EntityField)({

        get() {

            let e;
            return e = this.__wallPattern ? this.__wallPattern : this.wallPolygons.length > 0 ? this.wallPolygons[0].pattern : void 0, e  ||  c.Logger.console.assert(!1, "Boundary data too old，delete and recreate please"), e
        },
    partialSet(e) {

        this.__wallPattern = e
    }
})], h.prototype, "wallPattern", void 0),
i([(0, l.EntityField)({

        get() {

            return this.__cornerPattern ? this.__cornerPattern : this.__wallCorners.length > 0 ? this.__wallCorners[0].pattern : void 0
        },
    partialSet(e) {

        this.__cornerPattern = e
    }
})], h.prototype, "cornerPattern", void 0),
i([(0, l.EntityField)()], h.prototype, "isBoundaryBrick", void 0),
i([(0, l.EntityField)()], h.prototype, "_suitableBoundaryWidth", void 0),
t.Boundary = h,
n.Entity.registerClass(HSConstants.ModelClass.Boundary, h)
}
