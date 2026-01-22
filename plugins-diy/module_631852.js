/**
 * Module: module_631852
 * Original ID: 631852
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    if (!t  ||  !t.json) return;
    if (!Array.isArray(t.states)  ||  !Array.isArray(t.json.states)) return;
    if (t.json.states = t.json.states.concat(t.states), delete t.newstates, !Array.isArray(t.constraints)  ||  !Array.isArray(t.json.constraints)) return;
    t.json.constraints = t.json.constraints.concat(t.constraints),
    delete t.constraints
}
}
