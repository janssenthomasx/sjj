/**
 * Module: module_622599
 * Original ID: 622599
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.handleQueryDomProcess = function(e, t) {

    var n = 0;
    return new Promise((function(i, o) {

        var a = function(o) {

            if (n  ||  (n = o), e) {

                var r = document.querySelector(e);
                if (o - n  >=  1e4) i(r);
                else {

                    var s = null  ==  r ? void 0 : r.getBoundingClientRect();
                    if (r  &&  null  !=  s  &&  s.width) {

                        var l = null;
                        l = setTimeout((function() {

                            i(r), clearTimeout(l)
                        }), t  ||  0)
                } else window.requestIdleCallback(a)
        }
}
};
window.requestIdleCallback(a)
}))
}
}
