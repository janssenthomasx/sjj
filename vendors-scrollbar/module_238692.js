/**
 * Module: module_238692
 * Original ID: 238692
 */

(e, t, n) => {

    "use strict";
    var r = n(194243),
    a = n(436476),
    i = n(391564),
    s = {

        "click-rail": n(850300),
        "drag-scrollbar": n(5578),
        keyboard: n(437702),
        wheel: n(890562),
        touch: n(19044),
        selection: n(224097)
    },
o = n(732184);
e.exports = function(e, t) {

    e.classList.add("ps");
    var n = a.add(e, "object"   == =  r(t) ? t : {
    });
e.classList.add("ps--theme_" + n.settings.theme),
n.settings.handlers.forEach((function(t) {

    s[t](e)
})),
o(e),
i(e)
}
}
