/**
 * Module: MIN_EDGE_LENGTH
 * Original ID: 858965
 * Exports: MaterialsExtractor, MAX_LINE_DISTANCE, MIN_INTERSECTED_LENGTH, MIN_EDGE_LENGTH
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MaterialsExtractor = t.MAX_LINE_DISTANCE = t.MIN_INTERSECTED_LENGTH = t.MIN_EDGE_LENGTH = void 0;
const o = n(722495),
r = n(635589),
a = n(815362),
i = n(223720),
s = n(169522);
t.MIN_EDGE_LENGTH = .3,
t.MIN_INTERSECTED_LENGTH = .1,
t.MAX_LINE_DISTANCE = .2;
class c extends o.Extractor {

    constructor(e, t = "centroid", n) {

        super(e, t),
        this.contents = [],
        this.contents = n,
        this.structureFaces = (0, s.getStructureFaces)(e)
    }
_getMatJson(e) {

    const t = e ? .saveToJSON();
    if (t) {

        const e = [],
        n = [];
        return t.products.forEach((t => {

            36   == =  t ? .id ? .length ? e.push(t.id) : t instanceof i.Meta  &&  n.push(t.toJSON())
        })),
    {

        ...t,
        products: t ? .products ? .map((e => e.id)),
        productIds: e,
        generatedProducts: n
    }
}
}
_getUniqueName(e) {

    if (e ? .products ? .length > 0) {

        const {

            products: t,
            productIds: n,
            generatedProducts: o
        } = e;
    return t.map((e => {

        let t = n.find((t => t   == =  e));
        if (!t) {

            const n = o.find((t => t.id   == =  e));
            n  &&  n.name  &&  n.name.length > 36  &&  (t = n.name.slice(0, 36))
        }
    return t  ||  ""
})).join()
}
}
_isSameMatJson(e, t) {

    return this._getUniqueName(e)   == =  this._getUniqueName(t)
}
_getBackLine(e) {

    const t = {

        x: 0,
        y: 0
    },
n = r.HSCore.Util.Math.rotatePointCW(t, {

    x: -e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e),
o = r.HSCore.Util.Math.rotatePointCW(t, {

    x: e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e);
return new a.Line2d(new a.Vector2(n), new a.Vector2(o))
}
_getBackLineInfos() {

    return this.contents.map((e => ({

        line: this._getBackLine(e),
        content: e
    })))
}
_getElementType(e) {

    return {

        contentId: e.id,
        categories: e.metadata ? .categories  ||  [],
        contentType: e.contentType ? .getTypeString()  ||  ""
    }
}
extract() {

    const e = this._getMatJson(this.floor.material),
    n = this._getMatJson((0, s.getCeilingByFloor)(this.floor) ? .material),
    o = [];
    this.structureFaces.forEach((e => {

        if (!o.reduce(((e, t) => e.concat(t)), []).includes(e)) {

            const t = r.HSCore.Util.FaceGroup.getGroupFaces(e);
            o.push(t)
        }
}));
const i = o.reduce(((e, t) => e.concat(t)), []);
this.structureFaces.forEach((e => {

    i.includes(e)  ||  o.push([e])
}));
const c = [],
l = [];
o.forEach((e => {

    const t = e[0];
    t  &&  !l.includes(t.id)  &&  (l.push(t.id), e.forEach((e => {

        if (e ? .faceInfo ? .curve) {

            const n = this._getMatJson(t ? .material);
            if (n ? .products.length > 0) {

                const t = c.find((e => this._isSameMatJson(e.matJson, n)));
                t ? (t.curves.push(e.faceInfo.curve), t.area  +=  e.getArea()) : c.push({

                    curves: [e.faceInfo.curve],
                    area: e.getArea(),
                    matJson: n
                })
        }
}
})))
})),
c.sort(((e, t) => t.area - e.area));
let d = [];
if (c.length > 0)
if (c.every((e => e.curves.every((e => e.getLength() < t.MIN_EDGE_LENGTH))))) d = [{

        elementTypes: [],
        area: c[0].area,
        matJson: c[0].matJson
    }];
else {

    const e = c.filter((e => e.curves.some((e => e.getLength()  >=  t.MIN_EDGE_LENGTH))));
    if (1   == =  e.length) d = [{

            elementTypes: [],
            area: e[0].area,
            matJson: e[0].matJson
        }];
else {

    const e = this._getBackLineInfos();
    c.forEach((n => {

        const o = [];
        n.curves.filter((e => e.isLine2d()  &&  e.getLength()  >=  t.MIN_EDGE_LENGTH)).forEach((n => {

            const r = [];
            e.map((e => {

                if (e.line.getDirection().isSameDirection(n.getDirection())) {

                    const o = a.MathAlg.CalculateProject.line1ToLine2(e.line, n),
                    i = n.getRange().intersected(o)[0];
                    if (i  &&  i.getLength() > t.MIN_INTERSECTED_LENGTH) {

                        a.MathAlg.CalculateDistance.curve2dToCurve2d(e.line, n)  <=  t.MAX_LINE_DISTANCE  &&  r.push({

                            interLength: i.getLength(),
                            content: e.content
                        })
                }
        }
})), r.forEach((e => {

o.includes(e.content)  ||  o.push(e.content)
}))
})), d.push({

area: n.area,
matJson: n.matJson,
elementTypes: o.map((e => this._getElementType(e)))
})
}))
}
}
return {

    floor: e,
    ceiling: n,
    wallFaces: d
}
}
}
t.MaterialsExtractor = c
}
