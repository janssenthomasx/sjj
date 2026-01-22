/**
 * Module: module_296869
 * Original ID: 296869
 */

(A, t, e) => {

    var r = e(959882),
    n = e(347483);

    function i(A) {

        return r.map(A.nodes(), (function(t) {

            var e = A.node(t),
            n = A.parent(t),
            i = {

                v: t
            };
        return r.isUndefined(e)  ||  (i.value = e), r.isUndefined(n)  ||  (i.parent = n), i
    }))
}

function o(A) {

    return r.map(A.edges(), (function(t) {

        var e = A.edge(t),
        n = {

            v: t.v,
            w: t.w
        };
    return r.isUndefined(t.name)  ||  (n.name = t.name), r.isUndefined(e)  ||  (n.value = e), n
}))
}
A.exports = {

    write: function(A) {

        var t = {

            options: {

                directed: A.isDirected(),
                multigraph: A.isMultigraph(),
                compound: A.isCompound()
            },
        nodes: i(A),
        edges: o(A)
    };
r.isUndefined(A.graph())  ||  (t.value = r.clone(A.graph()));
return t
},
read: function(A) {

    var t = new n(A.options).setGraph(A.value);
    return r.each(A.nodes, (function(A) {

        t.setNode(A.v, A.value), A.parent  &&  t.setParent(A.v, A.parent)
    })),
r.each(A.edges, (function(A) {

    t.setEdge({

        v: A.v,
        w: A.w,
        name: A.name
    }, A.value)
})),
t
}
}
}
