/**
 * Module: module_41500
 * Original ID: 41500
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.tryFixMultiParentsData = t.segment3dToPoints = t.pointsToLine3ds = t.loadSegment2D = t.loadSegment3D = void 0;
const i = o(55256);

function n(e, t) {

    return e.children[t.id]  &&  t.parents[e.id]
}

function r(e) {

    return e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DContent  ||  e instanceof HSCore.Model.DExtruding  ||  e instanceof HSCore.Model.DMolding  ||  e instanceof HSCore.Model.DSweep
}
t.loadSegment3D = function (e) {

    return e.type   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_3D ? (new i.Arc3d).load(e) : (new i.Line3d).load(e)
},
t.loadSegment2D = function (e) {

    return e.type   == =  i.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? (new i.Arc2d).load(e) : (new i.Line2d).load(e)
},
t.pointsToLine3ds = function (e) {

    const t = [];
    for (let o = 0; o < e.length - 1; o++) {

        const n = e[o],
        r = e[o + 1];
        t.push(new i.Line3d(n, r))
    }
return t
},
t.segment3dToPoints = function (e) {

    const t = [];
    return e.forEach(((e, o) => {

        const i = e.discrete();
        o > 0  &&  i.shift(), t.push(...i)
    })),
t
},
t.tryFixMultiParentsData = function (e) {

    const t = Object.values(e.parents);
    if (0   == =  t.length) return !1;
    if (2   == =  t.length) {

        let o = -1;
        if (t[0] instanceof HSCore.Model.Layer  &&  r(t[1]) ? o = n(t[1], e) ? 0 : 1 : t[1] instanceof HSCore.Model.Layer  &&  r(t[0])  &&  (o = n(t[0], e) ? 1 : 0), -1  ! ==   o) return delete e.parents[t[o].id],
        delete t[o].children[e.id],
        !0
    }
const o = `failed to fix multiParentsData: ${
    e.id
}`,
i = {

    errorStack: new Error(o),
    description: o,
    errorInfo: {

        modelId: e.id,
        function: "tryFixMultiParentsData"
    }
};
return log.error(o, "HSCore.customizedproducts", !0, i),
!1
}
}
