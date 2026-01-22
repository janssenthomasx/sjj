/**
 * Module: module_364510
 * Original ID: 364510
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.defaultMergeProps = o,
t.whenMergePropsIsFunction = l,
t.whenMergePropsIsOmitted = u,
t.wrapMergePropsFunc = i;
var a = r(n(564919));
r(n(18849));

function o(e, t, n) {

    return (0, a.default)({
    }, n, e, t)
}

function i(e) {

    return function(t, n) {

        n.displayName;
        var r,
        a = n.pure,
        o = n.areMergedPropsEqual,
        i = !1;
        return function(t, n, l) {

            var u = e(t, n, l);
            return i ? a  &&  o(u, r)  ||  (r = u) : (i = !0, r = u),
            r
        }
}
}

function l(e) {

    return "function"  ==  typeof e ? i(e) : void 0
}

function u(e) {

    return e ? void 0 : function() {

        return o
    }
}
t.default = [l,
    u]
}
