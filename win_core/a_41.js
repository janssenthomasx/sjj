/**
 * Module: a
 * Original ID: 51
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
t = n(3);
var r,
i = n(84),
a = (r = i.a,
t.a(a, r),
a.prototype.schedule = function(e, t, n) {

    return void 0   == =  t  &&  (t = 0),
    a.delegate  &&  a.delegate  ! ==   this ? a.delegate.schedule(e, t, n) : r.prototype.schedule.call(this, e, t, n)
}
,
a.prototype.flush = function(e) {

    var t, n = this.actions;
    if (this.active)
    n.push(e);
    else {

        this.active = !0;
        do {

            if (t = e.execute(e.state, e.delay))
            break
        } while (e = n.shift());
    if (this.active = !1,
    t) {

        for (; e = n.shift(); )
        e.unsubscribe();
        throw t
    }
}
}
,
a);
function a(e, t) {

    void 0   == =  t  &&  (t = i.a.now);
    var n = r.call(this, e, (function() {

        return a.delegate  &&  a.delegate  ! ==   n ? a.delegate.now() : t()
    }
))  ||  this;
return n.actions = [],
n.active = !1,
n.scheduled = void 0,
n
}
}
