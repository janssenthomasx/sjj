/**
 * Module: module_62930
 * Original ID: 62930
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = (0, s.useTheme)(),
    n = (0, l.useRef)();

    function o() {

        var e;
        null   == =  (e = n.current)  ||  void 0   == =  e  ||  e.setValue("")
    }
var u = (0, l.useState)(""),
d = (0, i.default)(u, 2),
p = d[0],
g = d[1],
m = (0, l.useMemo)((function() {

    return React.createElement(React.Fragment, null, p  &&  React.createElement("div", {

        className: "clear-icon-wrapper"
    }, React.createElement(c.Icons, {

    onClick: o,
    className: "clear-icon",
    type: "hs_xiao_shanchu"
})), null  ==  e ? void 0 : e.suffix)
}), [null  ==  e ? void 0 : e.suffix, p]);
return React.createElement(r.Input, (0, a.default)({

    ref: n,
    className: "round-input ".concat(t)
}, e, {

allowClear: !1,
suffix: m,
onChange: function(t) {

    var n;
    g(null  ==  t  ||  null   == =  (n = t.target)  ||  void 0   == =  n ? void 0 : n.value), e.onChange  &&  e.onChange(t)
}
}))
};
var a = o(n(332541)),
i = o(n(416996)),
r = n(538639),
l = n(304883),
s = n(806794),
c = n(500992);
n(812832)
}
