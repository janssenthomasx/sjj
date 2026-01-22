/**
 * Module: Raised
 * Original ID: 21382
 * Exports: Raised
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Raised = void 0;
var r = l(n(304883)),
a = l(n(526209)),
o = l(n(338082)),
i = l(n(308579));

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.Raised = function(e) {

    var t = e.zDepth,
    n = e.radius,
    a = e.background,
    l = e.children,
    u = e.styles,
    c = void 0   == =  u ? {
    } : u,
s = (0, o.default)((0, i.default)({

    default: {

        wrap: {

            position: "relative",
            display: "inline-block"
        },
    content: {

        position: "relative"
    },
bg: {

    absolute: "0px 0px 0px 0px",
    boxShadow: "0 " + t + "px " + 4 * t + "px rgba(0, 0, 0, .24)",
    borderRadius: n,
    background: a
}
},
"zDepth-0": {

    bg: {

        boxShadow: "none"
    }
},
"zDepth-1": {

    bg: {

        boxShadow: "0 2px 10px rgba(0, 0, 0, .12), 0 2px 5px rgba(0, 0, 0, .16)"
    }
},
"zDepth-2": {

    bg: {

        boxShadow: "0 6px 20px rgba(0, 0, 0, .19), 0 8px 17px rgba(0, 0, 0, .2)"
    }
},
"zDepth-3": {

    bg: {

        boxShadow: "0 17px 50px rgba(0, 0, 0, .19), 0 12px 15px rgba(0, 0, 0, .24)"
    }
},
"zDepth-4": {

    bg: {

        boxShadow: "0 25px 55px rgba(0, 0, 0, .21), 0 16px 28px rgba(0, 0, 0, .22)"
    }
},
"zDepth-5": {

    bg: {

        boxShadow: "0 40px 77px rgba(0, 0, 0, .22), 0 27px 24px rgba(0, 0, 0, .2)"
    }
},
square: {

    bg: {

        borderRadius: "0"
    }
},
circle: {

    bg: {

        borderRadius: "50%"
    }
}
}, c), {

"zDepth-1": 1   == =  t
});
return r.default.createElement("div", {

    style: s.wrap
}, r.default.createElement("div", {

style: s.bg
}), r.default.createElement("div", {

style: s.content
}, l))
};
u.propTypes = {

    background: a.default.string,
    zDepth: a.default.oneOf([0, 1, 2, 3, 4, 5]),
    radius: a.default.number,
    styles: a.default.object
},
u.defaultProps = {

    background: "#fff",
    zDepth: 1,
    radius: 2,
    styles: {
    }
},
t.default = u
}
