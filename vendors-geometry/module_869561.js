/**
 * Module: module_869561
 * Original ID: 869561
 */

(e, t, n) => {

    var o = n(555215),
    r = n(382490),
    a = n(942674),
    i = n(739465),
    s = n(118926),
    c = function(e, t, n, o) {

        this.nextObjsFunc = t,
        this.objToVertex2dFunc = n,
        this.objToIdFunc = o,
        this.normal = e,
        this.validEdges = new Set,
        this.invalidEdges = new Set,
        this.connectsMap = new Map,
        this.root = void 0,
        this.outNode = void 0,
        this.sourceLines = []
    };
c.prototype.search = function(e) {

    function t(e) {

        if (e) return {

            objLoop: e.map((function(e) {

                return e.data
            })),
        vertex2dLoop: e.map((function(e) {

            return e.vertex2d
        }))
}
}
var n = this._search(e, !0),
o = this._search(e, !1),
a = t(n),
i = t(o),
c = [];
if (a  &&  !i) c.push(a.objLoop);
else if (!a  &&  i) c.push(i.objLoop);
else if (a  &&  i) {

    var l = s.getArea(a.vertex2dLoop),
    d = s.getArea(i.vertex2dLoop);
    if (r.larger(l, 0)  &&  r.smaller(d, 0)  ||  r.smaller(l, 0)  &&  r.larger(d, 0)) c.push(a.objLoop),
    c.push(i.objLoop);
    else {

        var u = Math.abs(l),
        h = Math.abs(d);
        r.smallerOrEqual(u, h) ? c.push(a.objLoop) : c.push(i.objLoop)
    }
}
return c
},
c.prototype._addNodeChild = function(e, t) {

    var n = this.objToVertex2dFunc(t),
    o = e.addChild(t);
    return o.vertex2d = n,
    o
},
c.prototype._initSegmentNodes = function(e) {

    this.sourceLines = [],
    this.root = new o(e[0], null),
    this.root.vertex2d = this.objToVertex2dFunc(this.root.data),
    this.root.processed = !0;
    for (var t = this.root, n = 1; n < e.length; n++) {

        var r = this._addNodeChild(t, e[n]);
        r.processed = !0,
        this.sourceLines.push(new THREE.Line3(t.vertex2d, r.vertex2d)),
        this._addValidEdge(t.data, r.data),
        t = r
    }
this.outNode = t
},
c.prototype._search = function(e, t) {

    this.invalidEdges.clear(),
    this.validEdges.clear(),
    this._initSegmentNodes(e);
    for (var n = this.outNode, o = void 0; n;) {

        if (n.processed = !0, n.data   == =  this.root.data) {

            this._addValidEdge(n.parent.data, n.data),
            o = n,
            n = void 0;
            break
        }
    if (this._isQualifiedNode(n)) {

        var r = this.connectsMap.get(n.data);
        r  ||  (r = this.nextObjsFunc(n.data), this.connectsMap.set(n.data, r));
        var a = [];
        if (r.forEach(function(e) {

            e  ! ==   n.parent.data  &&  (this._isValidEdge(e, n.data)  ||  this._isInvalidEdge(n.data, e)  ||  a.push(e))
        }.bind(this)), a.length  <=  0) {

        s = void 0;
        (i = this._removeMinimumBranch(n))  &&  (s = this._searchNearestNoneProcessedNode(i, !0, t)),
        n = s
    } else(a = this._sortNextConnections(n, a)).forEach(function(e) {

    this._addNodeChild(n, e)
}.bind(this)),
this._addValidEdge(n.parent.data, n.data),
n = t ? n.children[0] : n.children[n.children.length - 1]
} else {

var i,
s = void 0;
(i = this._removeMinimumBranch(n))  &&  (s = this._searchNearestNoneProcessedNode(i, !0, t)),
n = s
}
}
if (o) {

    var c = o.getAncestorChain(!0);
    return c = c.reverse()
}
},
c.prototype._isQualifiedNode = function(e) {

    return !e.searchAncestor(!1, (function(t) {

        return t.data   == =  e.data
    }))  &&  !this._hasIntersectionWithSourceLines(e)
},
c.prototype._hasIntersectionWithSourceLines = function(e) {

    if (e   == =  this.outNode  ||  e.parent   == =  this.outNode) return !1;
    var t = e.parent.vertex2d,
    n = e.vertex2d,
    o = new THREE.Line3(t, n);
    return this.sourceLines.some((function(e) {

        var i = a.isLeft2D(e.start, e.end, t) * a.isLeft2D(e.start, e.end, n);
        return !r.larger(i, 0)  &&  !!a.getIntersection(e, o, !0, !0)
    }))
},
c.prototype._removeMinimumBranch = function(e) {

    for (var t = e.getAncestorChain(!0, function(e) {

        return e.children.length  <=  1  &&  e  ! ==   this.outNode
    }.bind(this)), n = 0; n < t.length - 1; n++) {

    var o = t[n + 1],
    r = t[n];
    this._removeValidEdge(o.data, r.data),
    this._addInvalidEdge(o.data, r.data)
}
var a = t[t.length - 1],
i = a.parent;
return i  &&  (this._removeValidEdge(i.data, a.data), this._addInvalidEdge(i.data, a.data), i.removeChild(a)),
i
},
c.prototype._searchNearestNoneProcessedNode = function(e, t, n) {

    for (var o, r = t ? e : e.parent; r;) {

        if (n)
        for (var a = 0; a < r.children.length; a++) {

            if (!(i = r.children[a]).processed) {

                o = i;
                break
            }
    } else
for (a = r.children.length - 1; a  >=  0; a--) {

    var i;
    if (!(i = r.children[a]).processed) {

        o = i;
        break
    }
}
if (o) break;
r = r.parent
}
return o
},
c.prototype._sortNextConnections = function(e, t) {

    var n = e.parent.vertex2d,
    o = e.vertex2d,
    r = o.clone().sub(n).normalize(),
    a = t.map(function(e) {

        var t = this.objToVertex2dFunc(e).sub(o);
        return t.data = e, t
    }.bind(this));
return (a = i.sortLeftToRight(a, r, this.normal)).map((function(e) {

    return e.data
}))
},
c.prototype._addValidEdge = function(e, t) {

    var n = this._getEdgeText(e, t);
    this.validEdges.add(n)
},
c.prototype._isValidEdge = function(e, t) {

    var n = this._getEdgeText(e, t);
    return this.validEdges.has(n)
},
c.prototype._removeValidEdge = function(e, t) {

    var n = this._getEdgeText(e, t);
    this.validEdges.delete(n)
},
c.prototype._addInvalidEdge = function(e, t) {

    var n = this._getEdgeText(e, t);
    this.invalidEdges.add(n)
},
c.prototype._isInvalidEdge = function(e, t) {

    var n = this._getEdgeText(e, t);
    return this.invalidEdges.has(n)
},
c.prototype._getEdgeText = function(e, t) {

    return this.objToIdFunc(e) + ", " + this.objToIdFunc(t)
},
e.exports = c
}
