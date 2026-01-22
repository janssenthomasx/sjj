/**
 * Module: module_310146
 * Original ID: 310146
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.checkModels = function(e) {

    Object.keys(e).forEach((function(n) {

        var t = e[n];
        if (t.effects  &&  !(0, a.default)(t.effects)) throw new Error("Model(".concat(n, "): Defining effects as objects has been detected, please use `{

            effects: () => ({

                effectName: () => {
                }
        })
}` instead. \n\n\n Visit https://github.com/ice-lab/icestore/blob/master/docs/upgrade-guidelines.md#define-model-effects to learn about how to upgrade."));
if (t.actions) throw new Error("Model(".concat(n, "): The actions field has been detected, please use `reducers` and `effects` instead. Visit https://github.com/ice-lab/icestore/blob/master/docs/upgrade-guidelines.md#define-model-actions to learn about how to upgrade."))
}))
};
var a = r(t(883968))
}
