/**
 * Module: module_439118
 * Original ID: 439118
 */

(e, t) => {

    function n(e) {

        return function(t) {

            var n = t.dispatch,
            r = t.getState;
            return function(t) {

                return function(a) {

                    return "function"  ==  typeof a ? a(n, r, e) : t(a)
                }
        }
}
}
t.__esModule = !0;
var r = n();
r.withExtraArgument = n,
t.default = r
}
