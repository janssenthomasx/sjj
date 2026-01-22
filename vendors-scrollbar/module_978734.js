/**
 * Module: module_978734
 * Original ID: 978734
 * Dependencies: y, width, height
 */

function(e, t, n) {

    var r,
    a,
    i,
    s = n(194243);
    a = [],
    void 0   == =  (i = "function"  ==  typeof(r = function() {

        return function() {

            function e(t) {

                var n, r;
                if (this.x = t.x, this.y = t.y, this.width = t.width, this.height = t.height, this.maxElements = t.maxElements, null  ==  this.width  ||  null  ==  this.height) throw new Error("Missing quadtree dimensions.");
                if (null  ==  this.x  &&  (this.x = 0), null  ==  this.y  &&  (this.y = 0), null  ==  this.maxElements  &&  (this.maxElements = 1), this.contents = [], this.oversized = [], this.size = 0, this.width < 1  ||  this.height < 1) throw new Error("Dimensions must be positive integers.");
                if (!Number.isInteger(this.x)  ||  !Number.isInteger(this.y)) throw new Error("Coordinates must be integers");
                if (this.maxElements < 1) throw new Error("The maximum number of elements before a split must be a positive integer.");
                for (n in r = this, this.children = {

                    NW: {

                        create: function() {

                            return new e({

                                x: r.x,
                                y: r.y,
                                width: Math.max(Math.floor(r.width / 2), 1),
                                height: Math.max(Math.floor(r.height / 2), 1),
                                maxElements: r.maxElements
                            })
                    },
                tree: null
            },
        NE: {

            create: function() {

                return new e({

                    x: r.x + Math.max(Math.floor(r.width / 2), 1),
                    y: r.y,
                    width: Math.ceil(r.width / 2),
                    height: Math.max(Math.floor(r.height / 2), 1),
                    maxElements: r.maxElements
                })
        },
    tree: null
},
SW: {

    create: function() {

        return new e({

            x: r.x,
            y: r.y + Math.max(Math.floor(r.height / 2), 1),
            width: Math.max(Math.floor(r.width / 2), 1),
            height: Math.ceil(r.height / 2),
            maxElements: r.maxElements
        })
},
tree: null
},
SE: {

    create: function() {

        return new e({

            x: r.x + Math.max(Math.floor(r.width / 2), 1),
            y: r.y + Math.max(Math.floor(r.height / 2), 1),
            width: Math.ceil(r.width / 2),
            height: Math.ceil(r.height / 2),
            maxElements: r.maxElements
        })
},
tree: null
}
}, this.children) this.children[n].get = function() {

return null  !=  this.tree  ||  (this.tree = this.create()), this.tree
}
}
var t, n, r, a, i, o, d, l;
return a = function(e) {

    var t, n;
    return {

        x: Math.floor((null  !=  (t = e.width) ? t : 1) / 2) + e.x,
        y: Math.floor((null  !=  (n = e.height) ? n : 1) / 2) + e.y
    }
}, t = function(e, t) {

var n, r, a, i;
return !(e.x  >=  t.x + (null  !=  (n = t.width) ? n : 1)  ||  e.x + (null  !=  (r = e.width) ? r : 1)  <=  t.x  ||  e.y  >=  t.y + (null  !=  (a = t.height) ? a : 1)  ||  e.y + (null  !=  (i = e.height) ? i : 1)  <=  t.y)
}, n = function(e, t) {

var n;
return n = a(t), e.x < n.x ? e.y < n.y ? "NW" : "SW" : e.y < n.y ? "NE" : "SE"
}, l = function(e) {

if ("object"  !=  s(e)) throw new Error("Element must be an Object.");
if (null  ==  e.x  ||  null  ==  e.y) throw new Error("Coordinates properties are missing.");
if ((null  !=  e ? e.width : void 0) < 0  ||  (null  !=  e ? e.height : void 0) < 0) throw new Error("Width and height must be positive integers.")
}, o = function(e) {

var t, n, r, a;
return n = Math.max(Math.floor(e.width / 2), 1), r = Math.ceil(e.width / 2), a = Math.max(Math.floor(e.height / 2), 1), t = Math.ceil(e.height / 2), {

    NW: {

        x: e.x,
        y: e.y,
        width: n,
        height: a
    },
NE: {

    x: e.x + n,
    y: e.y,
    width: r,
    height: a
},
SW: {

    x: e.x,
    y: e.y + a,
    width: n,
    height: t
},
SE: {

    x: e.x + n,
    y: e.y + a,
    width: r,
    height: t
}
}
}, r = function(e, n) {

var r, a, i, s;
for (a in s = [], i = o(n)) r = i[a], t(e, r)  &&  s.push(a);
return s
}, i = function(e, t) {

var n;
return (n = function(n) {

    return e["_" + n] = e[n], Object.defineProperty(e, n, {

        set: function(e) {

            return t.remove(this, !0), this["_" + n] = e, t.push(this)
        },
    get: function() {

        return this["_" + n]
    },
configurable: !0
})
})("x"), n("y"), n("width"), n("height")
}, d = function(e) {

var t;
return (t = function(t) {

    if (null  !=  e["_" + t]) return delete e[t], e[t] = e["_" + t], delete e["_" + t]
})("x"), t("y"), t("width"), t("height")
}, e.prototype.clear = function() {

var e, t;
for (e in this.contents = [], this.oversized = [], this.size = 0, t = [], this.children) t.push(this.children[e].tree = null);
return t
}, e.prototype.push = function(e, t) {

return this.pushAll([e], t)
}, e.prototype.pushAll = function(e, t) {

var n, a, s, o, d, u, _, c, m, h, f, p, y, M, L, g, Y, v, b, w;
for (f = 0, M = e.length; f < M; f++) h = e[f], l(h), t  &&  i(h, this);
for (_ = [{

        tree: this,
        elements: e
    }]; _.length > 0;) {

for (w = (Y = _.shift()).tree, c = {

    NW: null,
    NE: null,
    SW: null,
    SE: null
}, p = 0, L = (u = Y.elements).length; p < L; p++)
if (d = u[p], w.size++, 1  ! ==   (m = r(d, w)).length  ||  1   == =  w.width  ||  1   == =  w.height) w.oversized.push(d);
else if (w.size - w.oversized.length  <=  w.maxElements) w.contents.push(d);
else {

    for (o = m[0], b = w.children[o], null  ==  c[o]  &&  (c[o] = {

        tree: b.get(),
        elements: []
    }), c[o].elements.push(d), y = 0, g = (v = w.contents).length; y < g; y++) a = v[y], null  ==  c[s = r(a, w)[0]]  &&  (c[s] = {

    tree: w.children[s].get(),
    elements: []
}), c[s].elements.push(a);
w.contents = []
}
for (o in c) null  !=  (n = c[o])  &&  _.push(n)
}
return this
}, e.prototype.remove = function(e, t) {

var r, a;
return l(e), (r = this.oversized.indexOf(e)) > -1 ? (this.oversized.splice(r, 1), this.size--, t  ||  d(e), !0) : (r = this.contents.indexOf(e)) > -1 ? (this.contents.splice(r, 1), this.size--, t  ||  d(e), !0) : !(null  ==  (a = this.children[n(e, this)]).tree  ||  !a.tree.remove(e, t)  ||  (this.size--, 0   == =  a.tree.size  &&  (a.tree = null), 0))
}, e.prototype.colliding = function(e, n) {

var a, i, s, o, d, u, _, c, m, h, f, p, y, M;
for (null  ==  n  &&  (n = t), l(e), d = [], s = [this]; s.length > 0;) {

    for (u = 0, m = (p = (M = s.shift()).oversized).length; u < m; u++)(i = p[u])  ! ==   e  &&  n(e, i)  &&  d.push(i);
    for (_ = 0, h = (y = M.contents).length; _ < h; _++)(i = y[_])  ! ==   e  &&  n(e, i)  &&  d.push(i);
    for (0   == =  (o = r(e, M)).length  &&  (o = [], e.x  >=  M.x + M.width  &&  o.push("NE"), e.y  >=  M.y + M.height  &&  o.push("SW"), o.length > 0  &&  (1   == =  o.length ? o.push("SE") : o = ["SE"])), c = 0, f = o.length; c < f; c++) a = o[c], null  !=  M.children[a].tree  &&  s.push(M.children[a].tree)
}
return d
}, e.prototype.onCollision = function(e, n, a) {

var i, s, o, d, u, _, c, m, h, f, p, y, M;
for (null  ==  a  &&  (a = t), l(e), o = [this]; o.length > 0;) {

    for (u = 0, m = (p = (M = o.shift()).oversized).length; u < m; u++)(s = p[u])  ! ==   e  &&  a(e, s)  &&  n(s);
    for (_ = 0, h = (y = M.contents).length; _ < h; _++)(s = y[_])  ! ==   e  &&  a(e, s)  &&  n(s);
    for (0   == =  (d = r(e, M)).length  &&  (d = [], e.x  >=  M.x + M.width  &&  d.push("NE"), e.y  >=  M.y + M.height  &&  d.push("SW"), d.length > 0  &&  (1   == =  d.length ? d.push("SE") : d = ["SE"])), c = 0, f = d.length; c < f; c++) i = d[c], null  !=  M.children[i].tree  &&  o.push(M.children[i].tree)
}
return null
}, e.prototype.get = function(e) {

return this.where(e)
}, e.prototype.where = function(e) {

var t, r, a, i, o, d, u, _, c, m, h, f, p;
if ("object"  ==  s(e)  &&  (null  ==  e.x  ||  null  ==  e.y)) return this.find((function(t) {

    var n, r;
    for (r in n = !0, e) e[r]  ! ==   t[r]  &&  (n = !1);
    return n
}));
for (l(e), i = [], a = [this]; a.length > 0;) {

    for (o = 0, _ = (m = (p = a.shift()).oversized).length; o < _; o++) {

        for (u in r = m[o], t = !0, e) e[u]  ! ==   r[u]  &&  (t = !1);
        t  &&  i.push(r)
    }
for (d = 0, c = (h = p.contents).length; d < c; d++) {

    for (u in r = h[d], t = !0, e) e[u]  ! ==   r[u]  &&  (t = !1);
    t  &&  i.push(r)
}
null  !=  (f = p.children[n(e, p)]).tree  &&  a.push(f.tree)
}
return i
}, e.prototype.each = function(e) {

var t, n, r, a, i, s, o, d, l, u;
for (n = [this]; n.length > 0;) {

    for (a = 0, s = (d = (u = n.shift()).oversized).length; a < s; a++) r = d[a], "function"  ==  typeof e  &&  e(r);
    for (i = 0, o = (l = u.contents).length; i < o; i++) r = l[i], "function"  ==  typeof e  &&  e(r);
    for (t in u.children) null  !=  u.children[t].tree  &&  n.push(u.children[t].tree)
}
return this
}, e.prototype.find = function(e) {

var t, n, r, a, i, s, o, d, l, u, _;
for (n = [this], a = []; n.length > 0;) {

    for (i = 0, o = (l = (_ = n.shift()).oversized).length; i < o; i++) r = l[i], ("function"  ==  typeof e ? e(r) : void 0)  &&  a.push(r);
    for (s = 0, d = (u = _.contents).length; s < d; s++) r = u[s], ("function"  ==  typeof e ? e(r) : void 0)  &&  a.push(r);
    for (t in _.children) null  !=  _.children[t].tree  &&  n.push(_.children[t].tree)
}
return a
}, e.prototype.filter = function(t) {

var n;
return (n = function(r) {

    var a, i, s, o, d, l, u, _, c, m, h;
    for (a in (i = new e({

        x: r.x,
        y: r.y,
        width: r.width,
        height: r.height,
        maxElements: r.maxElements
    })).size = 0, r.children) null  !=  r.children[a].tree  &&  (i.children[a].tree = n(r.children[a].tree), i.size  +=  null  !=  (_ = null  !=  (c = i.children[a].tree) ? c.size : void 0) ? _ : 0);
for (o = 0, l = (m = r.oversized).length; o < l; o++) s = m[o], (null  ==  t  ||  ("function"  ==  typeof t ? t(s) : void 0))  &&  i.oversized.push(s);
for (d = 0, u = (h = r.contents).length; d < u; d++) s = h[d], (null  ==  t  ||  ("function"  ==  typeof t ? t(s) : void 0))  &&  i.contents.push(s);
return i.size  +=  i.oversized.length + i.contents.length, 0   == =  i.size ? null : i
})(this)
}, e.prototype.reject = function(e) {

return this.filter((function(t) {

    return !("function"  ==  typeof e ? e(t) : void 0)
}))
}, e.prototype.visit = function(e) {

var t, n, r;
for (n = [this]; n.length > 0;)
for (t in r = n.shift(), e.bind(r)(), r.children) null  !=  r.children[t].tree  &&  n.push(r.children[t].tree);
return this
}, e.prototype.pretty = function() {

var e, t, n, r, a, i, s;
for (i = "", n = function(e) {

    var t, n, r;
    for (r = "", t = n = e; n  <=  0 ? t < 0 : t > 0; n  <=  0 ? ++t : --t) r  +=  " ";
    return r
}, t = [{

    label: "ROOT",
    tree: this,
    level: 0
}]; t.length > 0;) {

for (e in i  +=  (r = n((s = t.shift()).level)) + "| " + s.label + "\n" + r + "| ------------\n", s.tree.oversized.length > 0  &&  (i  +=  r + "| * Oversized elements *\n" + r + "| " + s.tree.oversized + "\n"), s.tree.contents.length > 0  &&  (i  +=  r + "| * Leaf content *\n" + r + "| " + s.tree.contents + "\n"), a = !1, s.tree.children) null  !=  s.tree.children[e].tree  &&  (a = !0, t.unshift({

    label: e,
    tree: s.tree.children[e].tree,
    level: s.level + 1
}));
a  &&  (i  +=  r + "└──┐\n")
}
return i
}, e
}()
}) ? r.apply(t, a) : r)  ||  (e.exports = i)
}
