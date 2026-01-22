/**
 * Module: module_929750
 * Original ID: 929750
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.withTimeOut = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1e4;
    return new Promise((function(n, a) {

        setTimeout((function() {

            n({

                timeout: !0
            })
    }), window.saveTimeout  ||  t), e().then((function(e) {

    n({

        timeout: !1,
        data: e
    })
})).catch(a)
}))
}
}
