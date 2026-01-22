/**
 * Module: INTERNAL_COL_DEFINE
 * Original ID: 460635
 * Exports: INTERNAL_COL_DEFINE
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.INTERNAL_COL_DEFINE = void 0,
t.getDataAndAriaProps = function(e) {

    return Object.keys(e).reduce((function(t, n) {

        return "data-"  ! ==   n.substr(0, 5)  &&  "aria-"  ! ==   n.substr(0, 5)  ||  (t[n] = e[n]), t
    }), {
})
},
t.getExpandableProps = function(e) {

    var t = e.expandable,
    n = (0, o.default)(e, ["expandable"]);
    if ("expandable" in e) return (0, a.default)((0, a.default)({
    }, n), t);
0;
return n
};
var a = r(n(1244)),
o = r(n(103002));
r(n(948284)),
t.INTERNAL_COL_DEFINE = "RC_TABLE_INTERNAL_COL_DEFINE"
}
