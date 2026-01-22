/**
 * Module: module_287232
 * Original ID: 287232
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createSubscription = function(e, t) {

    var n,
    o = a;

    function i() {

        u.onStateChange  &&  u.onStateChange()
    }

function l() {

    var a,
    l,
    u;
    n  ||  (n = t ? t.addNestedSub(i) : e.subscribe(i), a = (0, r.getBatch)(), l = null, u = null, o = {

        clear: function() {

            l = null, u = null
        },
    notify: function() {

        a((function() {

            for (var e = l; e;) e.callback(), e = e.next
        }))
},
get: function() {

    for (var e = [], t = l; t;) e.push(t), t = t.next;
    return e
},
subscribe: function(e) {

    var t = !0,
    n = u = {

        callback: e,
        next: null,
        prev: u
    };
return n.prev ? n.prev.next = n : l = n,
function() {

    t  &&  null  ! ==   l  &&  (t = !1, n.next ? n.next.prev = n.prev : u = n.prev, n.prev ? n.prev.next = n.next : l = n.next)
}
}
})
}
var u = {

    addNestedSub: function(e) {

        return l(),
        o.subscribe(e)
    },
notifyNestedSubs: function() {

    o.notify()
},
handleChangeWrapper: i,
isSubscribed: function() {

    return Boolean(n)
},
trySubscribe: l,
tryUnsubscribe: function() {

    n  &&  (n(), n = void 0, o.clear(), o = a)
},
getListeners: function() {

    return o
}
};
return u
};
var r = n(1349);
var a = {

    notify: function() {
    },
get: function() {

    return []
}
}
}
