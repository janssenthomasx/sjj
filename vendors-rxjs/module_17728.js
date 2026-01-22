/**
 * Module: module_17728
 * Original ID: 17728
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.sequenceEqual = void 0;
var r = n(371241),
i = n(257029),
o = n(267411);
t.sequenceEqual = function(e, t) {

    return void 0   == =  t  &&  (t = function(e, t) {

        return e   == =  t
    }),
r.operate((function(n, r) {

    var a = {

        buffer: [],
        complete: !1
    },
u = {

    buffer: [],
    complete: !1
},
s = function(e) {

    r.next(e), r.complete()
},
l = function(e, n) {

    var o = i.createOperatorSubscriber(r, (function(r) {

        var i = n.buffer,
        o = n.complete;
        0   == =  i.length ? o ? s(!1) : e.buffer.push(r) : !t(r, i.shift())  &&  s(!1)
    }), (function() {

    e.complete = !0;
    var t = n.complete,
    r = n.buffer;
    t  &&  s(0   == =  r.length), null  ==  o  ||  o.unsubscribe()
}));
return o
};
n.subscribe(l(a, u)), o.innerFrom(e).subscribe(l(u, a))
}))
}
}
