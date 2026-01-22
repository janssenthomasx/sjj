/**
 * Module: WKTUtils
 * Original ID: 333068
 * Exports: WKTUtils
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WKTUtils = void 0;
const n = "EMPTY",
o = (e, t = 7) => e.toFixed(t);
t.WKTUtils = class {

    static loopToWKTParams(e) {

        const t = e.map((e => {

            const t = e.getStartPt();
            return `${
                o(t.x)
            } ${
            o(t.y)
        }`
}));
return t.push(t[0]),
`(${
    t.join(", ")
})`
}
static pointsToWKTParams(e) {

    const t = e.map((e => `${
        o(e.x)
    } ${
    o(e.y)
}`));
return t.push(t[0]),
`(${
    t.join(", ")
})`
}
static pointToWKTParams(e) {

    return `${
        o(e.x)
    } ${
    o(e.y)
}`
}
static pointToWKT(e) {

    return `POINT (${
        this.pointToWKTParams(e)
    })`
}
static box2ToWKT(e) {

    return `POLYGON (${
        this.pointsToWKTParams(e.getCornerPts())
    })`
}
static loopToWKT(e) {

    return `POLYGON (${
        this.pointsToWKTParams(e.getAllPoints())
    })`
}
static loopsToWKT(e) {

    return `MULTIPOLYGON ${
        e.length?`(${
            e.map((e=>`(${
                this.pointsToWKTParams(e.getAllPoints())
            })`)).join(", ")
    })`:n
}`
}
static polygonToWKTParams(e) {

    return e.outer.length ? `(${
        [this.loopToWKTParams(e.outer)].concat(e.holes.map((e=>this.loopToWKTParams(e)))).join(", ")
    })` : "EMPTY"
}
static polygonToWKT(e) {

    return `POLYGON ${
        this.polygonToWKTParams(e)
    }`
}
static boxesToMultiPolygonWKT(e) {

    return `MULTIPOLYGON ${
        e.length?`(${
            e.map((e=>`(${
                this.pointsToWKTParams(e.getCornerPts())
            })`)).join(", ")
    })`:n
}`
}
static outersToGeometryCollectionWKT(e) {

    return `GEOMETRYCOLLECTION ${
        e.length?`(${
            e.map((e=>`POLYGON (${
                this.loopToWKTParams(e)
            })`)).join(", ")
    })`:n
}`
}
static pointsToGeometryCollectionWKT(e) {

    return `GEOMETRYCOLLECTION ${
        e.length?`(${
            e.map((e=>`POINT (${
                this.pointToWKTParams(e)
            })`)).join(", ")
    })`:n
}`
}
static pointsToMultiPointWKT(e) {

    return `MULTIPOINT ${
        e.length?`(${
            e.map((e=>this.pointToWKTParams(e))).join(", ")
        })`:n
}`
}
static polygonWKTsToMultiPolygon(e) {

    return `MULTIPOLYGON ${
        e.length?`(${
            e.map((e=>e.replace("POLYGON", ""))).join(", ").trim()
        })`:n
}`
}
}
}
