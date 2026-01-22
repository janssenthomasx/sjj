/**
 * Module: module_347483
 * Original ID: 347483
 */

(A, t, e) => {

    "use strict";
    var r = e(194243),
    n = e(959882);
    A.exports = g;
    var i = "\0",
    o = "\0",
    a = "";

    function g(A) {

        this._isDirected = !n.has(A, "directed")  ||  A.directed,
        this._isMultigraph = !!n.has(A, "multigraph")  &&  A.multigraph,
        this._isCompound = !!n.has(A, "compound")  &&  A.compound,
        this._label = void 0,
        this._defaultNodeLabelFn = n.constant(void 0),
        this._defaultEdgeLabelFn = n.constant(void 0),
        this._nodes = {
        },
    this._isCompound  &&  (this._parent = {
    }, this._children = {
}, this._children[o] = {
}),
this._in = {
},
this._preds = {
},
this._out = {
},
this._sucs = {
},
this._edgeObjs = {
},
this._edgeLabels = {
}
}

function I(A, t) {

    A[t] ? A[t]++ : A[t] = 1
}

function s(A, t) {

    --A[t]  ||  delete A[t]
}

function u(A, t, e, r) {

    var o = "" + t,
    g = "" + e;
    if (!A  &&  o > g) {

        var I = o;
        o = g,
        g = I
    }
return o + a + g + a + (n.isUndefined(r) ? i : r)
}

function C(A, t) {

    return u(A, t.v, t.w, t.name)
}
g.prototype._nodeCount = 0,
g.prototype._edgeCount = 0,
g.prototype.isDirected = function() {

    return this._isDirected
},
g.prototype.isMultigraph = function() {

    return this._isMultigraph
},
g.prototype.isCompound = function() {

    return this._isCompound
},
g.prototype.setGraph = function(A) {

    return this._label = A,
    this
},
g.prototype.graph = function() {

    return this._label
},
g.prototype.setDefaultNodeLabel = function(A) {

    return n.isFunction(A)  ||  (A = n.constant(A)),
    this._defaultNodeLabelFn = A,
    this
},
g.prototype.nodeCount = function() {

    return this._nodeCount
},
g.prototype.nodes = function() {

    return n.keys(this._nodes)
},
g.prototype.sources = function() {

    var A = this;
    return n.filter(this.nodes(), (function(t) {

        return n.isEmpty(A._in[t])
    }))
},
g.prototype.sinks = function() {

    var A = this;
    return n.filter(this.nodes(), (function(t) {

        return n.isEmpty(A._out[t])
    }))
},
g.prototype.setNodes = function(A, t) {

    var e = arguments,
    r = this;
    return n.each(A, (function(A) {

        e.length > 1 ? r.setNode(A, t) : r.setNode(A)
    })),
this
},
g.prototype.setNode = function(A, t) {

    return n.has(this._nodes, A) ? (arguments.length > 1  &&  (this._nodes[A] = t), this) : (this._nodes[A] = arguments.length > 1 ? t : this._defaultNodeLabelFn(A), this._isCompound  &&  (this._parent[A] = o, this._children[A] = {
    }, this._children[o][A] = !0), this._in[A] = {
}, this._preds[A] = {
}, this._out[A] = {
}, this._sucs[A] = {
}, ++this._nodeCount, this)
},
g.prototype.node = function(A) {

    return this._nodes[A]
},
g.prototype.hasNode = function(A) {

    return n.has(this._nodes, A)
},
g.prototype.removeNode = function(A) {

    var t = this;
    if (n.has(this._nodes, A)) {

        var e = function(A) {

            t.removeEdge(t._edgeObjs[A])
        };
    delete this._nodes[A],
    this._isCompound  &&  (this._removeFromParentsChildList(A), delete this._parent[A], n.each(this.children(A), (function(A) {

        t.setParent(A)
    })), delete this._children[A]),
n.each(n.keys(this._in[A]), e),
delete this._in[A],
delete this._preds[A],
n.each(n.keys(this._out[A]), e),
delete this._out[A],
delete this._sucs[A],
--this._nodeCount
}
return this
},
g.prototype.setParent = function(A, t) {

    if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
    if (n.isUndefined(t)) t = o;
    else {

        for (var e = t  +=  ""; !n.isUndefined(e); e = this.parent(e))
        if (e   == =  A) throw new Error("Setting " + t + " as parent of " + A + " would create a cycle");
        this.setNode(t)
    }
return this.setNode(A),
this._removeFromParentsChildList(A),
this._parent[A] = t,
this._children[t][A] = !0,
this
},
g.prototype._removeFromParentsChildList = function(A) {

    delete this._children[this._parent[A]][A]
},
g.prototype.parent = function(A) {

    if (this._isCompound) {

        var t = this._parent[A];
        if (t  ! ==   o) return t
    }
},
g.prototype.children = function(A) {

    if (n.isUndefined(A)  &&  (A = o), this._isCompound) {

        var t = this._children[A];
        if (t) return n.keys(t)
    } else {

    if (A   == =  o) return this.nodes();
    if (this.hasNode(A)) return []
}
},
g.prototype.predecessors = function(A) {

    var t = this._preds[A];
    if (t) return n.keys(t)
},
g.prototype.successors = function(A) {

    var t = this._sucs[A];
    if (t) return n.keys(t)
},
g.prototype.neighbors = function(A) {

    var t = this.predecessors(A);
    if (t) return n.union(t, this.successors(A))
},
g.prototype.isLeaf = function(A) {

    return 0   == =  (this.isDirected() ? this.successors(A) : this.neighbors(A)).length
},
g.prototype.filterNodes = function(A) {

    var t = new this.constructor({

        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
    });
t.setGraph(this.graph());
var e = this;
n.each(this._nodes, (function(e, r) {

    A(r)  &&  t.setNode(r, e)
})),
n.each(this._edgeObjs, (function(A) {

    t.hasNode(A.v)  &&  t.hasNode(A.w)  &&  t.setEdge(A, e.edge(A))
}));
var r = {
};

function i(A) {

    var n = e.parent(A);
    return void 0   == =  n  ||  t.hasNode(n) ? (r[A] = n, n) : n in r ? r[n] : i(n)
}
return this._isCompound  &&  n.each(t.nodes(), (function(A) {

    t.setParent(A, i(A))
})),
t
},
g.prototype.setDefaultEdgeLabel = function(A) {

    return n.isFunction(A)  ||  (A = n.constant(A)),
    this._defaultEdgeLabelFn = A,
    this
},
g.prototype.edgeCount = function() {

    return this._edgeCount
},
g.prototype.edges = function() {

    return n.values(this._edgeObjs)
},
g.prototype.setPath = function(A, t) {

    var e = this,
    r = arguments;
    return n.reduce(A, (function(A, n) {

        return r.length > 1 ? e.setEdge(A, n, t) : e.setEdge(A, n), n
    })),
this
},
g.prototype.setEdge = function() {

    var A,
    t,
    e,
    i,
    o = !1,
    a = arguments[0];
    "object"   == =  r(a)  &&  null  ! ==   a  &&  "v" in a ? (A = a.v, t = a.w, e = a.name, 2   == =  arguments.length  &&  (i = arguments[1], o = !0)) : (A = a, t = arguments[1], e = arguments[3], arguments.length > 2  &&  (i = arguments[2], o = !0)),
    A = "" + A,
    t = "" + t,
    n.isUndefined(e)  ||  (e = "" + e);
    var g = u(this._isDirected, A, t, e);
    if (n.has(this._edgeLabels, g)) return o  &&  (this._edgeLabels[g] = i),
    this;
    if (!n.isUndefined(e)  &&  !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(A),
    this.setNode(t),
    this._edgeLabels[g] = o ? i : this._defaultEdgeLabelFn(A, t, e);
    var s = function(A, t, e, r) {

        var n = "" + t,
        i = "" + e;
        if (!A  &&  n > i) {

            var o = n;
            n = i,
            i = o
        }
    var a = {

        v: n,
        w: i
    };
r  &&  (a.name = r);
return a
}(this._isDirected, A, t, e);
return A = s.v,
t = s.w,
Object.freeze(s),
this._edgeObjs[g] = s,
I(this._preds[t], A),
I(this._sucs[A], t),
this._in[t][g] = s,
this._out[A][g] = s,
this._edgeCount++,
this
},
g.prototype.edge = function(A, t, e) {

    var r = 1   == =  arguments.length ? C(this._isDirected, arguments[0]) : u(this._isDirected, A, t, e);
    return this._edgeLabels[r]
},
g.prototype.hasEdge = function(A, t, e) {

    var r = 1   == =  arguments.length ? C(this._isDirected, arguments[0]) : u(this._isDirected, A, t, e);
    return n.has(this._edgeLabels, r)
},
g.prototype.removeEdge = function(A, t, e) {

    var r = 1   == =  arguments.length ? C(this._isDirected, arguments[0]) : u(this._isDirected, A, t, e),
    n = this._edgeObjs[r];
    return n  &&  (A = n.v, t = n.w, delete this._edgeLabels[r], delete this._edgeObjs[r], s(this._preds[t], A), s(this._sucs[A], t), delete this._in[t][r], delete this._out[A][r], this._edgeCount--),
    this
},
g.prototype.inEdges = function(A, t) {

    var e = this._in[A];
    if (e) {

        var r = n.values(e);
        return t ? n.filter(r, (function(A) {

            return A.v   == =  t
        })) : r
}
},
g.prototype.outEdges = function(A, t) {

    var e = this._out[A];
    if (e) {

        var r = n.values(e);
        return t ? n.filter(r, (function(A) {

            return A.w   == =  t
        })) : r
}
},
g.prototype.nodeEdges = function(A, t) {

    var e = this.inEdges(A, t);
    if (e) return e.concat(this.outEdges(A, t))
}
}
