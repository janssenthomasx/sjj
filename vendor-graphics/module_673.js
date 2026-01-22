/**
 * Module: module_673
 * Original ID: 673
 */

(t, r) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.Runner = void 0;
/*!
* @pixi/runner - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/runner is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
var e = function() {

    function t(t) {

        this.items = [],
        this._name = t,
        this._aliasCount = 0
    }
return t.prototype.emit = function(t, r, e, n, i, o, a, s) {

    if (arguments.length > 8) throw new Error("max arguments reached");
    var u = this.name,
    l = this.items;
    this._aliasCount++;
    for (var c = 0, h = l.length; c < h; c++) l[c][u](t, r, e, n, i, o, a, s);
    return l   == =  this.items  &&  this._aliasCount--,
    this
},
t.prototype.ensureNonAliasedItems = function() {

    this._aliasCount > 0  &&  this.items.length > 1  &&  (this._aliasCount = 0, this.items = this.items.slice(0))
},
t.prototype.add = function(t) {

    return t[this._name]  &&  (this.ensureNonAliasedItems(), this.remove(t), this.items.push(t)),
    this
},
t.prototype.remove = function(t) {

    var r = this.items.indexOf(t);
    return -1  ! ==   r  &&  (this.ensureNonAliasedItems(), this.items.splice(r, 1)),
    this
},
t.prototype.contains = function(t) {

    return -1  ! ==   this.items.indexOf(t)
},
t.prototype.removeAll = function() {

    return this.ensureNonAliasedItems(),
    this.items.length = 0,
    this
},
t.prototype.destroy = function() {

    this.removeAll(),
    this.items = null,
    this._name = null
},
Object.defineProperty(t.prototype, "empty", {

    get: function() {

        return 0   == =  this.items.length
    },
enumerable: !0,
configurable: !0
}),
Object.defineProperty(t.prototype, "name", {

    get: function() {

        return this._name
    },
enumerable: !0,
configurable: !0
}),
t
}();
r.Runner = e,
Object.defineProperties(e.prototype, {

    dispatch: {

        value: e.prototype.emit
    },
run: {

    value: e.prototype.emit
}
})
}
