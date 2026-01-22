/**
 * Module: FrameCCBar
 * Original ID: 295
 * Exports: FrameCCBar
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
t.FrameCCBar = void 0;
var a = (s.prototype.addFrameSerial = function(e) {

    var t = this
    , n = new Map;
    e.forEach((function(e) {

        var i, a;
        if (e.frameId)
        if (void 0   == =  n.get(e.frameId))
        try {

            for (var s = r(t.frames), l = s.next(); !l.done; l = s.next()) {

                var h = l.value;
                h.id   == =  e.frameId ? (e.frameSerial = h.serial.text,
                n.set(e.frameId, h.serial.text)) : o(h.sashManager.allSashes, h.sashManager.thefts).forEach((function(t) {

                    t.id   == =  e.frameId  &&  (e.frameSerial = t.topFrame.serial.text,
                    n.set(e.frameId, t.topFrame.serial.text))
                }
        ))
    }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (a = s.return)  &&  a.call(s)
} finally {

if (i)
throw i.error
}
}
else
e.frameSerial = n.get(e.frameId)
}
))
}
,
s);
function s(e) {

    this.frames = e
}
t.FrameCCBar = a
}
