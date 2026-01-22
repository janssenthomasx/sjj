/**
 * Module: module_382490
 * Original ID: 382490
 */

(e, t, n) => {

    var o = n(397938),
    r = {

        nearlyEqual: function(e, t, n) {

            var r = n  ||  o.global.EQUAL_TOLERANCE,
            a = e - t;
            return Math.abs(a)  <=  r
        },
    isZero: function(e, t) {

        return r.nearlyEqual(e, 0, t)
    },
larger: function(e, t, n) {

    return e - t > (n  ||  o.global.EQUAL_TOLERANCE)
},
largerOrEqual: function(e, t, n) {

    var r = n  ||  o.global.EQUAL_TOLERANCE,
    a = e - t;
    return a > r  ||  Math.abs(a)  <=  r
},
smaller: function(e, t, n) {

    return e - t < -(n  ||  o.global.EQUAL_TOLERANCE)
},
smallerOrEqual: function(e, t, n) {

    var r = n  ||  o.global.EQUAL_TOLERANCE,
    a = e - t;
    return a < -r  ||  Math.abs(a)  <=  r
},
isInRange: function(e, t, n, o, a, i) {

    var s = o ? r.larger(e, t, i) : r.largerOrEqual(e, t, i),
    c = a ? r.smaller(e, n, i) : r.smallerOrEqual(e, n, i);
    return s  &&  c
}
};
e.exports = r
}
