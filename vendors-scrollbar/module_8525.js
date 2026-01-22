/**
 * Module: module_8525
 * Original ID: 8525
 */

(e, t, n) => {

    "use strict";
    var r = n(168286);

    function a() {
    }

function i() {
}
i.resetWarningCache = a,
e.exports = function() {

    function e(e, t, n, a, i, s) {

        if (s  ! ==   r) {

            var o = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            throw o.name = "Invariant Violation",
            o
        }
}

function t() {

    return e
}
e.isRequired = e;
var n = {

    array: e,
    bigint: e,
    bool: e,
    func: e,
    number: e,
    object: e,
    string: e,
    symbol: e,
    any: e,
    arrayOf: t,
    element: e,
    elementType: e,
    instanceOf: t,
    node: e,
    objectOf: t,
    oneOf: t,
    oneOfType: t,
    shape: t,
    exact: t,
    checkPropTypes: i,
    resetWarningCache: a
};
return n.PropTypes = n,
n
}
}
