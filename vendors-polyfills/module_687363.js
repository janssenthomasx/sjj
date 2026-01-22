/**
 * Module: module_687363
 * Original ID: 687363
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.arrowWidth,
    t = void 0   == =  n ? 5 : n,
    r = e.horizontalArrowShift,
    i = void 0   == =  r ? 16 : r,
    l = e.verticalArrowShift,
    u = void 0   == =  l ? 8 : l,
    d = e.autoAdjustOverflow,
    f = {

        left: {

            points: ["cr",
                "cl"],
            offset: [-4,
                0]
        },
    right: {

        points: ["cl",
            "cr"],
        offset: [4,
            0]
    },
top: {

    points: ["bc",
        "tc"],
    offset: [0,
        -4]
},
bottom: {

    points: ["tc",
        "bc"],
    offset: [0,
        4]
},
topLeft: {

    points: ["bl",
        "tc"],
    offset: [-(i + t),
        -4]
},
leftTop: {

    points: ["tr",
        "cl"],
    offset: [-4,
        -(u + t)]
},
topRight: {

    points: ["br",
        "tc"],
    offset: [i + t,
        -4]
},
rightTop: {

    points: ["tl",
        "cr"],
    offset: [4,
        -(u + t)]
},
bottomRight: {

    points: ["tr",
        "bc"],
    offset: [i + t,
        4]
},
rightBottom: {

    points: ["bl",
        "cr"],
    offset: [4,
        u + t]
},
bottomLeft: {

    points: ["tl",
        "bc"],
    offset: [-(i + t),
        4]
},
leftBottom: {

    points: ["br",
        "cl"],
    offset: [-4,
        u + t]
}
};
return Object.keys(f).forEach((function(n) {

    f[n] = e.arrowPointAtCenter ? (0, a.default)((0, a.default)({
    }, f[n]), {

    overflow: s(d),
    targetOffset: c
}) : (0, a.default)((0, a.default)({
}, o.placements[n]), {

overflow: s(d)
}), f[n].ignoreShake = !0
})),
f
},
n.getOverflowOptions = s;
var a = r(t(564919)),
o = t(51606),
i = {

    adjustX: 1,
    adjustY: 1
},
l = {

    adjustX: 0,
    adjustY: 0
},
c = [0,
    0];

function s(e) {

    return "boolean"  ==  typeof e ? e ? i : l : (0, a.default)((0, a.default)({
    }, l), e)
}
}
