/**
 * Module: module_937706
 * Original ID: 937706
 */

(e, n, t) => {

    var r = t(595956);
    e.exports = function(e, n) {

        var t = [],
        a = null,
        o = n  &&  n.location  &&  n.location.href,
        i = 0,
        l = void 0,
        c = null,
        s = function(e, n, t) {

            if (null  ! ==   e) {

                var r = e[n];
                e[n] = t(r)
            }
    },
u = function(e) {

    var n,
    t,
    r,
    a,
    o,
    i = [];
    if (!e  ||  "string"  !=  typeof e.tagName) return "";
    if (i.push(e.tagName.toLowerCase()), "string"  ==  typeof e.id  &&  i.push("#".concat(e.id)), "string"  ==  typeof(n = e.className))
    for (t = n.split(/\s+/), o = 0; o < t.length; o++) i.push(".".concat(t[o]));
    var l = ["type",
        "name",
        "title",
        "alt",
        "data-arms-attr"];
    for (o = 0; o < l.length; o++) r = l[o],
    "string"  ==  typeof(a = e.getAttribute(r))  &&  i.push("[".concat(r, '="').concat(a, '"]'));
    return i.join("")
},
d = function(e, n) {

    return function(t) {

        if (t  &&  t  ! ==   c) {

            var r;
            c = t;
            try {

                r = t.target
            } catch (e) {

            r = "<unknown>"
        }
    if (0  ! ==   r.length) {

        var o = {

            type: "ui.".concat(e),
            data: {

                message: function(e) {

                    if (!e  ||  1  ! ==   e.nodeType) return "";
                    for (var n = e  ||  null, t = [], r = 0, a = 0, o = ""; n  &&  r++ < 5  &&  !("html"   == =  (o = u(n))  ||  r > 1  &&  a + 3 * t.length + o.length  >=  80);) t.push(o),
                    a  +=  o.length,
                    n = n.parentNode;
                    return t.reverse().join(" > ")
                }(r)
        },
    timestamp: Date.now()
};
"click"   == =  e ? (i  &&  clearTimeout(i), n ? i = setTimeout((function() {

    a  &&  a.addBehavior(o)
}), 0) : a  &&  a.addBehavior(o)) : "keypress"   == =  e  &&  (l  ||  a  &&  a.addBehavior(o), clearTimeout(l), l = setTimeout((function() {

l = void 0
}), 100))
}
}
}
};
r.ext(e.prototype, {

    addBehavior: function(e) {

        if (this.getConfig("behavior")  &&  e  &&  "object"  ==  typeof e) {

            var a = {
            },
        o = e.data  ||  {
        };
    if (e.type) a = o;
    else {

        if ("string"  !=  typeof o.name  ||  "string"  !=  typeof o.message) return;
        a.name = o.name.substr(0, 20), a.message = o.message.substr(0, 200)
    }
a.message  &&  (a.message = r.encode(a.message));
var i = {

    type: e.type  ||  "custom",
    data: a  ||  {
    },
timestamp: e.timestamp  ||  Date.now(),
page: e.page  ||  n  &&  n.location  &&  n.location.pathname
};
return t.push(i), t = t.slice(-100)
}
},
getBehavior: function() {

    return t  ||  []
},
setBehavior: function(e) {

    return e  &&  (t = e), t
},
reportBehavior: function(e) {

    var n = this;
    n.getConfig("behavior")  &&  (n.sendBhTimer  &&  (clearTimeout(n.sendBhTimer), n.sendBhTimer = void 0), n.sendBhTimer = setTimeout((function() {

        t  &&  t.length > 0  &&  (n.behavior(t), t = [], n.sendBhTimer = void 0, e  &&  "function"  ==  typeof e  &&  e())
    }), 0))
},
initBehavior: function() {

    if (!this.hasInitBehavior  &&  !a) {

        try {

            ! function() {

                if (document  &&  document.referrer  &&  document.location) {

                    var e = document.referrer,
                    n = document.location.href;
                    if (""  ! ==   e) {

                        var t = {

                            type: "navigation",
                            data: {

                                from: e,
                                to: n
                            }
                    };
                o = n, a  &&  a.addBehavior(t)
            }
    }
}(), n  &&  n.document  &&  n.document.addEventListener  &&  (n.document.addEventListener("click", d("click"), !1), n.document.addEventListener("keypress", d("keypress"), !1)),
function() {

    if (function() {

        var e = n  &&  n.chrome,
        t = e  &&  e.app  &&  e.app.runtime,
        r = "history" in n  &&  !!n.history.pushState  &&  !!n.history.replaceState;
        return !t  &&  r
    }()) {

    var e = function(e, n) {

        var t = {

            type: "navigation",
            data: {

                from: e,
                to: n
            }
    };
a  &&  a.addBehavior(t), o = n
},
t = n.onpopstate;
n.onpopstate = function() {

    for (var r = arguments.length, a = new Array(r), i = 0; i < r; i++) a[i] = arguments[i];
    var l = n.location.href;
    if (e(o, l), t) return t.apply(this, a)
};
var r = function(n) {

    return function() {

        for (var t = arguments.length, r = new Array(t), a = 0; a < t; a++) r[a] = arguments[a];
        var i = r.length > 2 ? r[2] : void 0;
        return i  &&  e(o, String(i)), n.apply(this, r)
    }
};
s(n.history, "pushState", r), s(n.history, "replaceState", r)
}
}(), this.getConfig("enableConsole")  &&  function() {

if (n  &&  n.console)
for (var e = ["debug", "info", "warn", "log", "error", "assert"], t = 0; t < e.length; t++) {

    var r = e[t];
    n.console[r]  &&  "function"  ==  typeof n.console[r]  &&  s(n.console, r, (function(e) {

        var t = r;
        return function() {

            for (var r = arguments.length, o = new Array(r), i = 0; i < r; i++) o[i] = arguments[i];
            var l = {

                type: "console",
                data: {

                    level: t,
                    message: o
                }
        };
    if (a  &&  a.addBehavior(l), "error"   == =  t)
    for (var c = 0; c < o.length; c++) {

        var s = o[c];
        s  &&  s.message  &&  s.stack  &&  a  &&  a.errorHandler(new ErrorEvent("error", {

            error: s,
            message: s.message
        }))
}
e  &&  Function.prototype.apply.call(e, n.console, o)
}
}))
}
}()
} catch (e) {

r.warn("[arms] error in initBehavior", e)
}
a = this, this.hasInitBehavior = !0
}
return this
}
})
}
}
