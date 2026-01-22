/**
 * Module: module_286435
 * Original ID: 286435
 */

(A, t, e) => {

    var r = e(388160),
    n = e(877916);
    A.exports = function(A, t, e) {

        var i = !0,
        o = !0;
        if ("function"  !=  typeof A) throw new TypeError("Expected a function");
        return n(e)  &&  (i = "leading" in e ? !!e.leading : i, o = "trailing" in e ? !!e.trailing : o),
        r(A, t, {

            leading: i,
            maxWait: t,
            trailing: o
        })
}
}
