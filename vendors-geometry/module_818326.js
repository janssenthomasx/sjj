/**
 * Module: module_818326
 * Original ID: 818326
 */

(e, t) => {

    "use strict";

    function n(e) {

        const {

            ret: t
        } = e;
    if (t ? .length > 0) return t.map((e => {

        const t = e.split("::");
        return {

            code: t[0],
            message: t[1]
        }
}))
}

function o(e) {

    const {

        ret: t,
        data: o
    } = e;
if (!o  ||  !t.some((e => e.includes("SUCCESS")))) throw n(e);
return function(e) {

    return !!e.result
}(o) ? o.result : o
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.handleMtopError = n,
t.handleMtopResult = o,
t.submitAIReplaceContents = async function(e) {

    return o(await NWTK.mtop.ConstraintLayout.submitAIReplaceContents({

        data: e
    }))
},
t.queryAIReplaceContents = async function(e) {

    return o(await NWTK.mtop.ConstraintLayout.queryAIReplaceContents({

        data: e
    }))
}
}
