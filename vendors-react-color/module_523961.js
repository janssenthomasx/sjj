/**
 * Module: module_523961
 * Original ID: 523961
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r) {

    o(e, "mapStateToProps", r),
    o(t, "mapDispatchToProps", r),
    o(n, "mergeProps", r)
};
var a = r(n(720645));

function o(e, t, n) {

    if (!e) throw new Error("Unexpected value for " + t + " in " + n + ".");
    "mapStateToProps"  ! ==   t  &&  "mapDispatchToProps"  ! ==   t  ||  Object.prototype.hasOwnProperty.call(e, "dependsOnOwnProps")  ||  (0, a.default)("The selector for " + t + " of " + n + " did not specify a value for dependsOnOwnProps.")
}
}
