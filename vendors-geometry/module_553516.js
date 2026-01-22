/**
 * Module: module_553516
 * Original ID: 553516
 */

(e, t, n) => {

    var o = n(382192),
    r = function(e, t, n) {

        this.obj = e,
        this.left = null,
        this.right = null,
        this.parent = n,
        this.dimension = t
    },
a = function(e, t, n) {

    this.distanceFunc = t,
    this.dimensions = n,
    Array.isArray(e) ? this.root = this._buildTree(e, 0, null, 0, e.length - 1) : this._loadTree(e)
};
a.prototype._buildTree = function(e, t, n, o, i) {

    if (e.length  <=  0  ||  o > i) return null;
    var s = this.dimensions,
    c = t % s.length;
    if (o   == =  i) return new r(e[o], c, n);
    var l = a._quickSelectMedian(e, (function(e, t) {

        var n = e[s[c]],
        o = t[s[c]];
        return n > o ? 1 : n < o ? -1 : 0
    }), o, i),
d = new r(e[l], c, n);
return d.left = this._buildTree(e, t + 1, d, o, l - 1),
d.right = this._buildTree(e, t + 1, d, l + 1, i),
d
},
a.prototype._loadTree = function(e) {

    this.root = e,
    function e(t) {

        t.left  &&  (t.left.parent = t, e(t.left)),
        t.right  &&  (t.right.parent = t, e(t.right))
    }(this.root)
},
a.prototype.toJSON = function(e) {

    e  ||  (e = this.root);
    var t = new r(e.obj, e.dimension, null);
    return e.left  &&  (t.left = this.toJSON(e.left)),
    e.right  &&  (t.right = this.toJSON(e.right)),
    t
},
a.prototype._innerSearch = function(e, t, n) {

    if (!t) return n;
    var o = this.dimensions[t.dimension];
    return e[o] < t.obj[o] ? this._innerSearch(e, t.left, t) : this._innerSearch(e, t.right, t)
},
a.prototype.insert = function(e) {

    var t = this._innerSearch(e, this.root, null);
    if (null  ! ==   t) {

        var n = this.dimensions,
        o = new r(e, (t.dimension + 1) % n.length, t),
        a = n[t.dimension];
        e[a] < t.obj[a] ? t.left = o : t.right = o
    } else this.root = new r(e, 0, null)
},
a.prototype._nodeSearch = function(e, t) {

    if (null   == =  t) return null;
    if (t.obj   == =  e) return t;
    var n = this.dimensions[t.dimension];
    return e[n] < t.obj[n] ? this._nodeSearch(e, t.left) : this._nodeSearch(e, t.right)
},
a.prototype._removeNode = function(e) {

    var t,
    n,
    o,
    r = this.dimensions;

    function a(e, t) {

        if (null   == =  e) return null;
        var n = r[t];
        if (e.dimension   == =  t) return null  ! ==   e.left ? a(e.left, t) : e;
        var o = e.obj[n],
        i = a(e.left, t),
        s = a(e.right, t),
        c = e;
        return null  ! ==   i  &&  i.obj[n] < o  &&  (c = i),
        null  ! ==   s  &&  s.obj[n] < c.obj[n]  &&  (c = s),
        c
    }
if (null   == =  e.left  &&  null   == =  e.right) return null   == =  e.parent ? void(this.root = null) : (o = r[e.parent.dimension], void(e.obj[o] < e.parent.obj[o] ? e.parent.left = null : e.parent.right = null));
null  ! ==   e.right ? (n = (t = a(e.right, e.dimension)).obj, this._removeNode(t), e.obj = n) : (n = (t = a(e.left, e.dimension)).obj, this._removeNode(t), e.right = e.left, e.left = null, e.obj = n)
},
a.prototype.remove = function(e) {

    var t = this._nodeSearch(e, this.root);
    t  &&  this._removeNode(t)
},
a.prototype.nearest = function(e, t, n) {

    var r = this.dimensions,
    a = this.distanceFunc,
    s = new o((function(e) {

        return -e[1]
    }));

function c(e, n) {

    s.push([e, n]),
    s.size() > t  &&  s.pop()
}
if (n)
for (i = 0; i < t; i  +=  1) s.push([null, n]);
for (this.root  &&  function n(o) {

    for (var i = r[o.dimension], l = {
    }, d = 0; d < r.length; d  +=  1) d   == =  o.dimension ? l[r[d]] = e[r[d]] : l[r[d]] = o.obj[r[d]];
var u, h, f = a(l, o.obj),
g = a(e, o.obj);
null  ! ==   o.right  ||  null  ! ==   o.left ? (n(u = null   == =  o.right ? o.left : null   == =  o.left ? o.right : e[i] < o.obj[i] ? o.left : o.right), (s.size() < t  ||  g < s.peek()[1])  &&  c(o, g), (s.size() < t  ||  Math.abs(f) < s.peek()[1])  &&  null  ! ==   (h = u   == =  o.left ? o.right : o.left)  &&  n(h)) : (s.size() < t  ||  g < s.peek()[1])  &&  c(o, g)
}(this.root), result = [], i = 0; i < Math.min(t, s.content.length); i  +=  1) s.content[i][0]  &&  result.push([s.content[i][0].obj, s.content[i][1]]);
return result
},
a.prototype.balanceFactor = function() {

    return function e(t) {

        return null   == =  t ? 0 : Math.max(e(t.left), e(t.right)) + 1
    }(this.root) / (Math.log(function e(t) {

    return null   == =  t ? 0 : e(t.left) + e(t.right) + 1
}(this.root)) / Math.log(2))
},
a._quickSelectMedian = function(e, t, n, o) {

    for (var r = Math.floor((n + o) / 2), a = n, i = o; a < i;) {

        for (var s = a, c = i, l = e[Math.floor((s + c) / 2)]; s < c;)
        if (t(e[s], l) > -1) {

            var d = e[c];
            e[c] = e[s],
            e[s] = d,
            c--
        } else s++;
    t(e[s], l) > 0  &&  s--,
    r  <=  s ? i = s : a = s + 1
}
return r
},
e.exports = a
}
