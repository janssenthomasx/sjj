/**
 * Module: module_799771
 * Original ID: 799771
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
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.default = void 0;
var r = n();
r.withExtraArgument = n;
t.default = r
}
