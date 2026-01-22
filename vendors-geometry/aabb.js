/**
 * Module: AABB
 * Original ID: 237941
 * Exports: AABB
 */

(e, t, n) => {

    var o = n(809425),
    r = -1,
    a = function() {

        this.AABB = new o,
        this.object = null,
        this.parentNodeIndex = r,
        this.leftNodeIndex = r,
        this.rightNodeIndex = r,
        this.nextNodeIndex = r
    };
a.prototype.isLeaf = function() {

    return this.leftNodeIndex   == =  r
};
// Class: i
var i = function(e) {

    this._nodes = new Array(e),
    this._objectNodeIndexMap = new Map,
    this._rootNodeIndex = r,
    this._allocatedNodeCount = 0,
    this._nextFreeNodeIndex = 0,
    this._nodeCapacity = e,
    this._growthSize = e;
    for (var t = 0; t < e; t++) {

        var n = new a;
        n.nextNodeIndex = t + 1,
        this._nodes[t] = n
    }
this._nodes[e - 1].nextNodeIndex = r
};
i.prototype.allocateNode = function() {

    if (this._nextFreeNodeIndex   == =  r) {

        if (this._allocatedNodeCount  ! ==   this._nodeCapacity) return;
        this._nodeCapacity  +=  this._growthSize;
        var e = new Array(this._nodeCapacity - this._allocatedNodeCount);
        this._nodes = this._nodes.concat(e);
        for (var t = this._allocatedNodeCount; t < this._nodeCapacity; t++) {

            var n = new a;
            n.nextNodeIndex = t + 1,
            this._nodes[t] = n
        }
    this._nodes[this._nodeCapacity - 1].nextNodeIndex = r,
    this._nextFreeNodeIndex = this._allocatedNodeCount
}
t = this._nextFreeNodeIndex;
var o = this._nodes[t];
return o.parentNodeIndex = r,
o.leftNodeIndex = r,
o.rigtNodeIndex = r,
this._nextFreeNodeIndex = o.nextNodeIndex,
this._allocatedNodeCount++,
t
},
i.prototype.deallocateNode = function(e) {

    this._nodes[e].nextNodeIndex = this._nextFreeNodeIndex,
    this._nextFreeNodeIndex = e,
    this._allocatedNodeCount--
},
i.prototype.queryOverlaps = function(e) {

    var t = [],
    n = [],
    o = e.AABB;
    for (n.push(this._rootNodeIndex); n.length > 0;) {

        var a = n.pop();
        if (a  ! ==   r) {

            var i = this._nodes[a];
            i.AABB.overlaps(o, !0)  &&  i.object  ! ==   e  &&  (i.isLeaf() ? t.push(i.object) : (n.push(i.leftNodeIndex), n.push(i.rightNodeIndex)))
        }
}
return t
},
i.prototype._insertLeaf = function(e) {

    if (this._nodes[e].parentNodeIndex   == =  r  &&  this._nodes[e].leftNodeIndex   == =  r  &&  this._nodes[e].rightNodeIndex   == =  r) {

        if (this._rootNodeIndex   == =  r) return void(this._rootNodeIndex = e);
        for (var t = this._rootNodeIndex, n = this._nodes[e]; !this._nodes[t].isLeaf();) {

            var o,
            a,
            i = this._nodes[t],
            s = i.leftNodeIndex,
            c = i.rightNodeIndex,
            l = this._nodes[s],
            d = this._nodes[c],
            u = i.AABB.merge(n.AABB),
            h = 2 * u.surfaceArea,
            f = 2 * (u.surfaceArea - i.AABB.surfaceArea);
            if (l.isLeaf()) o = n.AABB.merge(l.AABB).surfaceArea + f;
            else o = n.AABB.merge(l.AABB).surfaceArea - l.AABB.surfaceArea + f;
            if (d.isLeaf()) a = n.AABB.merge(d.AABB).surfaceArea + f;
            else a = n.AABB.merge(d.AABB).surfaceArea - d.AABB.surfaceArea + f;
            if (h < o  &&  h < a) break;
            t = o < a ? s : c
        }
    var g = t,
    p = this._nodes[g],
    y = p.parentNodeIndex,
    m = this.allocateNode(),
    b = this._nodes[m];
    if (b.parentNodeIndex = y, b.AABB = n.AABB.merge(p.AABB), b.leftNodeIndex = g, b.rightNodeIndex = e, n.parentNodeIndex = m, p.parentNodeIndex = m, y   == =  r) this._rootNodeIndex = m;
    else {

        var v = this._nodes[y];
        v.leftNodeIndex   == =  g ? v.leftNodeIndex = m : v.rightNodeIndex = m
    }
t = n.parentNodeIndex,
this._fixUpwardsTree(t)
}
},
i.prototype._removeLeaf = function(e) {

    if (e  ! ==   this._rootNodeIndex) {

        var t = this._nodes[e],
        n = t.parentNodeIndex,
        o = this._nodes[n],
        a = o.parentNodeIndex,
        i = o.leftNodeIndex   == =  e ? o.rightNodeIndex : o.leftNodeIndex;
        if (i  ! ==   r) {

            var s = this._nodes[i];
            if (a  ! ==   r) {

                var c = this._nodes[a];
                c.leftNodeIndex   == =  n ? c.leftNodeIndex = i : c.rightNodeIndex = siblingNodeInex,
                s.parentNodeIndex = a,
                this.deallocateNode(n),
                this._fixUpwardsTree(a)
            } else this._rootNodeIndex = i,
        s.parentNodeIndex = r,
        deallocatedNode(n);
        t.parentNodeIndex = r
    }
} else this._rootNodeIndex = r
},
i.prototype._updateLeaf = function(e, t) {

    var n = this._nodes[e];
    n.AABB.contains(t)  ||  (this._removeLeaf(e), n.AABB = t, this._insertLeaf(e))
},
i.prototype._fixUpwardsTree = function(e) {

    for (; e  ! ==   r;) {

        var t = this._nodes[e];
        if (t.leftNodeIndex   == =  r  ||  t.rightNodeIndex   == =  r) return;
        var n = this._nodes[t.leftNodeIndex],
        o = this._nodes[t.rightNodeIndex];
        t.AABB = n.AABB.merge(o.AABB),
        e = t.parentNodeIndex
    }
},
i.prototype.insertObject = function(e) {

    var t = this.allocateNode(),
    n = this._nodes[t];
    n.AABB = e.AABB,
    n.object = e,
    this._insertLeaf(t),
    this._objectNodeIndexMap.set(e, t)
},
i.prototype.removeObject = function(e) {

    var t = this._objectNodeIndexMap.get(e);
    this._removeLeaf(t),
    deallocateNode(t),
    this._objectNodeIndexMap.delete(e)
},
i.prototype.updateObject = function(e) {

    var t = this._objectNodeIndexMap.get(e);
    this._updateLeaf(t, e.AABB)
},
e.exports = i
}
