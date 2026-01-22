/**
 * Module: module_478543
 * Original ID: 478543
 */

(e, t, n) => {

    "use strict";
    e.exports = a;
    var r = n(440754);

    function a(e, t) {

        if (!(this instanceof a)) return new a(e, t);
        this._maxEntries = Math.max(4, e  ||  9),
        this._minEntries = Math.max(2, Math.ceil(.4 * this._maxEntries)),
        t  &&  this._initFormat(t),
        this.clear()
    }

function i(e, t, n) {

    if (!n) return t.indexOf(e);
    for (var r = 0; r < t.length; r++)
    if (n(e, t[r])) return r;
    return -1
}

function s(e, t) {

    o(e, 0, e.children.length, t, e)
}

function o(e, t, n, r, a) {

    a  ||  (a = f(null)),
    a.minX = 1 / 0,
    a.minY = 1 / 0,
    a.maxX = -1 / 0,
    a.maxY = -1 / 0;
    for (var i, s = t; s < n; s++) i = e.children[s],
    d(a, e.leaf ? r(i) : i);
    return a
}

function d(e, t) {

    return e.minX = Math.min(e.minX, t.minX),
    e.minY = Math.min(e.minY, t.minY),
    e.maxX = Math.max(e.maxX, t.maxX),
    e.maxY = Math.max(e.maxY, t.maxY),
    e
}

function l(e, t) {

    return e.minX - t.minX
}

function u(e, t) {

    return e.minY - t.minY
}

function _(e) {

    return (e.maxX - e.minX) * (e.maxY - e.minY)
}

function c(e) {

    return e.maxX - e.minX + (e.maxY - e.minY)
}

function m(e, t) {

    return e.minX  <=  t.minX  &&  e.minY  <=  t.minY  &&  t.maxX  <=  e.maxX  &&  t.maxY  <=  e.maxY
}

function h(e, t) {

    return t.minX  <=  e.maxX  &&  t.minY  <=  e.maxY  &&  t.maxX  >=  e.minX  &&  t.maxY  >=  e.minY
}

function f(e) {

    return {

        children: e,
        height: 1,
        leaf: !0,
        minX: 1 / 0,
        minY: 1 / 0,
        maxX: -1 / 0,
        maxY: -1 / 0
    }
}

function p(e, t, n, a, i) {

    for (var s, o = [t, n]; o.length;)(n = o.pop()) - (t = o.pop())  <=  a  ||  (s = t + Math.ceil((n - t) / a / 2) * a, r(e, s, t, n, i), o.push(t, s, s, n))
}
a.prototype = {

    all: function() {

        return this._all(this.data, [])
    },
search: function(e) {

    var t = this.data,
    n = [],
    r = this.toBBox;
    if (!h(e, t)) return n;
    for (var a, i, s, o, d = []; t;) {

        for (a = 0, i = t.children.length; a < i; a++) s = t.children[a],
        h(e, o = t.leaf ? r(s) : s)  &&  (t.leaf ? n.push(s) : m(e, o) ? this._all(s, n) : d.push(s));
        t = d.pop()
    }
return n
},
collides: function(e) {

    var t = this.data,
    n = this.toBBox;
    if (!h(e, t)) return !1;
    for (var r, a, i, s, o = []; t;) {

        for (r = 0, a = t.children.length; r < a; r++)
        if (i = t.children[r], h(e, s = t.leaf ? n(i) : i)) {

            if (t.leaf  ||  m(e, s)) return !0;
            o.push(i)
        }
    t = o.pop()
}
return !1
},
load: function(e) {

    if (!e  ||  !e.length) return this;
    if (e.length < this._minEntries) {

        for (var t = 0, n = e.length; t < n; t++) this.insert(e[t]);
        return this
    }
var r = this._build(e.slice(), 0, e.length - 1, 0);
if (this.data.children.length)
if (this.data.height   == =  r.height) this._splitRoot(this.data, r);
else {

    if (this.data.height < r.height) {

        var a = this.data;
        this.data = r,
        r = a
    }
this._insert(r, this.data.height - r.height - 1, !0)
}
else this.data = r;
return this
},
insert: function(e) {

    return e  &&  this._insert(e, this.data.height - 1),
    this
},
clear: function() {

    return this.data = f([]),
    this
},
remove: function(e, t) {

    if (!e) return this;
    for (var n, r, a, s, o = this.data, d = this.toBBox(e), l = [], u = []; o  ||  l.length;) {

        if (o  ||  (o = l.pop(), r = l[l.length - 1], n = u.pop(), s = !0), o.leaf  &&  -1  ! ==   (a = i(e, o.children, t))) return o.children.splice(a, 1),
        l.push(o),
        this._condense(l),
        this;
        s  ||  o.leaf  ||  !m(o, d) ? r ? (n++, o = r.children[n], s = !1) : o = null : (l.push(o), u.push(n), n = 0, r = o, o = o.children[0])
    }
return this
},
toBBox: function(e) {

    return e
},
compareMinX: l,
compareMinY: u,
toJSON: function() {

    return this.data
},
fromJSON: function(e) {

    return this.data = e,
    this
},
_all: function(e, t) {

    for (var n = []; e;) e.leaf ? t.push.apply(t, e.children) : n.push.apply(n, e.children),
    e = n.pop();
    return t
},
_build: function(e, t, n, r) {

    var a,
    i = n - t + 1,
    o = this._maxEntries;
    if (i  <=  o) return s(a = f(e.slice(t, n + 1)), this.toBBox),
    a;
    r  ||  (r = Math.ceil(Math.log(i) / Math.log(o)), o = Math.ceil(i / Math.pow(o, r - 1))),
    (a = f([])).leaf = !1,
    a.height = r;
    var d,
    l,
    u,
    _,
    c = Math.ceil(i / o),
    m = c * Math.ceil(Math.sqrt(o));
    for (p(e, t, n, m, this.compareMinX), d = t; d  <=  n; d  +=  m)
    for (p(e, d, u = Math.min(d + m - 1, n), c, this.compareMinY), l = d; l  <=  u; l  +=  c) _ = Math.min(l + c - 1, u),
    a.children.push(this._build(e, l, _, r - 1));
    return s(a, this.toBBox),
    a
},
_chooseSubtree: function(e, t, n, r) {

    for (var a, i, s, o, d, l, u, c, m, h; r.push(t), !t.leaf  &&  r.length - 1  ! ==   n;) {

        for (u = c = 1 / 0, a = 0, i = t.children.length; a < i; a++) d = _(s = t.children[a]),
        m = e,
        h = s,
        (l = (Math.max(h.maxX, m.maxX) - Math.min(h.minX, m.minX)) * (Math.max(h.maxY, m.maxY) - Math.min(h.minY, m.minY)) - d) < c ? (c = l, u = d < u ? d : u, o = s) : l   == =  c  &&  d < u  &&  (u = d, o = s);
        t = o  ||  t.children[0]
    }
return t
},
_insert: function(e, t, n) {

    var r = this.toBBox,
    a = n ? e : r(e),
    i = [],
    s = this._chooseSubtree(a, this.data, t, i);
    for (s.children.push(e), d(s, a); t  >=  0  &&  i[t].children.length > this._maxEntries;) this._split(i, t),
    t--;
    this._adjustParentBBoxes(a, i, t)
},
_split: function(e, t) {

    var n = e[t],
    r = n.children.length,
    a = this._minEntries;
    this._chooseSplitAxis(n, a, r);
    var i = this._chooseSplitIndex(n, a, r),
    o = f(n.children.splice(i, n.children.length - i));
    o.height = n.height,
    o.leaf = n.leaf,
    s(n, this.toBBox),
    s(o, this.toBBox),
    t ? e[t - 1].children.push(o) : this._splitRoot(n, o)
},
_splitRoot: function(e, t) {

    this.data = f([e, t]),
    this.data.height = e.height + 1,
    this.data.leaf = !1,
    s(this.data, this.toBBox)
},
_chooseSplitIndex: function(e, t, n) {

    var r,
    a,
    i,
    s,
    d,
    l,
    u,
    c,
    m,
    h,
    f,
    p,
    y,
    M;
    for (l = u = 1 / 0, r = t; r  <=  n - t; r++) a = o(e, 0, r, this.toBBox),
    i = o(e, r, n, this.toBBox),
    m = a,
    h = i,
    f = void 0,
    p = void 0,
    y = void 0,
    M = void 0,
    f = Math.max(m.minX, h.minX),
    p = Math.max(m.minY, h.minY),
    y = Math.min(m.maxX, h.maxX),
    M = Math.min(m.maxY, h.maxY),
    s = Math.max(0, y - f) * Math.max(0, M - p),
    d = _(a) + _(i),
    s < l ? (l = s, c = r, u = d < u ? d : u) : s   == =  l  &&  d < u  &&  (u = d, c = r);
    return c
},
_chooseSplitAxis: function(e, t, n) {

    var r = e.leaf ? this.compareMinX : l,
    a = e.leaf ? this.compareMinY : u;
    this._allDistMargin(e, t, n, r) < this._allDistMargin(e, t, n, a)  &&  e.children.sort(r)
},
_allDistMargin: function(e, t, n, r) {

    e.children.sort(r);
    var a,
    i,
    s = this.toBBox,
    l = o(e, 0, t, s),
    u = o(e, n - t, n, s),
    _ = c(l) + c(u);
    for (a = t; a < n - t; a++) i = e.children[a],
    d(l, e.leaf ? s(i) : i),
    _  +=  c(l);
    for (a = n - t - 1; a  >=  t; a--) i = e.children[a],
    d(u, e.leaf ? s(i) : i),
    _  +=  c(u);
    return _
},
_adjustParentBBoxes: function(e, t, n) {

    for (var r = n; r  >=  0; r--) d(t[r], e)
},
_condense: function(e) {

    for (var t, n = e.length - 1; n  >=  0; n--) 0   == =  e[n].children.length ? n > 0 ? (t = e[n - 1].children).splice(t.indexOf(e[n]), 1) : this.clear() : s(e[n], this.toBBox)
},
_initFormat: function(e) {

    var t = ["return a",
        " - b",
        ";
        "];
    this.compareMinX = new Function("a", "b", t.join(e[0])),
    this.compareMinY = new Function("a", "b", t.join(e[1])),
    this.toBBox = new Function("a", "return {
        minX: a" + e[0] + ", minY: a" + e[1] + ", maxX: a" + e[2] + ", maxY: a" + e[3] + "
    };
")
}
}
}
