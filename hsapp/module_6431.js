/**
 * Module: module_6431
 * Original ID: 6431
 */

(e, t, i) => {

    "use strict";
    var n = i(9414);
    e.exports = a;
    var s = "\0",
    o = "\0",
    r = "";

    function a(e) {

        this._isDirected = !n.has(e, "directed")  ||  e.directed,
        this._isMultigraph = !!n.has(e, "multigraph")  &&  e.multigraph,
        this._isCompound = !!n.has(e, "compound")  &&  e.compound,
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

function l(e, t) {

    e[t] ? e[t]++ : e[t] = 1
}

function c(e, t) {

    --e[t]  ||  delete e[t]
}

function h(e, t, i, o) {

    var a = "" + t,
    l = "" + i;
    if (!e  &&  a > l) {

        var c = a;
        a = l,
        l = c
    }
return a + r + l + r + (n.isUndefined(o) ? s : o)
}

function d(e, t) {

    return h(e, t.v, t.w, t.name)
}
a.prototype._nodeCount = 0,
a.prototype._edgeCount = 0,
a.prototype.isDirected = function() {

    return this._isDirected
},
a.prototype.isMultigraph = function() {

    return this._isMultigraph
},
a.prototype.isCompound = function() {

    return this._isCompound
},
a.prototype.setGraph = function(e) {

    return this._label = e,
    this
},
a.prototype.graph = function() {

    return this._label
},
a.prototype.setDefaultNodeLabel = function(e) {

    return n.isFunction(e)  ||  (e = n.constant(e)),
    this._defaultNodeLabelFn = e,
    this
},
a.prototype.nodeCount = function() {

    return this._nodeCount
},
a.prototype.nodes = function() {

    return n.keys(this._nodes)
},
a.prototype.sources = function() {

    var e = this;
    return n.filter(this.nodes(), (function(t) {

        return n.isEmpty(e._in[t])
    }))
},
a.prototype.sinks = function() {

    var e = this;
    return n.filter(this.nodes(), (function(t) {

        return n.isEmpty(e._out[t])
    }))
},
a.prototype.setNodes = function(e, t) {

    var i = arguments,
    s = this;
    return n.each(e, (function(e) {

        i.length > 1 ? s.setNode(e, t) : s.setNode(e)
    })),
this
},
a.prototype.setNode = function(e, t) {

    return n.has(this._nodes, e) ? (arguments.length > 1  &&  (this._nodes[e] = t), this) : (this._nodes[e] = arguments.length > 1 ? t : this._defaultNodeLabelFn(e), this._isCompound  &&  (this._parent[e] = o, this._children[e] = {
    }, this._children[o][e] = !0), this._in[e] = {
}, this._preds[e] = {
}, this._out[e] = {
}, this._sucs[e] = {
}, ++this._nodeCount, this)
},
a.prototype.node = function(e) {

    return this._nodes[e]
},
a.prototype.hasNode = function(e) {

    return n.has(this._nodes, e)
},
a.prototype.removeNode = function(e) {

    var t = this;
    if (n.has(this._nodes, e)) {

        var i = function(e) {

            t.removeEdge(t._edgeObjs[e])
        };
    delete this._nodes[e],
    this._isCompound  &&  (this._removeFromParentsChildList(e), delete this._parent[e], n.each(this.children(e), (function(e) {

        t.setParent(e)
    })), delete this._children[e]),
n.each(n.keys(this._in[e]), i),
delete this._in[e],
delete this._preds[e],
n.each(n.keys(this._out[e]), i),
delete this._out[e],
delete this._sucs[e],
--this._nodeCount
}
return this
},
a.prototype.setParent = function(e, t) {

    if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
    if (n.isUndefined(t)) t = o;
    else {

        for (var i = t  +=  ""; !n.isUndefined(i); i = this.parent(i))
        if (i   == =  e) throw new Error("Setting " + t + " as parent of " + e + " would create a cycle");
        this.setNode(t)
    }
return this.setNode(e),
this._removeFromParentsChildList(e),
this._parent[e] = t,
this._children[t][e] = !0,
this
},
a.prototype._removeFromParentsChildList = function(e) {

    delete this._children[this._parent[e]][e]
},
a.prototype.parent = function(e) {

    if (this._isCompound) {

        var t = this._parent[e];
        if (t  ! ==   o) return t
    }
},
a.prototype.children = function(e) {

    if (n.isUndefined(e)  &&  (e = o), this._isCompound) {

        var t = this._children[e];
        if (t) return n.keys(t)
    } else {

    if (e   == =  o) return this.nodes();
    if (this.hasNode(e)) return []
}
},
a.prototype.predecessors = function(e) {

    var t = this._preds[e];
    if (t) return n.keys(t)
},
a.prototype.successors = function(e) {

    var t = this._sucs[e];
    if (t) return n.keys(t)
},
a.prototype.neighbors = function(e) {

    var t = this.predecessors(e);
    if (t) return n.union(t, this.successors(e))
},
a.prototype.isLeaf = function(e) {

    return 0   == =  (this.isDirected() ? this.successors(e) : this.neighbors(e)).length
},
a.prototype.filterNodes = function(e) {

    var t = new this.constructor({

        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
    });
t.setGraph(this.graph());
var i = this;
n.each(this._nodes, (function(i, n) {

    e(n)  &&  t.setNode(n, i)
})),
n.each(this._edgeObjs, (function(e) {

    t.hasNode(e.v)  &&  t.hasNode(e.w)  &&  t.setEdge(e, i.edge(e))
}));
var s = {
};

function o(e) {

    var n = i.parent(e);
    return void 0   == =  n  ||  t.hasNode(n) ? (s[e] = n, n) : n in s ? s[n] : o(n)
}
return this._isCompound  &&  n.each(t.nodes(), (function(e) {

    t.setParent(e, o(e))
})),
t
},
a.prototype.setDefaultEdgeLabel = function(e) {

    return n.isFunction(e)  ||  (e = n.constant(e)),
    this._defaultEdgeLabelFn = e,
    this
},
a.prototype.edgeCount = function() {

    return this._edgeCount
},
a.prototype.edges = function() {

    return n.values(this._edgeObjs)
},
a.prototype.setPath = function(e, t) {

    var i = this,
    s = arguments;
    return n.reduce(e, (function(e, n) {

        return s.length > 1 ? i.setEdge(e, n, t) : i.setEdge(e, n), n
    })),
this
},
a.prototype.setEdge = function() {

    var e,
    t,
    i,
    s,
    o = !1,
    r = arguments[0];
    "object"  ==  typeof r  &&  null  ! ==   r  &&  "v" in r ? (e = r.v, t = r.w, i = r.name, 2   == =  arguments.length  &&  (s = arguments[1], o = !0)) : (e = r, t = arguments[1], i = arguments[3], arguments.length > 2  &&  (s = arguments[2], o = !0)),
    e = "" + e,
    t = "" + t,
    n.isUndefined(i)  ||  (i = "" + i);
    var a = h(this._isDirected, e, t, i);
    if (n.has(this._edgeLabels, a)) return o  &&  (this._edgeLabels[a] = s),
    this;
    if (!n.isUndefined(i)  &&  !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(e),
    this.setNode(t),
    this._edgeLabels[a] = o ? s : this._defaultEdgeLabelFn(e, t, i);
    var c = function(e, t, i, n) {

        var s = "" + t,
        o = "" + i;
        if (!e  &&  s > o) {

            var r = s;
            s = o,
            o = r
        }
    var a = {

        v: s,
        w: o
    };
return n  &&  (a.name = n),
a
}(this._isDirected, e, t, i);
return e = c.v,
t = c.w,
Object.freeze(c),
this._edgeObjs[a] = c,
l(this._preds[t], e),
l(this._sucs[e], t),
this._in[t][a] = c,
this._out[e][a] = c,
this._edgeCount++,
this
},
a.prototype.edge = function(e, t, i) {

    var n = 1   == =  arguments.length ? d(this._isDirected, arguments[0]) : h(this._isDirected, e, t, i);
    return this._edgeLabels[n]
},
a.prototype.hasEdge = function(e, t, i) {

    var s = 1   == =  arguments.length ? d(this._isDirected, arguments[0]) : h(this._isDirected, e, t, i);
    return n.has(this._edgeLabels, s)
},
a.prototype.removeEdge = function(e, t, i) {

    var n = 1   == =  arguments.length ? d(this._isDirected, arguments[0]) : h(this._isDirected, e, t, i),
    s = this._edgeObjs[n];
    return s  &&  (e = s.v, t = s.w, delete this._edgeLabels[n], delete this._edgeObjs[n], c(this._preds[t], e), c(this._sucs[e], t), delete this._in[t][n], delete this._out[e][n], this._edgeCount--),
    this
},
a.prototype.inEdges = function(e, t) {

    var i = this._in[e];
    if (i) {

        var s = n.values(i);
        return t ? n.filter(s, (function(e) {

            return e.v   == =  t
        })) : s
}
},
a.prototype.outEdges = function(e, t) {

    var i = this._out[e];
    if (i) {

        var s = n.values(i);
        return t ? n.filter(s, (function(e) {

            return e.w   == =  t
        })) : s
}
},
a.prototype.nodeEdges = function(e, t) {

    var i = this.inEdges(e, t);
    if (i) return i.concat(this.outEdges(e, t))
}
}
