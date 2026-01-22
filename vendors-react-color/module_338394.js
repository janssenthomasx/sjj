/**
 * Module: module_338394
 * Original ID: 338394
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.whenMapStateToPropsIsFunction = a,
t.whenMapStateToPropsIsMissing = o;
var r = n(97147);

function a(e) {

    return "function"  ==  typeof e ? (0, r.wrapMapToPropsFunc)(e, "mapStateToProps") : void 0
}

function o(e) {

    return e ? void 0 : (0, r.wrapMapToPropsConstant)((function() {

        return {
        }
}))
}
t.default = [a,
    o]
}
