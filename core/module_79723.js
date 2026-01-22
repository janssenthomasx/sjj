/**
 * Module: module_79723
 * Original ID: 79723
 */

function (e, t) {

    "use strict";
    var o = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.retryAsyncFunc = void 0;
const i = log.logger("RetryUtil");
t.retryAsyncFunc = (e, t = 2) => o(void 0, void 0, void 0, (function* () {

    let o;
    for (let n = 0; n < t; n++) try {

        o = yield e();
        break
    } catch (e) {

    if (!(n < t - 1)) throw e;
    i.warning(`Trying again: ${
        n + 1
    }`)
}
return o
}))
}
