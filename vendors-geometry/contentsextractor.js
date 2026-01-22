/**
 * Module: ContentsExtractor
 * Original ID: 525137
 * Exports: ContentsExtractor
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ContentsExtractor = void 0;
const r = n(815362),
a = o(n(926487)),
i = n(159534),
s = n(722495);
class c extends s.Extractor {

    constructor(e, t = "centroid", n) {

        super(e, t),
        this._hullConcavity = 1,
        n  &&  (this.translate2D = this._getTranslate2D(new r.Loop(n)));
        const o = [];
        Object.values(e.getUniqueParent().contents).forEach((t => (0, i.getTargetContent)(t, o, e))),
        this.allContents = o,
        this.contents = o.filter((e => !(0, i.isParametricContent)(e)));
        const a = new r.Box3,
        s = [];
        this.contents.forEach((e => {

            const {

                width: t,
                height: n
            } = e.bound;
        this._hullConcavity = Math.max(t, n, this._hullConcavity);
        const o = e.bound.center(),
        i = (new r.Box3).setFromCenterAndSize({

            x: o.x,
            y: o.y,
            z: e.ZSize / 2
        }, {

        x: t,
        y: n,
        z: e.ZSize
    });
s.push(i), a.union(i)
})),
this._box3ds = s,
this._box3d = a;
const {

    hullLines: c
} = this.getContentsConcaveHull(),
l = new r.Loop(c);
this._getTranslate2D(l)
}
setTranslate2d(e) {

    this.translate2D = e
}
_getContentInfo(e) {

    const {

        width: t,
        height: n
    } = e.bound,
o = e.bound.center();
o.z = e.ZSize / 2;
const a = (new r.Box3).setFromCenterAndSize(o, {

    x: t,
    y: n,
    z: e.ZSize
}),
i = (new r.Box2).setFromPoints(a.getCornerPts());
return {

    id: e.id,
    contentType: e.contentType.getTypeString(),
    categoryIds: e.metadata.categories,
    seekId: e.seekId,
    style: e.metadata.productStyle,
    entityId: e.id,
    name: e.metadata.name,
    position: this.normalize(new r.Vector3(o)).toXYZ(),
    scale: {

        x: e.XScale,
        y: e.YScale,
        z: e.ZScale
    },
rotation: {

    x: e.XRotation,
    y: e.YRotation,
    z: e.ZRotation
},
size: {

    x: e.XSize,
    y: e.YSize,
    z: e.ZSize
},
box3: a.translate(this.translate2D),
box2: i.translate(this.translate2D)
}
}
getContentsBox3d() {

    if (!this._box3d) {

        const e = new r.Box3,
        t = [];
        this.contents.forEach((n => {

            const {

                width: o,
                height: a
            } = n.bound;
        this._hullConcavity = Math.max(o, a, this._hullConcavity);
        const i = n.bound.center(),
        s = (new r.Box3).setFromCenterAndSize({

            x: i.x,
            y: i.y,
            z: n.ZSize / 2
        }, {

        x: o,
        y: a,
        z: n.ZSize
    });
t.push(s), e.union(s)
})),
this._box3ds = t,
this._box3d = e
}
return this._box3d
}
getContentsBox2d() {

    return (new r.Box2).setFromPoints(this._box3d.getCornerPts())
}
getContentsConcaveHull() {

    const e = this.getContent2dBoxes().reduce(((e, t) => (t.getCornerPts().forEach((t => e.push([t.x, t.y]))), e)), []);
    if (!e.length) return {

        hullPoints: [],
        hullLines: []
    };
const t = (0, a.default)(e, this._hullConcavity),
n = [];
for (let e = 0; e < t.length; e++) {

    const [o,
        a] = t[e],
    [i,
        s] = t[(e + 1) % t.length];
    n.push(new r.Line2d(r.Vector2.make({

        x: o,
        y: a
    }), r.Vector2.make({

    x: i,
    y: s
})))
}
return {

    hullPoints: t.map((e => new r.Vector2(e))),
    hullLines: n
}
}
getContent3dBoxes() {

    return this._box3ds  ||  (this._box3ds = this.contents.map((e => (new r.Box3).setFromCenterAndSize({

        x: e.x,
        y: e.y,
        z: e.z
    }, {

    x: e.XSize,
    y: e.YSize,
    z: e.ZSize
})))),
this._box3ds
}
getContent2dBoxes() {

    return this._box2ds  ||  (this._box2ds = this.getContent3dBoxes().map((e => (new r.Box2).setFromPoints(e.getCornerPts())))),
    this._box2ds
}
hasParametricModel() {

    return this.allContents.some((e => (0, i.isParametricContent)(e)))
}
extract() {

    const {

        hullLines: e,
        hullPoints: t
    } = this.getContentsConcaveHull();
return {

    contents: this.contents.map((e => this._getContentInfo(e))),
    contentsBox3D: this.getContentsBox3d().translate(this.translate2D),
    content3dBoxes: this._box3ds.map((e => e.clone().translate(this.translate2D))),
    contentsBox2D: this.getContentsBox2d().translate(this.translate2D),
    content2dBoxes: this._box3ds.map((e => new r.Box2(e.getCornerPts()))).map((e => e.translate(this.translate2D))),
    content2dBoxesPoints: this._box3ds.reduce(((e, t) => (e.push(...new r.Box2(t.getCornerPts()).getCornerPts()), e)), []).map((e => e.translate(this.translate2D))),
    contentsConcaveHull: {

        hullLines: e.map((e => e.translate(this.translate2D))),
        hullPoints: t.map((e => e.translate(this.translate2D)))
    }
}
}
}
t.ContentsExtractor = c
}
