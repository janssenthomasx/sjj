/**
 * Module: module_8751
 * Original ID: 8751
 */

(e, t, i) => {

    var n = i(3791),
    s = i(7279),
    o = Object.prototype,
    r = o.hasOwnProperty,
    a = o.propertyIsEnumerable,
    l = n(function() {

        return arguments
    }()) ? n : function(e) {

    return s(e)  &&  r.call(e, "callee")  &&  !a.call(e, "callee")
};
e.exports = l
}
