/**
 * Module: module_948284
 * Original ID: 948284
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.call = u,
t.default = void 0,
t.note = i,
t.noteOnce = s,
t.preMessage = void 0,
t.resetWarned = l,
t.warning = o,
t.warningOnce = c;
var n = {
},
r = [],
a = t.preMessage = function(e) {

    r.push(e)
};

function o(e, t) {
}

function i(e, t) {
}

function l() {

    n = {
    }
}

function u(e, t, r) {

    t  ||  n[r]  ||  (e(!1, r), n[r] = !0)
}

function c(e, t) {

    u(o, e, t)
}

function s(e, t) {

    u(i, e, t)
}
c.preMessage = a,
c.resetWarned = l,
c.noteOnce = s;
t.default = c
}
