/**
 * Module: SlabUtil
 * Original ID: 17683
 * Exports: SlabUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabUtil = void 0,
t.SlabUtil = {

    getUnclosedPath: e => !Array.isArray(e)  ||  e.length < 3 ? e : e[0]   == =  e[e.length - 1] ? e.slice(0, -1) : e
}
}
