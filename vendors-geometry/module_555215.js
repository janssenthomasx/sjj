/**
 * Module: module_555215
 * Original ID: 555215
 */

e => {

    // Class: t
var t = function(e, t) {

        this.data = e,
        this.parent = t,
        this.children = []
    };
t.prototype.addChild = function(e) {

    var n = new t(e, this);
    return this.children.push(n),
    n
},
t.prototype.removeChild = function(e) {

    var t = this.children.indexOf(e);
    t  >=  0  &&  (this.children.splice(t, 1), e.parent = void 0)
},
t.prototype.searchNode = function(e) {

    var n = [];
    if (t._breadthFirstTraverse(this, (function(t) {

        return t.data  ! ==   e  ||  (n.push(t), !1)
    })), !(n.length  <=  0)) return n[0]
},
t.prototype.searchAncestor = function(e, t) {

    for (var n = e ? this : this.parent; n;) {

        if (t(n)) return n;
        n = n.parent
    }
},
t.prototype.getLeaves = function() {

    var e = [];
    return t._breadthFirstTraverse(this, (function(t) {

        return t.children.length  <=  0  &&  e.push(t), !0
    })),
e
},
t.prototype.getRoot = function() {

    for (var e = this; e.parent;) e = e.parent;
    return e
},
t.prototype.forEach = function(e) {

    if ("function"  !=  typeof e) throw new TypeError("forEach() callback must be a function");
    return t._breadthFirstTraverse(this, e),
    this
},
t.prototype.getAncestorChain = function(e, t) {

    var n = [];
    !e  ||  t  &&  !t(this)  ||  n.push(this);
    for (var o = this.parent; o  &&  (!t  ||  t(o));) n.push(o),
    o = o.parent;
    return n
},
t.prototype.getDescendantChains = function(e, t) {

    if (e  &&  t  &&  !t(this)) return [];
    var n = [];
    e  &&  n.push(this);
    var o = this.children.slice();
    o.parentChain = n;
    for (var r = [o], a = []; r.length > 0;) {

        var i = [];
        r.forEach((function(e) {

            e.forEach((function(n) {

                var o = e.parentChain.slice();
                if (t  &&  !t(n)) a.push(o);
                else if (o.push(n), n.children.length  <=  0) a.push(o);
                else {

                    var r = n.children.slice();
                    r.parentChain = o, i.push(r)
                }
        }))
})),
r = i
}
return a
},
t._breadthFirstTraverse = function(e, t) {

    for (var n = [e]; n.length > 0;) {

        for (var o = [], r = 0; r < n.length; r++) {

            var a = n[r];
            if (!t(a)) return;
            a.children.forEach((function(e) {

                o.push(e)
            }))
    }
n = o
}
},
t._depthFirstTraverse = function(e, t) {

    for (var n = [e]; n.length > 0;) {

        var o = n.shift();
        if (!t(o)) return;
        n = o.children.slice().concat(n)
    }
},
e.exports = t
}
