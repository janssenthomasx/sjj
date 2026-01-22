/**
 * Module: module_5694
 * Original ID: 5694
 */

function(e, t, n) {

    var r = n(9454),
    i = n(7005),
    o = Object.prototype,
    a = o.hasOwnProperty,
    u = o.propertyIsEnumerable,
    s = r(function() {

        return arguments
    }()) ? r : function(e) {

    return i(e)  &&  a.call(e, "callee")  &&  !u.call(e, "callee")
};
e.exports = s
}
