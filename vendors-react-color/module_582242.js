/**
 * Module: module_582242
 * Original ID: 582242
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(446170)),
o = r(n(304883)),
i = r(n(166861));
t.default = function(e) {

    var t,
    n = "".concat(e.rootPrefixCls, "-item"),
    r = (0, i.default)(n, "".concat(n, "-").concat(e.page), (t = {
    }, (0, a.default)(t, "".concat(n, "-active"), e.active), (0, a.default)(t, "".concat(n, "-disabled"), !e.page), (0, a.default)(t, e.className, !!e.className), t));
return o.default.createElement("li", {

    title: e.showTitle ? e.page : null,
    className: r,
    onClick: function() {

        e.onClick(e.page)
    },
onKeyPress: function(t) {

    e.onKeyPress(t, e.onClick, e.page)
},
tabIndex: "0"
}, e.itemRender(e.page, "page", o.default.createElement("a", {

rel: "nofollow"
}, e.page)))
}
}
