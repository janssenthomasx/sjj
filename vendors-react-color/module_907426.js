/**
 * Module: module_907426
 * Original ID: 907426
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.placements = t.default = void 0;
var n = {

    adjustX: 1,
    adjustY: 1
},
r = [0,
    0],
a = t.placements = {

    left: {

        points: ["cr",
            "cl"],
        overflow: n,
        offset: [-4,
            0],
        targetOffset: r
    },
right: {

    points: ["cl",
        "cr"],
    overflow: n,
    offset: [4,
        0],
    targetOffset: r
},
top: {

    points: ["bc",
        "tc"],
    overflow: n,
    offset: [0,
        -4],
    targetOffset: r
},
bottom: {

    points: ["tc",
        "bc"],
    overflow: n,
    offset: [0,
        4],
    targetOffset: r
},
topLeft: {

    points: ["bl",
        "tl"],
    overflow: n,
    offset: [0,
        -4],
    targetOffset: r
},
leftTop: {

    points: ["tr",
        "tl"],
    overflow: n,
    offset: [-4,
        0],
    targetOffset: r
},
topRight: {

    points: ["br",
        "tr"],
    overflow: n,
    offset: [0,
        -4],
    targetOffset: r
},
rightTop: {

    points: ["tl",
        "tr"],
    overflow: n,
    offset: [4,
        0],
    targetOffset: r
},
bottomRight: {

    points: ["tr",
        "br"],
    overflow: n,
    offset: [0,
        4],
    targetOffset: r
},
rightBottom: {

    points: ["bl",
        "br"],
    overflow: n,
    offset: [4,
        0],
    targetOffset: r
},
bottomLeft: {

    points: ["tl",
        "bl"],
    overflow: n,
    offset: [0,
        4],
    targetOffset: r
},
leftBottom: {

    points: ["br",
        "bl"],
    overflow: n,
    offset: [-4,
        0],
    targetOffset: r
}
};
t.default = a
}
