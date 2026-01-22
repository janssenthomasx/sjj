/**
 * Module: module_15377
 * Original ID: 15377
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.whenMapDispatchToPropsIsFunction = l,
t.whenMapDispatchToPropsIsMissing = u,
t.whenMapDispatchToPropsIsObject = c;
var a = r(n(194243)),
o = r(n(761477)),
i = n(97147);

function l(e) {

    return "function"  ==  typeof e ? (0, i.wrapMapToPropsFunc)(e, "mapDispatchToProps") : void 0
}

function u(e) {

    return e ? void 0 : (0, i.wrapMapToPropsConstant)((function(e) {

        return {

            dispatch: e
        }
}))
}

function c(e) {

    return e  &&  "object"   == =  (0, a.default)(e) ? (0, i.wrapMapToPropsConstant)((function(t) {

        return (0, o.default)(e, t)
    })) : void 0
}
t.default = [l,
    u,
    c]
}
