/**
 * Module: module_104499
 * Original ID: 104499
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(616799);

function s(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return l(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function l(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.items = [], this.disable = !1, this.type = void 0, this.order = void 0, this.className = void 0, this.isPropertyBarLevelNode = !0, this.disableShow = !0, this._label = "", this._id = "", this.id = t.id, this.label = t.label, this.disabled = t.disabled, this.order = t.order, this.className = t.className, this.disableShow = t.disableShow, this.items = this.createItems(t.items)
    }), [{

        key: "label",
        get: function() {

            return this._label
        },
    set: function(e) {

        e  &&  (this._label = e)
    }
}, {

key: "id",
get: function() {

    return this._id
},
set: function(e) {

    e  &&  (this._id = e)
}
}, {

key: "createItems",
value: function(e) {

    var t = [];
    return e  &&  Array.isArray(e) ? (e.sort((function(e, t) {

        return e.order - t.order
    })), e.forEach((function(e) {

    var n = (0, i.CreatePropertyBarNode)(e);
    n  &&  t.push(n)
})), t) : t
}
}, {

key: "insert",
value: function(e, t) {

    var n = this;
    if (e)
    if (Array.isArray(e)) e.forEach((function(e) {

        n.insert(e, t)
    }));
else if (t  &&  this.id  ! ==   t) {

    var a = this.getItemById(t);
    a  &&  a.isPropertyBarLevelNode  &&  a.insert(e)
} else {

var r, o = s(this.items);
try {

    for (o.s(); !(r = o.n()).done;) {

        var l = r.value;
        if (l.id   == =  e.id) return void this.combine(l, e)
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
var u = e;
(0, i.IsPropertyBarType)(e.type)  &&  (u = (0, i.CreatePropertyBarNode)(e)), this.items.push(u), this.items.sort((function(e, t) {

    return e.order - t.order
}))
}
}
}, {

key: "getItemById",
value: function(e) {

    if (this.id   == =  e) return this;
    var t, n = s(this.items);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a = t.value;
            if (a.isPropertyBarLevelNode) {

                var r = a.getItemById(e);
                if (r  &&  r.id   == =  e) return r
            } else if (a.id   == =  e) return a
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "combine",
value: function(e, t) {

    var n = this;
    if (e  &&  t  &&  e.id   == =  t.id) {

        var a = t.items  ||  [];
        delete t.items, Object.assign(e, t), a.forEach((function(t) {

            var a, r = s(e.items);
            try {

                for (r.s(); !(a = r.n()).done;) {

                    var o = a.value;
                    if (o.id   == =  t.id) return void n.combine(o, t)
                }
        } catch (e) {

        r.e(e)
    } finally {

    r.f()
}
e.insert(t)
}))
}
}
}])
}()
}
