/**
 * Module: SplitterConstraint
 * Original ID: 198
 * Exports: SplitterConstraint
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SplitterConstraint = void 0;
var a = (s.prototype.setPosConstr = function(e, t, n) {

    void 0   == =  n  &&  (n = !0),
    e  ! ==   t  &&  (this.posConstr.has(e)  ||  this.posConstr.set(e, new Set),
    this.posConstr.get(e).add(t),
    n  &&  (this.posConstr.has(t)  ||  this.posConstr.set(t, new Set),
    this.posConstr.get(t).add(e)))
}
,
s.prototype.setRotConstr = function(e, t, n) {

    void 0   == =  n  &&  (n = !0),
    e  ! ==   t  &&  (this.rotConstr.has(e)  ||  this.rotConstr.set(e, new Set),
    this.rotConstr.get(e).add(t),
    n  &&  (this.rotConstr.has(t)  ||  this.rotConstr.set(t, new Set),
    this.rotConstr.get(t).add(e)))
}
,
s.prototype.rmPosConstr = function(e) {

    var t, n;
    this.posConstr.delete(e);
    try {

        for (var i = r(this.posConstr.values()), o = i.next(); !o.done; o = i.next())
        o.value.delete(e)
    } catch (e) {

    t = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
s.prototype.rmRotConstr = function(e) {

    var t, n;
    this.rotConstr.delete(e);
    try {

        for (var i = r(this.rotConstr.values()), o = i.next(); !o.done; o = i.next())
        o.value.delete(e)
    } catch (e) {

    t = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
s.prototype.getPos = function(e) {

    return this.posConstr.has(e) ? o(this.posConstr.get(e)) : []
}
,
s.prototype.getRot = function(e) {

    return this.rotConstr.has(e) ? o(this.rotConstr.get(e)) : []
}
,
s);
function s() {

    this.posConstr = new Map,
    this.rotConstr = new Map
}
t.SplitterConstraint = a
}
