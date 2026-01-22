/**
 * Module: SwatchesGroup
 * Original ID: 838654
 * Exports: SwatchesGroup
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SwatchesGroup = void 0;
var r = l(n(304883)),
a = l(n(338082)),
o = l(n(845049)),
i = l(n(377806));

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.SwatchesGroup = function(e) {

    var t = e.onClick,
    n = e.onSwatchHover,
    l = e.group,
    u = e.active,
    c = (0, a.default)({

        default: {

            group: {

                paddingBottom: "10px",
                width: "40px",
                float: "left",
                marginRight: "10px"
            }
    }
});
return r.default.createElement("div", {

    style: c.group
}, (0, o.default)(l, (function(e, a) {

return r.default.createElement(i.default, {

    key: e,
    color: e,
    active: e.toLowerCase()   == =  u,
    first: 0   == =  a,
    last: a   == =  l.length - 1,
    onClick: t,
    onSwatchHover: n
})
})))
};
t.default = u
}
