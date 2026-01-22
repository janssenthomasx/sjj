/**
 * Module: Url
 * Original ID: 91586
 * Exports: Url
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Url = void 0;
const o = {

    addParams: (e, t) => NWTK.url.addParams(e, t),
    getCNameURL: (e, t) => NWTK.cdn.getCNameUrl(e, t),
    isDataUrl: e => e  &&  e.startsWith("data:")
};
t.Url = o
}
