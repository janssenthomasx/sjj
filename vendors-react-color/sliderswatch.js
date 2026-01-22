/**
 * Module: SliderSwatch
 * Original ID: 227567
 * Exports: SliderSwatch
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SliderSwatch = void 0;
var r = o(n(304883)),
a = o(n(338082));

function o(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var i = t.SliderSwatch = function(e) {

    var t = e.hsl,
    n = e.offset,
    o = e.onClick,
    i = void 0   == =  o ? function() {
    } : o,
l = e.active,
u = e.first,
c = e.last,
s = (0, a.default)({

    default: {

        swatch: {

            height: "12px",
            background: "hsl(" + t.h + ", 50%, " + 100 * n + "%)",
            cursor: "pointer"
        }
},
first: {

    swatch: {

        borderRadius: "2px 0 0 2px"
    }
},
last: {

    swatch: {

        borderRadius: "0 2px 2px 0"
    }
},
active: {

    swatch: {

        transform: "scaleY(1.8)",
        borderRadius: "3.6px/2px"
    }
}
}, {

active: l,
first: u,
last: c
});
return r.default.createElement("div", {

    style: s.swatch,
    onClick: function(e) {

        return i({

            h: t.h,
            s: .5,
            l: n,
            source: "hsl"
        }, e)
}
})
};
t.default = i
}
