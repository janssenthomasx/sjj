/**
 * Module: module_82745
 * Original ID: 82745
 */

(e, t, o) => {

    var i = o(53250),
    n = Math.max,
    r = Math.min;
    e.exports = function (e, t) {

        var o = i(e);
        return o < 0 ? n(o + t, 0) : r(o, t)
    }
}
