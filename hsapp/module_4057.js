/**
 * Module: module_4057
 * Original ID: 4057
 */

(e, t, i) => {

    var n = i(9414),
    s = i(6431);

    function o(e) {

        return n.map(e.nodes(), (function(t) {

            var i = e.node(t),
            s = e.parent(t),
            o = {

                v: t
            };
        return n.isUndefined(i)  ||  (o.value = i), n.isUndefined(s)  ||  (o.parent = s), o
    }))
}

function r(e) {

    return n.map(e.edges(), (function(t) {

        var i = e.edge(t),
        s = {

            v: t.v,
            w: t.w
        };
    return n.isUndefined(t.name)  ||  (s.name = t.name), n.isUndefined(i)  ||  (s.value = i), s
}))
}
e.exports = {

    write: function(e) {

        var t = {

            options: {

                directed: e.isDirected(),
                multigraph: e.isMultigraph(),
                compound: e.isCompound()
            },
        nodes: o(e),
        edges: r(e)
    };
return n.isUndefined(e.graph())  ||  (t.value = n.clone(e.graph())),
t
},
read: function(e) {

    var t = new s(e.options).setGraph(e.value);
    return n.each(e.nodes, (function(e) {

        t.setNode(e.v, e.value), e.parent  &&  t.setParent(e.v, e.parent)
    })),
n.each(e.edges, (function(e) {

    t.setEdge({

        v: e.v,
        w: e.w,
        name: e.name
    }, e.value)
})),
t
}
}
}
