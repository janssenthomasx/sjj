/**
 * Module: BaseDwgUtil
 * Original ID: 62581
 * Exports: BaseDwgUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseDwgUtil = void 0;
const i = o(20198);
t.BaseDwgUtil = class {

    static getDwgDataByMaterialData(e, t) {

        if (!t.length) return;
        const o = {

            regions: [],
            waterJetTiles: []
        },
    n = e.toMaterialObj(),
    r = {

        loops: t.map((e => ({

            outer: e.outer,
            holes: e.holes
        }))),
    blocks: [{

            bricks: t.map((e => {

                var t;
                return {

                    material: n,
                    outer: e.outer.map((e => e.clone())),
                    holes: null   == =  (t = e.holes)  ||  void 0   == =  t ? void 0 : t.map((e => e.map((e => e.clone()))))
                }
        }))
}],
type: i.FeatureTypeEnum.General
};
return o.regions.push(r),
o
}
static preFaceGroupTransform(e, t) {

    t  &&  !t.isIdentity()  &&  e.forEach((e => {

        var o;
        return {

            outer: e.outer.forEach((e => e.transform(t))),
            holes: null   == =  (o = e.holes)  ||  void 0   == =  o ? void 0 : o.forEach((e => e.forEach((e => e.transform(t)))))
        }
}))
}
static postFaceGroupTransform(e) {

    const t = null  ==  e ? void 0 : e.inversed();
    if (t  &&  !t.isIdentity()) return t
}
}
}
