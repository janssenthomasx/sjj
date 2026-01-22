/**
 * Module: PromiseWrapper
 * Original ID: 787356
 * Exports: PromiseWrapper
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PromiseWrapper = void 0,
t.registerPromiseWrapperHandle = function(e) {

    function t(e) {

        "undefined"  !=  typeof console  &&  "error" in console  &&  console.error("Worker caught an error:", e)
    }

function a(e, a, n, r) {

    n ? (t(n), self.postMessage([a, n])) : self.postMessage([a, null, r])
}

function n(e, t, n, o) {

    var i,
    l = function(e, t) {

        try {

            return {

                res: e(t)
            }
    } catch (e) {

    return {

        err: e
    }
}
}(t, o);
l.err ? a(0, n, l.err) : !(i = l.res)  ||  "object"  ! ==   (0, r.default)(i)  &&  "function"  !=  typeof i  ||  "function"  !=  typeof i.then ? a(0, n, null, l.res) : l.res.then((function(e) {

    a(0, n, null, e)
}), (function(e) {

a(0, n, e)
}))
}
self.addEventListener("message", (function(r) {

    var o = r.data;
    if (Array.isArray(o)  &&  2   == =  o.length) {

        var i = o[0],
        l = o[1];
        "function"  !=  typeof e ? a(0, i, new Error("No callback function is registered in worker thread. Call register() to register a callback.")) : n(0, e, i, l)
    } else t(new Error("Invalid incomming message format. Correct format is [messageId, message]. " + o))
}))
};
var r = n(a(194243)),
o = n(a(684190)),
i = n(a(999944)),
l = 0;
t.PromiseWrapper = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._worker = t, this._callbacks = {
        }, this._worker.addEventListener("message", this._onMessage.bind(this))
}), [{

    key: "postMessage",
    value: function(e) {

        var t = l++,
        a = [t, e];
        return new Promise(function(e, n) {

            this._callbacks[t] = function(t, a) {

                if (t) return n(new Error(t.message  ||  t));
                e(a)
            }, this._worker.postMessage(a)
    }.bind(this))
}
}, {

key: "_onMessage",
value: function(e) {

    var t = e.data;
    if (Array.isArray(t)  &&  !(t.length < 2)) {

        var a = t[0],
        n = t[1],
        r = t[2],
        o = this._callbacks[a];
        o  &&  (delete this._callbacks[a], o(n, r))
    }
}
}])
}()
}
